import type { TranslationKey } from './ru';

export const en: Record<TranslationKey, string> = {
  // App
  'app.title': '3D Stair Configurator | Oliver Deck CAD',
  'app.webgl_unavailable':
    '3D view is unavailable: the browser could not create a WebGL context. Close extra 3D tabs or restart the browser and reload the page. Drawings, estimate and cutting still work.',
  'app.webgl_log': '3D unavailable:',

  // Units
  'unit.mm': 'mm',
  'unit.m': 'm',
  'unit.pcs': 'pcs',
  'unit.pcs_dot': 'pcs.',
  'unit.pack': 'pack',
  'unit.set': 'set',

  // Menubar & panels
  'menu.window': 'Window',
  'menu.panels': 'Panels',
  'menu.reset_layout': 'Reset layout',

  'panel.viewport': '3D Model',
  'panel.drawings': 'Drawings',
  'panel.params': 'Structure',
  'panel.materials': 'Materials',
  'panel.view': 'View',
  'panel.estimate': 'Estimate',
  'panel.cutting': 'Cutting',
  'panel.spec': 'Specification',

  // Structure panel
  'params.support_mode': 'Frame support',
  'params.support.posts': 'On posts',
  'params.support.concrete': 'On concrete base',

  'params.stair_type': 'Stair layout',
  'params.stair_type.straight': 'Straight',
  'params.stair_type.corner_left': '1 corner (left)',
  'params.stair_type.corner_right': '1 corner (right)',
  'params.stair_type.corner_double': '2 corners',

  'params.width': 'Stair width (W), mm',
  'params.height': 'Stair height (H), mm',
  'params.post_pitch': 'Post spacing (center-to-center), mm',
  'params.elements': 'Structural elements',
  'params.risers': 'Vertical risers',
  'params.side_cladding': 'Side cladding',
  'params.side_cladding_with_width': 'Side cladding ({width} mm board)',

  'params.step_summary': '{count} steps × {height} mm',
  'params.step_riser_suffix': ' · riser {riser} mm from {board} mm board{rip}',
  'params.step_rip_suffix': ', rip cut {rip} mm',

  // Materials panel
  'materials.tread': 'Tread',
  'materials.cladding': 'Riser & cladding board',
  'materials.profile': 'Frame profile',

  // View panel
  'view.frame_mode': 'Display mode',
  'view.mode.solid': 'Solid',
  'view.mode.xray': 'X-Ray',
  'view.mode.frame': 'Frame only',
  'view.show_fasteners': 'Fastener points',
  'view.texture': 'Tread texture',
  'view.background': 'Environment / Background',
  'view.bg.white': 'White (neutral)',
  'view.bg.park': 'Park (skybox)',
  'view.bg.sky': 'Sky (skybox)',
  'view.bg.no': 'None',

  // Specification panel
  'spec.treads_default': 'WPC treads',
  'spec.treads_label': 'Treads {name} ({thickness}×{depth} mm)',
  'spec.pipe_default': 'Frame tube',
  'spec.pipe_label': '{name} mm (frame)',
  'spec.cladding_default': 'Cladding board',
  'spec.cladding_label': 'Cladding board {name} mm',
  'spec.hardware_label': 'Fasteners (screws +10% reserve)',
  'spec.spans_label': 'Clear post spans',

  'spec.treads_value': '{steps} pcs ({width} mm), {boards} boards × {stockM} m',
  'spec.pipe_value': '{stocks} bars ({lengthM} m)',
  'spec.cladding_value': '{boards} pcs (~{lengthM} m)',
  'spec.hardware_value': '{total} pcs ({treads} pcs 4.8×50 + {boards} pcs 4.2×32)',
  'spec.spans_value': '{spans} mm',

  // Estimate panel
  'estimate.col.item': 'Item',
  'estimate.col.qty': 'Qty',
  'estimate.col.price': 'Unit price',
  'estimate.col.total': 'Total',
  'estimate.grand_total': 'Grand total:',

  'estimate.root': 'Oliver Deck Exterior Stairs',
  'estimate.group.decking': 'Decking & treads',
  'estimate.group.frame': 'Metal frame',
  'estimate.group.hardware': 'Fasteners & hardware',
  'estimate.item.treads': '{name}, {thickness}×{depth} mm ({stockM} m board)',
  'estimate.item.cladding': 'Cladding board {name} mm ({stockM} m board)',
  'estimate.item.pipes': 'Steel {name} mm ({stockM} m bar)',
  'estimate.item.screws_treads': 'WPC screws {spec} (pack of 100)',
  'estimate.item.screws_cladding': 'Screws {spec} (pack of 100)',
  'estimate.item.brackets': 'Heavy-duty mounting brackets',

  // Cutting panel
  'cutting.loading': 'Calculating cutting plan...',
  'cutting.summary_base': 'Order: {profile} ({stockM} m) <b>{pipes} pcs</b> | treads <b>{treads} pcs</b>',
  'cutting.summary_cladding': ' | board {cladding} <b>{count} pcs</b>',
  'cutting.section_title': '{title} ({stockM} m): <b>{count} pcs</b> | cuts {cuts} | waste {wastePercent}% ({wasteM} m)',
  'cutting.section_joints': ' | <span class="cut-joint">joints: {joints}</span>',
  'cutting.treads_section': 'Treads {name}',
  'cutting.cladding_section': 'Board {name}',
  'cutting.bar_pipe': 'Bar',
  'cutting.bar_board': 'Board',
  'cutting.bar_header': '{kind} #{index} ({length} mm)',
  'cutting.bar_remain': 'Remnant: {length} mm ({percent}%)',
  'cutting.remain_tooltip': 'Remnant: {length} mm',
  'cutting.remain_label': 'Remnant',
  'cutting.remain_short': 'rem. {length}',
  'cutting.selected': 'Selected: <b>{name}</b> · <code>{id}</code>',
  'cutting.clear_selection': 'Clear ✕',
  'cutting.part_fallback': 'Part {length} mm',
  'cutting.part_split': '{name} (part {part}/{total})',

  // Parts & fasteners
  'part.base_rail': 'Base rail {length} mm',
  'part.diagonal': 'Diagonal brace {length} mm',
  'part.post': 'Post {length} mm',
  'part.joist': 'Cross joist {length} mm',
  'part.beam': 'Beam {length} mm',
  'part.side_board': 'Side board {length} mm',
  'part.tread': 'Tread {length} mm',
  'part.riser': 'Riser {length} mm',

  'fastener.tread_spec': '4.8×50 countersunk Torx self-drilling',
  'fastener.board_spec': '4.2×32 countersunk Torx WPC color-matched',

  // Warnings & errors
  'warn.step_above_max': 'above limit of {max} mm',
  'warn.step_board_limit': ' (limit reduced by {boardWidth} mm board width)',
  'warn.step_below_min': 'below minimum of {min} mm',
  'warn.step_height_invalid':
    'Height {height} mm cannot be divided into equal steps of {min}-{max} mm: closest option is {count} steps × {stepHeight} mm, {reason}.',
  'warn.blondel': 'Step comfort: 2h + b = {value} mm (standard: {min}-{max} mm).',

  'warn.catalog_width': 'Width {width} mm exceeds guideline for {profile} ({limit} mm): use a larger profile or verify structurally.',
  'warn.catalog_height': 'Height {height} mm exceeds guideline for {profile} ({limit} mm): use a larger profile or verify structurally.',
  'warn.catalog_clear_span': 'Clear joist span {span} mm is too small for {profile} on a {depth} mm tread.',
  'warn.catalog_post_pitch': 'Post spacing {pitch} mm is large for {profile} beams: verify deflection.',
  'warn.catalog_tread_joint': 'Longest tread ({length} mm) exceeds stock board length ({stock} mm): a joint will be required.',

  'error.catalog_empty': 'Catalog is empty: {label}',
  'error.catalog_profiles': 'profiles',
  'error.catalog_treads': 'treads',
  'error.catalog_claddings': 'cladding boards',

  // Catalog items (by id)
  'catalog.profile.sq-40x40x2': 'Tube 40×40×2',
  'catalog.profile.sq-60x60x3': 'Tube 60×60×3',
  'catalog.profile.sq-80x80x3': 'Tube 80×80×3',
  'catalog.tread.cm-305': 'WPC CM 305 (Oliver Deck)',
  'catalog.tread.terrapol-24x320': 'WPC Terrapol 24×320 (Oliver Deck)',
  'catalog.cladding.mpk-11x145': 'MPC 11×145',
  'catalog.cladding.oliverdeck-standart-12x140': 'Oliverdeck Standart 12×140',
  'catalog.cladding.cm-10x150': 'Cladding CM 10×150',
  'catalog.cladding.oliverdeck-premium-12x140': 'Oliverdeck Premium 12×140',
  'catalog.cladding.polivan-denpasar-11x140': 'Polivan Denpasar 11×140',
  'catalog.cladding.woodvex-10x130': 'Woodvex 10×130',

  // Drawings: toolbar & views
  'drawing.toolbar.fit': 'Fit to view',
  'drawing.toolbar.zoom_out': 'Zoom out',
  'drawing.toolbar.zoom_in': 'Zoom in',
  'drawing.toolbar.dxf': 'Download current view as DXF (AutoCAD, nanoCAD, CNC)',
  'drawing.toolbar.svg': 'Download current view as SVG (scale print)',
  'drawing.toolbar.vcad': 'Download all stair drawings (.vcad)',

  'drawing.view.side': 'Side view',
  'drawing.view.front': 'Section {section}',
  'drawing.view.plan': 'Post plan ({section})',
  'drawing.view.levels': 'Tier frames',
  'drawing.view.fasteners': 'Fastener layout',

  // Drawings: titles, labels & legends
  'drawing.title.side': 'Side view',
  'drawing.title.front': 'Section {section} (view from wall)',
  'drawing.title.plan': 'Post layout plan (Section {section})',
  'drawing.title.levels': 'Horizontal frame layout by tiers',
  'drawing.title.fasteners': 'Tread fastener layout',

  'drawing.level': 'Level {level}',
  'drawing.level_viewport': 'Level {tier} (elev. +{elevation}), Section {section}',
  'drawing.concrete': 'Concrete',

  'drawing.plan.post_cut': 'Post {size}×{size} mm in section, {count} pcs.',
  'drawing.plan.post_upper': 'Upper tier post (above section cut), {count} pcs.',
  'drawing.plan.base_rail': 'Ground base rail',
  'drawing.plan.faint_beams': 'Frame beams under decking (schematic)',

  'drawing.levels.diagonals_note':
    '45° diagonal pairs: corner offset {offset} mm, gap {gap} mm, centerline length {length} mm',

  'drawing.fasteners.legend_tread':
    'Screw {spec}: {fromNose} mm from nose and {fromBack} mm from rear edge, along joist axes',
  'drawing.fasteners.legend_miter': 'Same at 45° miter joint: {offset} mm from seam line',
  'drawing.fasteners.legend_summary':
    'Treads: {treads} pcs. Risers: {risers} pcs., side cladding: {cladding} pcs. ({spec}, 2 per post, {edge} mm from board edges)',

  // Drawings: CAD layers, blocks & styles
  'drawing.layer.outline': 'Outline',
  'drawing.layer.thin': 'Thin',
  'drawing.layer.tread': 'Treads',
  'drawing.layer.riser': 'Risers',
  'drawing.layer.cut_board': 'Section-Board',
  'drawing.layer.cut_steel': 'Section-Steel',
  'drawing.layer.concrete': 'Concrete',
  'drawing.layer.ground': 'Ground',
  'drawing.layer.faint_beam': 'Beams-Schematic',
  'drawing.layer.hidden': 'Hidden',
  'drawing.layer.dimensions': 'Dimensions',
  'drawing.layer.levels': 'Levels',
  'drawing.layer.fasteners': 'Fasteners',
  'drawing.layer.section_marks': 'Section-Marks',
  'drawing.layer.notes': 'Notes',

  'drawing.block.plus': 'Fastener-Plus',
  'drawing.block.plus_desc': 'Tread screw',
  'drawing.block.cross': 'Fastener-Cross',
  'drawing.block.cross_desc': '45° miter screw',
  'drawing.block.level_mark': 'Level-Mark',
  'drawing.block.level_mark_desc': 'Elevation mark',
  'drawing.block.section_cut': 'Section-Cut',
  'drawing.block.section_cut_desc': 'Section cut symbol',

  'drawing.style.dim_text': 'Dimensions',
  'drawing.style.dim': 'Stairs',
};
