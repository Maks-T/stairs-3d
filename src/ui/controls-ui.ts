import {
  createDockview,
  type AddPanelPositionOptions,
  type DockviewApi,
  type IContentRenderer,
  themeLightSpaced
} from 'dockview';
import { STAIRS_NORMS, type StairLayoutResult, type StairType } from '@calculation/stairs';
import type { BackgroundType, StairUserParams, ViewMode } from '@/types/app';
import { ATLAS_UV_MAP } from '@/scene/scene-config';
import {
  calculateBoardCutting,
  calculatePipeCutting,
  type BoardCuttingResult,
  type CuttingOptimizationResult,
  type StockCutMapItem
} from '@/services/cutting-service';
import { buildStairsEstimate, type FlatEstimateRow } from '@/services/estimate-service';
import { DrawingsView } from '@/ui/drawings-view';
import { STAIRS_CATALOG, checkCatalogSelection, type CatalogSelection } from '@/catalog/stairs-catalog';
import { catalogItemName, formatPrice, t, type TranslationKey } from '@/i18n';

const MIN_WIDTH = STAIRS_NORMS.MIN_STAIR_WIDTH;
const MAX_WIDTH = STAIRS_NORMS.MAX_STAIR_WIDTH;
const MIN_HEIGHT = STAIRS_NORMS.MIN_STEP_HEIGHT;
const MAX_HEIGHT = STAIRS_NORMS.MAX_STAIR_HEIGHT;

type PanelId =
  | 'panel_viewport'
  | 'panel_drawings'
  | 'panel_params'
  | 'panel_materials'
  | 'panel_view'
  | 'panel_estimate'
  | 'panel_cutting'
  | 'panel_spec';

interface PanelDef {
  id: PanelId;
  component: string;
  titleKey: TranslationKey;
  // ширина ~30% окна
  sidebar?: boolean;
}

// порядок важен для привязки панелей
const PANEL_DEFS: PanelDef[] = [
  { id: 'panel_viewport', component: 'viewport', titleKey: 'panel.viewport' },
  { id: 'panel_drawings', component: 'drawings', titleKey: 'panel.drawings' },
  { id: 'panel_params', component: 'params', titleKey: 'panel.params', sidebar: true },
  { id: 'panel_materials', component: 'materials', titleKey: 'panel.materials' },
  { id: 'panel_view', component: 'view', titleKey: 'panel.view' },
  { id: 'panel_estimate', component: 'estimate', titleKey: 'panel.estimate' },
  { id: 'panel_cutting', component: 'cutting', titleKey: 'panel.cutting' },
  { id: 'panel_spec', component: 'specification', titleKey: 'panel.spec' }
];

export class ControlsUI {
  private dockviewApi!: DockviewApi;
  private rootContainer!: HTMLElement;
  private windowMenu: HTMLElement | null = null;
  private windowMenuTrigger: HTMLElement | null = null;
  private lastLayout: StairLayoutResult | null = null;
  private lastSelection: CatalogSelection | null = null;
  public readonly viewportContainer: HTMLElement;
  private readonly drawingsView: DrawingsView;

  private badgeStepInfo!: HTMLElement;


  private specTreads!: HTMLElement;
  private specPipe!: HTMLElement;
  private specCladdingBoards!: HTMLElement;
  private specHardware!: HTMLElement;
  private specSpans!: HTMLElement;

  private estimateTableBody!: HTMLElement;
  private estimateGrandTotal!: HTMLElement;
  private cuttingContainer!: HTMLElement;
  private specLabelCladding!: HTMLElement;
  private labelCladdingToggle!: HTMLElement;
  private specWarnings!: HTMLElement;
  private specLabelTreads!: HTMLElement;
  private specLabelPipe!: HTMLElement;

  private selectedTubeId: string | null = null;

  private params: StairUserParams;

  private readonly onChangeCallback: (params: StairUserParams) => void;
  private readonly onTubeSelectCallback: (tubeId: string | null) => void;

  constructor(
    rootContainer: HTMLElement,
    initialParams: StairUserParams,
    onChange: (params: StairUserParams) => void,
    onTubeSelect: (tubeId: string | null) => void = () => {}
  ) {
    this.params = { ...initialParams };
    this.onChangeCallback = onChange;
    this.onTubeSelectCallback = onTubeSelect;
    this.viewportContainer = document.createElement('div');
    this.viewportContainer.id = 'cad-viewport-container';
    this.drawingsView = new DrawingsView();

    this.initDockview(rootContainer);
  }

  private initDockview(rootContainer: HTMLElement): void {
    this.rootContainer = rootContainer;
    rootContainer.classList.add('shadcn-root');

    this.dockviewApi = createDockview(rootContainer, {
      theme: themeLightSpaced,
      createComponent: (options: { name: string }): IContentRenderer => {
        return {
          element: this.createPanelContent(options.name),
          init: () => {},
          dispose: () => {},
          update: () => {}
        };
      }
    });

    this.buildDefaultLayout();
    this.buildMenubar(rootContainer);

    // синхронизация с меню «Окно»
    this.dockviewApi.onDidAddPanel(() => {
      this.syncWindowMenu();
      this.refreshAfterPanelChange();
    });
    this.dockviewApi.onDidRemovePanel(() => this.syncWindowMenu());
  }

  private getPanelPosition(id: PanelId): AddPanelPositionOptions | undefined {
    const api = this.dockviewApi;
    const has = (panelId: PanelId): boolean => !!api.getPanel(panelId);
    const anyPanel = api.panels[0];
    const fallback: AddPanelPositionOptions | undefined = anyPanel
      ? { referencePanel: anyPanel.id, direction: 'right' }
      : undefined;

    const topId = (['panel_params', 'panel_materials', 'panel_view'] as PanelId[]).find(has);
    const bottomId = (['panel_estimate', 'panel_cutting', 'panel_spec'] as PanelId[]).find(has);
    const rightOfViewport: AddPanelPositionOptions | undefined = has('panel_viewport')
      ? { referencePanel: 'panel_viewport', direction: 'right' }
      : fallback;

    switch (id) {
      case 'panel_viewport':
        return anyPanel ? { referencePanel: anyPanel.id, direction: 'left' } : undefined;
      case 'panel_drawings':
        return has('panel_viewport') ? { referencePanel: 'panel_viewport', direction: 'within' } : fallback;
      case 'panel_params':
      case 'panel_materials':
      case 'panel_view':
        if (topId) return { referencePanel: topId, direction: 'within' };
        if (bottomId) return { referencePanel: bottomId, direction: 'above' };
        return rightOfViewport;
      case 'panel_estimate':
      case 'panel_cutting':
      case 'panel_spec':
        if (bottomId) return { referencePanel: bottomId, direction: 'within' };
        if (topId) return { referencePanel: topId, direction: 'below' };
        return rightOfViewport;
      default:
        return fallback;
    }
  }

  private openPanel(id: PanelId): void {
    const existing = this.dockviewApi.getPanel(id);
    if (existing) {
      existing.api.setActive();
      return;
    }
    const def = PANEL_DEFS.find((p) => p.id === id);
    if (!def) return;

    const rootWidth = this.rootContainer.clientWidth || window.innerWidth;
    this.dockviewApi.addPanel({
      id: def.id,
      component: def.component,
      title: t(def.titleKey),
      position: this.getPanelPosition(id),
      ...(def.sidebar ? { initialWidth: Math.max(320, Math.round(rootWidth * 0.3)) } : {})
    });
  }

  private closePanel(id: PanelId): void {
    this.dockviewApi.getPanel(id)?.api.close();
  }

  private buildDefaultLayout(): void {
    PANEL_DEFS.forEach((def) => this.openPanel(def.id));
    this.dockviewApi.getPanel('panel_viewport')?.api.setActive();
    this.dockviewApi.getPanel('panel_params')?.api.setActive();
    this.dockviewApi.getPanel('panel_estimate')?.api.setActive();
  }

  private resetLayout(): void {
    this.dockviewApi.clear();
    this.buildDefaultLayout();
  }

  private refreshAfterPanelChange(): void {
    if (this.lastLayout && this.lastSelection) this.updateAll(this.lastLayout, this.lastSelection);
  }

  private buildMenubar(rootContainer: HTMLElement): void {
    const bar = document.createElement('div');
    bar.className = 'app-menubar';

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'menu-trigger';
    trigger.textContent = t('menu.window');
    trigger.setAttribute('aria-haspopup', 'menu');

    const menu = document.createElement('div');
    menu.className = 'menu-dropdown';
    menu.setAttribute('role', 'menu');
    menu.hidden = true;

    const title = document.createElement('div');
    title.className = 'menu-label';
    title.textContent = t('menu.panels');
    menu.appendChild(title);

    PANEL_DEFS.forEach((def) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'menu-item';
      item.dataset.panelId = def.id;
      item.setAttribute('role', 'menuitemcheckbox');
      item.innerHTML = `<span class="menu-check" aria-hidden="true"></span><span>${t(def.titleKey)}</span>`;
      item.addEventListener('click', () => {
        if (this.dockviewApi.getPanel(def.id)) this.closePanel(def.id);
        else this.openPanel(def.id);
      });
      menu.appendChild(item);
    });

    const separator = document.createElement('div');
    separator.className = 'menu-separator';
    menu.appendChild(separator);

    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'menu-item';
    reset.setAttribute('role', 'menuitem');
    reset.innerHTML = `<span class="menu-check" aria-hidden="true"></span><span>${t('menu.reset_layout')}</span>`;
    reset.addEventListener('click', () => {
      this.resetLayout();
      this.toggleWindowMenu(false);
    });
    menu.appendChild(reset);

    const wrap = document.createElement('div');
    wrap.className = 'menu-wrap';
    wrap.append(trigger, menu);
    bar.appendChild(wrap);

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleWindowMenu(menu.hidden !== false);
    });
    document.addEventListener('click', (e) => {
      if (!menu.hidden && !wrap.contains(e.target as Node)) this.toggleWindowMenu(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.toggleWindowMenu(false);
    });

    this.windowMenu = menu;
    this.windowMenuTrigger = trigger;
    rootContainer.parentElement?.insertBefore(bar, rootContainer);
    this.syncWindowMenu();
  }

  private toggleWindowMenu(open: boolean): void {
    if (!this.windowMenu || !this.windowMenuTrigger) return;
    this.windowMenu.hidden = !open;
    this.windowMenuTrigger.classList.toggle('open', open);
    this.windowMenuTrigger.setAttribute('aria-expanded', String(open));
  }

  private syncWindowMenu(): void {
    if (!this.windowMenu) return;
    this.windowMenu.querySelectorAll<HTMLElement>('[data-panel-id]').forEach((item) => {
      const open = !!this.dockviewApi.getPanel(item.dataset.panelId as PanelId);
      item.classList.toggle('checked', open);
      item.setAttribute('aria-checked', String(open));
    });
  }

  private createPanelContent(componentName: string): HTMLElement {
    switch (componentName) {
      case 'viewport': return this.viewportContainer;
      case 'drawings': return this.drawingsView.container;
      case 'params': return this.createParamsView();
      case 'materials': return this.createMaterialsView();
      case 'view': return this.createViewSettingsView();
      case 'specification': return this.createSpecificationView();
      case 'estimate': return this.createEstimateView();
      case 'cutting': return this.createCuttingView();
      default: return document.createElement('div');
    }
  }

  private createParamsView(): HTMLElement {
    const el = document.createElement('div');
    el.className = 'cad-panel-content';
    el.innerHTML = `
      <div class="cad-group">
        <label class="cad-label">${t('params.support_mode')}</label>
        <div class="cad-btn-group" id="p-support-group">
          <button type="button" class="cad-btn" data-support="posts">${t('params.support.posts')}</button>
          <button type="button" class="cad-btn" data-support="concrete">${t('params.support.concrete')}</button>
        </div>
      </div>

      <div class="cad-group">
        <label class="cad-label">${t('params.stair_type')}</label>
        <div class="cad-btn-group" id="p-stair-type-group">
          <button type="button" class="cad-btn" data-type="straight">${t('params.stair_type.straight')}</button>
          <button type="button" class="cad-btn" data-type="corner-left">${t('params.stair_type.corner_left')}</button>
          <button type="button" class="cad-btn" data-type="corner-right">${t('params.stair_type.corner_right')}</button>
          <button type="button" class="cad-btn" data-type="corner-double">${t('params.stair_type.corner_double')}</button>
        </div>
      </div>

      <div class="cad-group">
        <label class="cad-label">${t('params.width')}</label>
        <div class="cad-row">
          <input type="range" id="p-slider-width" min="${MIN_WIDTH}" max="${MAX_WIDTH}" step="50" value="${this.params.width}">
          <input type="number" id="p-input-width" class="cad-input-number" min="${MIN_WIDTH}" max="${MAX_WIDTH}" step="10" value="${this.params.width}">
        </div>
      </div>

      <div class="cad-group">
        <label class="cad-label">${t('params.height')}</label>
        <div class="cad-row">
          <input type="range" id="p-slider-height" min="${MIN_HEIGHT}" max="${MAX_HEIGHT}" step="10" value="${this.params.height}">
          <input type="number" id="p-input-height" class="cad-input-number" min="${MIN_HEIGHT}" max="${MAX_HEIGHT}" step="5" value="${this.params.height}">
        </div>
        <div id="p-badge-step-info" class="cad-badge"></div>
      </div>

      <div class="cad-group">
        <label class="cad-label">${t('params.post_pitch')}</label>
        <div class="cad-row">
          <input type="range" id="p-slider-post" min="250" max="800" step="10" value="${this.params.postPitchMm}">
          <input type="number" id="p-input-post" class="cad-input-number" min="250" max="800" step="10" value="${this.params.postPitchMm}">
        </div>
      </div>

      <div id="p-spec-warnings" class="cad-warn" hidden></div>

      <div class="cad-group">
        <label class="cad-label">${t('params.elements')}</label>
        <div class="cad-toggle-row">
          <label for="check-risers">${t('params.risers')}</label>
          <input type="checkbox" id="check-risers">
        </div>
        <div class="cad-toggle-row">
          <label for="check-cladding">${t('params.side_cladding')}</label>
          <input type="checkbox" id="check-cladding">
        </div>
      </div>
    `;

    this.specWarnings = el.querySelector('#p-spec-warnings') as HTMLElement;
    this.badgeStepInfo = el.querySelector('#p-badge-step-info') as HTMLElement;
    this.labelCladdingToggle = el.querySelector('label[for="check-cladding"]') as HTMLElement;

    this.bindButtonGroup(el, '#p-support-group', 'support', this.params.supportMode, (value) => {
      this.params.supportMode = value === 'concrete' ? 'concrete' : 'posts';
    });
    this.bindButtonGroup(el, '#p-stair-type-group', 'type', this.params.stairType, (value) => {
      this.params.stairType = value as StairType;
    });

    this.bindDimensionPair(
      el.querySelector('#p-slider-width') as HTMLInputElement,
      el.querySelector('#p-input-width') as HTMLInputElement,
      MIN_WIDTH,
      MAX_WIDTH,
      (val) => {
        this.params.width = val;
        this.onChangeCallback(this.params);
      }
    );
    this.bindDimensionPair(
      el.querySelector('#p-slider-height') as HTMLInputElement,
      el.querySelector('#p-input-height') as HTMLInputElement,
      MIN_HEIGHT,
      MAX_HEIGHT,
      (val) => {
        this.params.height = val;
        this.onChangeCallback(this.params);
      }
    );
    this.bindDimensionPair(
      el.querySelector('#p-slider-post') as HTMLInputElement,
      el.querySelector('#p-input-post') as HTMLInputElement,
      250,
      800,
      (val) => {
        this.params.postPitchMm = val;
        this.onChangeCallback(this.params);
      }
    );

    this.bindCheckbox(el, '#check-risers', this.params.hasRisers, (checked) => {
      this.params.hasRisers = checked;
    });
    this.bindCheckbox(el, '#check-cladding', this.params.hasSideCladding, (checked) => {
      this.params.hasSideCladding = checked;
    });

    return el;
  }

  private createMaterialsView(): HTMLElement {
    const el = document.createElement('div');
    el.className = 'cad-panel-content';
    const options = (kind: 'profile' | 'tread' | 'cladding', items: Array<{ id: string; name: string }>): string =>
      items.map((item) => `<option value="${item.id}">${catalogItemName(kind, item.id, item.name)}</option>`).join('');
    el.innerHTML = `
      <div class="cad-group">
        <label class="cad-label">${t('materials.tread')}</label>
        <select id="p-select-tread" class="cad-select">${options('tread', STAIRS_CATALOG.treads)}</select>
      </div>

      <div class="cad-group">
        <label class="cad-label">${t('materials.cladding')}</label>
        <select id="p-select-cladding" class="cad-select">${options('cladding', STAIRS_CATALOG.claddings)}</select>
      </div>

      <div class="cad-group">
        <label class="cad-label">${t('materials.profile')}</label>
        <select id="p-select-profile" class="cad-select">${options('profile', STAIRS_CATALOG.profiles)}</select>
      </div>
    `;

    this.bindSelect(el, '#p-select-tread', this.params.treadId, (value) => {
      this.params.treadId = value;
    });
    this.bindSelect(el, '#p-select-cladding', this.params.claddingId, (value) => {
      this.params.claddingId = value;
    });
    this.bindSelect(el, '#p-select-profile', this.params.profileId, (value) => {
      this.params.profileId = value;
    });

    return el;
  }

  private createViewSettingsView(): HTMLElement {
    const el = document.createElement('div');
    el.className = 'cad-panel-content';
    const textureOptionsHtml = Object.entries(ATLAS_UV_MAP)
      .map(([idx, item]) => `<option value="${idx}">${item.name}</option>`)
      .join('');

    el.innerHTML = `
      <div class="cad-group">
        <label class="cad-label">${t('view.frame_mode')}</label>
        <div class="cad-btn-group" id="p-view-mode-group">
          <button type="button" class="cad-btn" data-mode="solid">${t('view.mode.solid')}</button>
          <button type="button" class="cad-btn" data-mode="xray">${t('view.mode.xray')}</button>
          <button type="button" class="cad-btn" data-mode="frame">${t('view.mode.frame')}</button>
        </div>
        <div class="cad-toggle-row">
          <label for="check-fasteners">${t('view.show_fasteners')}</label>
          <input type="checkbox" id="check-fasteners">
        </div>
      </div>

      <div class="cad-group">
        <label class="cad-label">${t('view.texture')}</label>
        <select id="p-select-texture" class="cad-select">${textureOptionsHtml}</select>
      </div>

      <div class="cad-group">
        <label class="cad-label">${t('view.background')}</label>
        <select id="p-select-bg" class="cad-select">
          <option value="white">${t('view.bg.white')}</option>
          <option value="park">${t('view.bg.park')}</option>
          <option value="sky">${t('view.bg.sky')}</option>
          <option value="no">${t('view.bg.no')}</option>
        </select>
      </div>
    `;

    this.bindButtonGroup(el, '#p-view-mode-group', 'mode', this.params.viewMode, (value) => {
      this.params.viewMode = value as ViewMode;
    });
    this.bindCheckbox(el, '#check-fasteners', this.params.showFasteners, (checked) => {
      this.params.showFasteners = checked;
    });
    this.bindSelect(el, '#p-select-texture', String(this.params.atlasIndex), (value) => {
      this.params.atlasIndex = Number(value);
    });
    this.bindSelect(el, '#p-select-bg', this.params.background, (value) => {
      this.params.background = value as BackgroundType;
    });

    return el;
  }

  private bindButtonGroup(
    root: HTMLElement,
    selector: string,
    dataKey: string,
    current: string,
    apply: (value: string) => void
  ): void {
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>(`${selector} .cad-btn`));
    buttons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset[dataKey] === current);
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.toggle('active', b === btn));
        apply(btn.dataset[dataKey] ?? '');
        this.onChangeCallback(this.params);
      });
    });
  }

  private bindSelect(root: HTMLElement, selector: string, current: string, apply: (value: string) => void): void {
    const select = root.querySelector(selector) as HTMLSelectElement;
    select.value = current;
    select.addEventListener('change', () => {
      apply(select.value);
      this.onChangeCallback(this.params);
    });
  }

  private bindCheckbox(root: HTMLElement, selector: string, current: boolean, apply: (checked: boolean) => void): void {
    const input = root.querySelector(selector) as HTMLInputElement;
    input.checked = current;
    input.addEventListener('change', () => {
      apply(input.checked);
      this.onChangeCallback(this.params);
    });
  }

  private createSpecificationView(): HTMLElement {
    const el = document.createElement('div');
    el.className = 'cad-panel-content';
    el.innerHTML = `
      <table class="cad-spec-table">
        <tbody>
          <tr>
            <td id="spec-label-treads">${t('spec.treads_default')}</td>
            <td id="spec-treads">-</td>
          </tr>
          <tr>
            <td id="spec-label-pipe">${t('spec.pipe_default')}</td>
            <td id="spec-pipe">- ${t('unit.m')}</td>
          </tr>
          <tr>
            <td id="spec-label-cladding">${t('spec.cladding_default')}</td>
            <td id="spec-cladding-boards">- ${t('unit.pcs')}</td>
          </tr>
          <tr>
            <td>${t('spec.hardware_label')}</td>
            <td id="spec-hardware">- ${t('unit.pcs')}</td>
          </tr>
          <tr>
            <td>${t('spec.spans_label')}</td>
            <td id="spec-spans">-</td>
          </tr>
        </tbody>
      </table>
    `;

    this.specLabelCladding = el.querySelector('#spec-label-cladding') as HTMLElement;
    this.specLabelTreads = el.querySelector('#spec-label-treads') as HTMLElement;
    this.specLabelPipe = el.querySelector('#spec-label-pipe') as HTMLElement;
    this.specTreads = el.querySelector('#spec-treads') as HTMLElement;
    this.specPipe = el.querySelector('#spec-pipe') as HTMLElement;
    this.specCladdingBoards = el.querySelector('#spec-cladding-boards') as HTMLElement;
    this.specHardware = el.querySelector('#spec-hardware') as HTMLElement;
    this.specSpans = el.querySelector('#spec-spans') as HTMLElement;

    return el;
  }

  private createEstimateView(): HTMLElement {
    const el = document.createElement('div');
    el.className = 'cad-panel-content';
    el.innerHTML = `
      <table class="cad-spec-table">
        <thead>
          <tr>
            <th>${t('estimate.col.item')}</th>
            <th>${t('estimate.col.qty')}</th>
            <th>${t('estimate.col.price')}</th>
            <th>${t('estimate.col.total')}</th>
          </tr>
        </thead>
        <tbody id="est-tbody"></tbody>
        <tfoot>
          <tr class="total-row">
            <td colspan="3">${t('estimate.grand_total')}</td>
            <td id="est-grand-total">${formatPrice(0)}</td>
          </tr>
        </tfoot>
      </table>
    `;

    this.estimateTableBody = el.querySelector('#est-tbody') as HTMLElement;
    this.estimateGrandTotal = el.querySelector('#est-grand-total') as HTMLElement;

    return el;
  }

  private createCuttingView(): HTMLElement {
    const el = document.createElement('div');
    el.className = 'cad-panel-content';
    el.innerHTML = `
      <div id="cutting-summary" class="cad-badge" style="margin-bottom: 8px;">
        ${t('cutting.loading')}
      </div>
      <div id="cutting-selected" class="cut-selected" hidden></div>
      <div id="cutting-bars-list"></div>
    `;

    // клик по куску выделяет элемент в 3D
    el.addEventListener('click', (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('[data-cut-clear]')) {
        this.selectTube(null);
        return;
      }
      const piece = target.closest('[data-tube-id]') as HTMLElement | null;
      if (!piece) return;
      const id = piece.dataset.tubeId || null;
      this.selectTube(id === this.selectedTubeId ? null : id);
    });

    this.cuttingContainer = el;
    return el;
  }

  private bindDimensionPair(
    slider: HTMLInputElement,
    numberInput: HTMLInputElement,
    min: number,
    max: number,
    onUpdate: (value: number) => void
  ): void {
    const update = (raw: string) => {
      const clamped = Math.max(min, Math.min(max, Number(raw) || min));
      slider.value = String(clamped);
      numberInput.value = String(clamped);
      onUpdate(clamped);
    };

    slider.addEventListener('input', () => update(slider.value));
    numberInput.addEventListener('change', () => update(numberInput.value));
  }

  updateAll(layout: StairLayoutResult, selection: CatalogSelection): void {
    this.lastLayout = layout;
    this.lastSelection = selection;
    const pipeCutting = calculatePipeCutting(layout, selection);
    const boardCutting = calculateBoardCutting(layout, selection);
    const estimate = buildStairsEstimate(layout, selection, pipeCutting, boardCutting);

    this.drawingsView.update(layout);
    this.updateSpecInfo(layout, selection);

    if (this.badgeStepInfo) {
      const plan = layout.stepPlan;
      const h = Math.round(layout.stepHeight * 10) / 10;
      let text = t('params.step_summary', { count: layout.stepCount, height: h });
      if (plan && plan.riserHeightMm > 0) {
        const rip = plan.ripWidthMm > 0.5 ? t('params.step_rip_suffix', { rip: Math.round(plan.ripWidthMm) }) : '';
        text += t('params.step_riser_suffix', { riser: Math.round(plan.riserHeightMm), board: plan.boardWidthMm, rip });
      }
      this.badgeStepInfo.textContent = text;
    }
    if (this.specTreads) {
      this.specTreads.textContent = t('spec.treads_value', {
        steps: layout.stepCount,
        width: layout.totalWidth,
        boards: boardCutting.treads.boardsCount,
        stockM: boardCutting.treads.stockLengthMm / 1000
      });
    }
    if (this.specPipe) {
      this.specPipe.textContent = t('spec.pipe_value', { stocks: pipeCutting.pipeStocksCount, lengthM: layout.totalPipeLengthM });
    }
    if (this.specCladdingBoards) {
      const claddingBoards = boardCutting.cladding?.boardsCount ?? 0;
      this.specCladdingBoards.textContent = t('spec.cladding_value', {
        boards: claddingBoards,
        lengthM: ((claddingBoards * (boardCutting.cladding?.stockLengthMm ?? 3000)) / 1000).toFixed(1)
      });
    }
    if (this.specHardware) {
      this.specHardware.textContent = t('spec.hardware_value', {
        total: layout.fasteners.totalScrewsWithReserve,
        treads: layout.fasteners.treads.countWithReserve,
        boards: layout.fasteners.risersAndCladding.countWithReserve
      });
    }
    if (this.specSpans) {
      this.specSpans.textContent = t('spec.spans_value', { spans: layout.spacing.spans.join(' | ') });
    }

    if (this.estimateTableBody) {
      this.estimateTableBody.innerHTML = estimate.rows
        .map((row: FlatEstimateRow) => `
          <tr style="${row.isGroup ? 'font-weight: 600; background: #f9fafb;' : ''}">
            <td>${row.isGroup ? `${row.name}` : `&nbsp;&nbsp;• ${row.name}`}</td>
            <td>${row.isGroup ? '' : `${row.count} ${row.unit}`}</td>
            <td>${row.isGroup ? '' : formatPrice(row.unitPrice)}</td>
            <td>${formatPrice(row.totalPrice)}</td>
          </tr>
        `)
        .join('');

      this.estimateGrandTotal.textContent = formatPrice(estimate.grandTotal);
    }

    this.renderCutting(pipeCutting, boardCutting, selection);
  }
  private updateSpecInfo(layout: StairLayoutResult, selection: CatalogSelection): void {
    const { profile, tread, cladding: board } = selection;

    if (this.specLabelCladding) {
      this.specLabelCladding.textContent = t('spec.cladding_label', { name: catalogItemName('cladding', board.id, board.name) });
    }
    if (this.labelCladdingToggle) {
      this.labelCladdingToggle.textContent = t('params.side_cladding_with_width', { width: board.widthMm });
    }
    if (this.specLabelTreads) {
      this.specLabelTreads.textContent = t('spec.treads_label', {
        name: catalogItemName('tread', tread.id, tread.name),
        thickness: tread.thicknessMm,
        depth: tread.depthMm
      });
    }
    if (this.specLabelPipe) {
      this.specLabelPipe.textContent = t('spec.pipe_label', { name: catalogItemName('profile', profile.id, profile.name) });
    }
    if (this.specWarnings) {
      const warnings = [
        ...(layout.stepPlan?.warnings ?? []),
        ...checkCatalogSelection(selection, layout)
      ];
      this.specWarnings.hidden = warnings.length === 0;
      this.specWarnings.innerHTML = warnings.map((w) => `<div>⚠ ${w}</div>`).join('');
    }
  }


  private selectTube(tubeId: string | null): void {
    this.selectedTubeId = tubeId;
    this.refreshCutSelection();
    this.onTubeSelectCallback(tubeId);
  }

  private refreshCutSelection(): void {
    if (!this.cuttingContainer) return;
    const selectedInfo = this.cuttingContainer.querySelector('#cutting-selected') as HTMLElement | null;
    let found: HTMLElement | null = null;

    this.cuttingContainer.querySelectorAll<HTMLElement>('[data-tube-id]').forEach((node) => {
      const isSelected = this.selectedTubeId !== null && node.dataset.tubeId === this.selectedTubeId;
      node.classList.toggle('selected', isSelected);
      if (isSelected && !found) found = node;
    });

    if (!selectedInfo) return;
    if (found && this.selectedTubeId) {
      const node = found as HTMLElement;
      selectedInfo.hidden = false;
      selectedInfo.innerHTML =
        `<span>${t('cutting.selected', { name: node.dataset.name ?? '', id: this.selectedTubeId })}</span>` +
        `<button type="button" class="cut-clear" data-cut-clear>${t('cutting.clear_selection')}</button>`;
    } else {
      selectedInfo.hidden = true;
      selectedInfo.innerHTML = '';
    }
  }

  private renderCutSection(title: string, cutMap: StockCutMapItem[], kind: 'pipe' | 'boards'): string {
    // узким кускам подписи чипами
    const MIN_LABEL_PCT = 6;
    const bars = cutMap
      .map((bar) => {
        const segmentsHtml = bar.parts
          .map((p) => {
            const pct = (p.length / bar.stockLength) * 100;
            const label = pct >= MIN_LABEL_PCT ? p.length : '';
            return `<div class="cut-segment" data-tube-id="${p.tubeId}" data-name="${p.name}" style="width: ${pct}%; flex-basis: ${pct}%;" title="${p.name}">${label}</div>`;
          })
          .join('');

        const chipsHtml = bar.parts
          .map((p) => `<button type="button" class="cut-chip" data-tube-id="${p.tubeId}" data-name="${p.name}" title="${p.name}">${p.length}</button>`)
          .join('');

        const wastePct = (bar.remainLength / bar.stockLength) * 100;
        const wasteHtml = bar.remainLength > 0
          ? `<div class="cut-segment waste" style="width: ${wastePct}%; flex-basis: ${wastePct}%;" title="${t('cutting.remain_tooltip', { length: bar.remainLength })}">${wastePct >= MIN_LABEL_PCT ? bar.remainLength : ''}</div>`
          : '';
        const wasteChip = bar.remainLength > 0
          ? `<span class="cut-chip waste" title="${t('cutting.remain_label')}">${t('cutting.remain_short', { length: bar.remainLength })}</span>`
          : '';

        return `
          <div class="cut-bar-container">
            <div class="cut-bar-header">
              <span>${t('cutting.bar_header', {
                kind: t(kind === 'pipe' ? 'cutting.bar_pipe' : 'cutting.bar_board'),
                index: bar.stockIndex,
                length: bar.stockLength
              })}</span>
              <span>${t('cutting.bar_remain', { length: bar.remainLength, percent: bar.wastePercent })}</span>
            </div>
            <div class="cut-bar-visual">
              ${segmentsHtml}
              ${wasteHtml}
            </div>
            <div class="cut-chips">${chipsHtml}${wasteChip}</div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="cut-section cut-section-${kind}">
        <div class="cut-section-title">${title}</div>
        ${bars}
      </div>
    `;
  }

  private renderCutting(pipeCutting: CuttingOptimizationResult, boardCutting: BoardCuttingResult, selection: CatalogSelection): void {
    if (!this.cuttingContainer) return;
    const { profile, cladding: claddingSpec } = selection;
    const profileName = catalogItemName('profile', profile.id, profile.name);
    const summary = this.cuttingContainer.querySelector('#cutting-summary');
    const list = this.cuttingContainer.querySelector('#cutting-bars-list');
    const stockM = profile.stockLengthMm / 1000;
    const cladding = boardCutting.cladding;

    if (summary) {
      summary.innerHTML =
        t('cutting.summary_base', {
          profile: profileName,
          stockM,
          pipes: pipeCutting.pipeStocksCount,
          treads: boardCutting.treads.boardsCount
        }) +
        (cladding
          ? t('cutting.summary_cladding', {
              cladding: catalogItemName('cladding', claddingSpec.id, claddingSpec.name),
              count: cladding.boardsCount
            })
          : '');
    }

    if (list) {
      const pipeTitle = t('cutting.section_title', {
        title: profileName,
        stockM,
        count: pipeCutting.pipeStocksCount,
        cuts: pipeCutting.totalCuts,
        wastePercent: pipeCutting.wastePercent,
        wasteM: pipeCutting.totalWasteM
      });
      const sectionTitle = (s: BoardCuttingResult['treads']): string =>
        t('cutting.section_title', {
          title: s.title,
          stockM: s.stockLengthMm / 1000,
          count: s.boardsCount,
          cuts: s.totalCuts,
          wastePercent: s.wastePercent,
          wasteM: s.totalWasteM
        }) +
        (s.joints > 0 ? t('cutting.section_joints', { joints: s.joints }) : '');

      list.innerHTML =
        this.renderCutSection(pipeTitle, pipeCutting.cutMap, 'pipe') +
        this.renderCutSection(sectionTitle(boardCutting.treads), boardCutting.treads.cutMap, 'boards') +
        (cladding ? this.renderCutSection(sectionTitle(cladding), cladding.cutMap, 'boards') : '');
    }

    if (this.selectedTubeId && !this.cuttingContainer.querySelector(`[data-tube-id="${this.selectedTubeId}"]`)) {
      this.selectedTubeId = null;
      this.onTubeSelectCallback(null);
    }
    this.refreshCutSelection();
  }
}
