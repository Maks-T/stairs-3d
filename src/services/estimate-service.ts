import { Estimate } from 'estimate';
import type { StairLayoutResult } from '@calculation/stairs';
import type { CatalogSelection } from '@/catalog/stairs-catalog';
import type { BoardCuttingResult, CuttingOptimizationResult } from '@/services/cutting-service';
import { catalogItemName, t } from '@/i18n';

export interface FlatEstimateRow {
  id: string;
  name: string;
  unit: string;
  count: number;
  unitPrice: number;
  totalPrice: number;
  isGroup: boolean;
}

export function buildStairsEstimate(
  layout: StairLayoutResult,
  selection: CatalogSelection,
  cuttingResult: CuttingOptimizationResult,
  boardCutting: BoardCuttingResult
): { root: Estimate; rows: FlatEstimateRow[]; grandTotal: number } {
  const { profile, tread, cladding } = selection;
  const treadBoards = boardCutting.treads;
  const claddingBoards = boardCutting.cladding?.boardsCount ?? 0;
  const claddingStock = boardCutting.cladding?.stockLengthMm ?? cladding.stockLengthsMm[0] ?? 3000;

  const root = new Estimate({
    id: 'stair_root',
    name: t('estimate.root'),
    unit: t('unit.set'),
    count: 1
  });

  const deckGroup = root.add({
    id: 'group_decking',
    name: t('estimate.group.decking'),
    unit: t('unit.set')
  });

  deckGroup.add({
    id: 'item_treads',
    name: t('estimate.item.treads', {
      name: catalogItemName('tread', tread.id, tread.name),
      thickness: tread.thicknessMm,
      depth: tread.depthMm,
      stockM: treadBoards.stockLengthMm / 1000
    }),
    unit: t('unit.pcs'),
    count: treadBoards.boardsCount,
    value: Math.round((tread.pricePerMeter * treadBoards.stockLengthMm) / 1000)
  });

  if (claddingBoards > 0) {
    deckGroup.add({
      id: 'item_cladding',
      name: t('estimate.item.cladding', { name: catalogItemName('cladding', cladding.id, cladding.name), stockM: claddingStock / 1000 }),
      unit: t('unit.pcs'),
      count: claddingBoards,
      value: Math.round((cladding.pricePerMeter * claddingStock) / 1000)
    });
  }

  const frameGroup = root.add({
    id: 'group_frame',
    name: t('estimate.group.frame'),
    unit: t('unit.set')
  });

  frameGroup.add({
    id: 'item_pipes',
    name: t('estimate.item.pipes', {
      name: catalogItemName('profile', profile.id, profile.name).toLowerCase(),
      stockM: profile.stockLengthMm / 1000
    }),
    unit: t('unit.pcs'),
    count: cuttingResult.pipeStocksCount,
    value: profile.pricePerStock
  });

  const hardwareGroup = root.add({
    id: 'group_hardware',
    name: t('estimate.group.hardware'),
    unit: t('unit.set')
  });

  hardwareGroup.add({
    id: 'item_screws_treads',
    name: t('estimate.item.screws_treads', { spec: t('fastener.tread_spec') }),
    unit: t('unit.pack'),
    count: layout.fasteners.treads.boxesCount,
    value: 650
  });

  if (layout.fasteners.risersAndCladding.countRaw > 0) {
    hardwareGroup.add({
      id: 'item_screws_cladding',
      name: t('estimate.item.screws_cladding', { spec: t('fastener.board_spec') }),
      unit: t('unit.pack'),
      count: layout.fasteners.risersAndCladding.boxesCount,
      value: 490
    });
  }

  hardwareGroup.add({
    id: 'item_brackets',
    name: t('estimate.item.brackets'),
    unit: t('unit.pcs'),
    count: layout.stepCount * 4,
    value: 65
  });

  const rows: FlatEstimateRow[] = [];

  const traverse = (container: any) => {
    const el = container.element;
    const isRoot = el.id === 'stair_root';

    if (!isRoot) {
      rows.push({
        id: el.id,
        name: el.name,
        unit: el.unit,
        count: el.count,
        unitPrice: Math.round(el.unitPrice.total || el.value || 0),
        totalPrice: Math.round(el.price.total || 0),
        isGroup: el.role === 'group'
      });
    }

    if (container.children) {
      Object.values(container.children).forEach((child: any) => traverse(child));
    }
  };

  traverse(root);
  const grandTotal = Math.round(root.element.price.total || 0);

  return { root, rows, grandTotal };
}
