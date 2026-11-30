export const ru = {
  // Приложение
  'app.title': 'Конфигуратор лестницы 3D | Oliver Deck CAD',
  'app.webgl_unavailable':
    '3D-вид недоступен: браузер не создал WebGL-контекст. Закройте лишние вкладки с 3D или перезапустите браузер и обновите страницу. Чертежи, смета и раскрой работают.',
  'app.webgl_log': '3D недоступно:',

  // Единицы измерения
  'unit.mm': 'мм',
  'unit.m': 'м',
  'unit.pcs': 'шт',
  'unit.pcs_dot': 'шт.',
  'unit.pack': 'уп.',
  'unit.set': 'компл.',

  // Меню и панели
  'menu.window': 'Окно',
  'menu.panels': 'Панели',
  'menu.reset_layout': 'Сбросить раскладку',

  'panel.viewport': '3D Модель',
  'panel.drawings': 'Чертежи',
  'panel.params': 'Конструкция',
  'panel.materials': 'Материалы',
  'panel.view': 'Вид',
  'panel.estimate': 'Смета',
  'panel.cutting': 'Раскрой',
  'panel.spec': 'Спецификация',

  // Панель «Конструкция»
  'params.support_mode': 'Опора каркаса',
  'params.support.posts': 'На опорах',
  'params.support.concrete': 'На бетонном основании',

  'params.stair_type': 'Форма марша',
  'params.stair_type.straight': 'Прямая',
  'params.stair_type.corner_left': 'С 1 углом слева',
  'params.stair_type.corner_right': 'С 1 углом справа',
  'params.stair_type.corner_double': 'С 2 углами',

  'params.width': 'Ширина марша (W), мм',
  'params.height': 'Высота крыльца (H), мм',
  'params.post_pitch': 'Шаг опор (между осями), мм',
  'params.elements': 'Конструктивные элементы',
  'params.risers': 'Вертикальные подступенки',
  'params.side_cladding': 'Боковая зашивка',
  'params.side_cladding_with_width': 'Боковая зашивка (доска {width} мм)',

  'params.step_summary': '{count} ступ. по {height} мм',
  'params.step_riser_suffix': ' · подступенок {riser} мм из доски {board} мм{rip}',
  'params.step_rip_suffix': ', срез доски {rip} мм',

  // Панель «Материалы»
  'materials.tread': 'Ступень',
  'materials.cladding': 'Доска подступенков и зашивки',
  'materials.profile': 'Профиль каркаса',

  // Панель «Вид»
  'view.frame_mode': 'Режим отображения каркаса',
  'view.mode.solid': 'Сплошной',
  'view.mode.xray': 'Рентген (X-Ray)',
  'view.mode.frame': 'Только каркас',
  'view.show_fasteners': 'Точки крепления',
  'view.texture': 'Текстура ступеней',
  'view.background': 'Окружение / Фон',
  'view.bg.white': 'Белый (нейтральный)',
  'view.bg.park': 'Парк (куб)',
  'view.bg.sky': 'Небо (куб)',
  'view.bg.no': 'Без фона',

  // Панель «Спецификация»
  'spec.treads_default': 'Ступени ДПК',
  'spec.treads_label': 'Ступени {name} ({thickness}×{depth} мм)',
  'spec.pipe_default': 'Труба каркаса',
  'spec.pipe_label': '{name} мм (каркас)',
  'spec.cladding_default': 'Заборная доска',
  'spec.cladding_label': 'Заборная доска {name} мм',
  'spec.hardware_label': 'Крепёж (саморезы с запасом 10%)',
  'spec.spans_label': 'Пролёты стоек в свету',

  'spec.treads_value': '{steps} шт ({width} мм), досок {boards} × {stockM} м',
  'spec.pipe_value': '{stocks} хлыстов ({lengthM} м)',
  'spec.cladding_value': '{boards} шт (~{lengthM} м)',
  'spec.hardware_value': '{total} шт ({treads} шт 4.8×50 + {boards} шт 4.2×32)',
  'spec.spans_value': '{spans} мм',

  // Панель «Смета»
  'estimate.col.item': 'Позиция',
  'estimate.col.qty': 'Кол-во',
  'estimate.col.price': 'Цена',
  'estimate.col.total': 'Сумма',
  'estimate.grand_total': 'Итого по смете:',

  'estimate.root': 'Лестница приставная Oliver Deck',
  'estimate.group.decking': 'Настил и ступени',
  'estimate.group.frame': 'Металлокаркас',
  'estimate.group.hardware': 'Крепёж и фурнитура',
  'estimate.item.treads': '{name}, {thickness}×{depth} мм (доска {stockM} м)',
  'estimate.item.cladding': 'Заборная доска {name} мм (доска {stockM} м)',
  'estimate.item.pipes': 'Профильная {name} мм (хлыст {stockM} м)',
  'estimate.item.screws_treads': 'Саморезы для ДПК {spec} (уп. 100 шт)',
  'estimate.item.screws_cladding': 'Саморезы {spec} (уп. 100 шт)',
  'estimate.item.brackets': 'Монтажные уголки усиленные',

  // Панель «Раскрой»
  'cutting.loading': 'Расчёт раскроя...',
  'cutting.summary_base': 'Закупка: {profile} ({stockM} м) <b>{pipes} шт</b> | ступени <b>{treads} шт</b>',
  'cutting.summary_cladding': ' | доска {cladding} <b>{count} шт</b>',
  'cutting.section_title': '{title} ({stockM} м): <b>{count} шт</b> | резов {cuts} | отход {wastePercent}% ({wasteM} м)',
  'cutting.section_joints': ' | <span class="cut-joint">стыков: {joints}</span>',
  'cutting.treads_section': 'Ступени {name}',
  'cutting.cladding_section': 'Доска {name}',
  'cutting.bar_pipe': 'Хлыст',
  'cutting.bar_board': 'Доска',
  'cutting.bar_header': '{kind} #{index} ({length} мм)',
  'cutting.bar_remain': 'Остаток: {length} мм ({percent}%)',
  'cutting.remain_tooltip': 'Остаток: {length} мм',
  'cutting.remain_label': 'Остаток',
  'cutting.remain_short': 'ост. {length}',
  'cutting.selected': 'Выбрано: <b>{name}</b> · <code>{id}</code>',
  'cutting.clear_selection': 'Снять ✕',
  'cutting.part_fallback': 'Деталь {length} мм',
  'cutting.part_split': '{name} (часть {part}/{total})',

  // Наименования деталей и крепежа
  'part.base_rail': 'Нижняя обвязка {length} мм',
  'part.diagonal': 'Диагональ {length} мм',
  'part.post': 'Стойка {length} мм',
  'part.joist': 'Перемычка {length} мм',
  'part.beam': 'Балка {length} мм',
  'part.side_board': 'Боковая доска {length} мм',
  'part.tread': 'Ступень {length} мм',
  'part.riser': 'Подступенок {length} мм',

  'fastener.tread_spec': '4.8×50 потай Torx со сверлом',
  'fastener.board_spec': '4.2×32 потай Torx в цвет ДПК',

  // Предупреждения и ошибки
  'warn.step_above_max': 'выше предела {max} мм',
  'warn.step_board_limit': ' (предел сужен шириной доски {boardWidth} мм)',
  'warn.step_below_min': 'ниже минимума {min} мм',
  'warn.step_height_invalid':
    'Высоту {height} мм нельзя разделить на равные ступени {min}-{max} мм: ближайший вариант {count} ступ. по {stepHeight} мм, {reason}.',
  'warn.blondel': 'Удобство шага: 2h + b = {value} мм при норме {min}-{max} мм.',

  'warn.catalog_width': 'Ширина {width} мм больше ориентира для {profile} ({limit} мм): нужен профиль крупнее или расчёт.',
  'warn.catalog_height': 'Высота {height} мм больше ориентира для {profile} ({limit} мм): нужен профиль крупнее или расчёт.',
  'warn.catalog_clear_span': 'Просвет перемычки {span} мм слишком мал для {profile} на ступени {depth} мм.',
  'warn.catalog_post_pitch': 'Шаг опор {pitch} мм велик для балок {profile}: проверьте прогиб расчётом.',
  'warn.catalog_tread_joint': 'Самая длинная ступень {length} мм длиннее доски {stock} мм: потребуется стык.',

  'error.catalog_empty': 'Каталог пуст: {label}',
  'error.catalog_profiles': 'профили',
  'error.catalog_treads': 'ступени',
  'error.catalog_claddings': 'доски обшивки',

  // Каталог материалов (по id из stairs-catalog.json)
  'catalog.profile.sq-40x40x2': 'Труба 40×40×2',
  'catalog.profile.sq-60x60x3': 'Труба 60×60×3',
  'catalog.profile.sq-80x80x3': 'Труба 80×80×3',
  'catalog.tread.cm-305': 'ДПК CM 305 (Oliver Deck)',
  'catalog.tread.terrapol-24x320': 'ДПК Terrapol 24×320 (Oliver Deck)',
  'catalog.cladding.mpk-11x145': 'МПК 11×145',
  'catalog.cladding.oliverdeck-standart-12x140': 'Oliverdeck Standart 12×140',
  'catalog.cladding.cm-10x150': 'Заборная CM 10×150',
  'catalog.cladding.oliverdeck-premium-12x140': 'Oliverdeck Premium 12×140',
  'catalog.cladding.polivan-denpasar-11x140': 'Polivan Denpasar 11×140',
  'catalog.cladding.woodvex-10x130': 'Woodvex 10×130',

  // Чертежи: тулбар и виды
  'drawing.toolbar.fit': 'Вписать в окно',
  'drawing.toolbar.zoom_out': 'Уменьшить',
  'drawing.toolbar.zoom_in': 'Увеличить',
  'drawing.toolbar.dxf': 'Скачать текущий вид в DXF (AutoCAD, nanoCAD, Компас, ЧПУ)',
  'drawing.toolbar.svg': 'Скачать текущий вид в SVG (печать в масштабе)',
  'drawing.toolbar.vcad': 'Скачать все чертежи лестницы (.vcad)',

  'drawing.view.side': 'Вид сбоку',
  'drawing.view.front': 'Разрез {section}',
  'drawing.view.plan': 'План стоек ({section})',
  'drawing.view.levels': 'Каркасы по уровням',
  'drawing.view.fasteners': 'Точки крепления',

  // Чертежи: заголовки, подписи и легенды
  'drawing.title.side': 'Вид сбоку',
  'drawing.title.front': 'Разрез {section} (вид от стены)',
  'drawing.title.plan': 'План расположения стоек (сечение {section})',
  'drawing.title.levels': 'Схема горизонтальных каркасов по уровням',
  'drawing.title.fasteners': 'Схема точек крепления ступеней',

  'drawing.level': 'Уровень {level}',
  'drawing.level_viewport': 'Уровень {tier} (отм. +{elevation}), сечение {section}',
  'drawing.concrete': 'Бетон',

  'drawing.plan.post_cut': 'Стойка {size}×{size} мм в сечении, {count} шт.',
  'drawing.plan.post_upper': 'Стойка верхних коробок (выше сечения), {count} шт.',
  'drawing.plan.base_rail': 'Нижняя обвязка по земле',
  'drawing.plan.faint_beams': 'Балки каркаса под настилом (условно)',

  'drawing.levels.diagonals_note':
    'Диагонали 45° парами: отступ от вершины {offset} мм, зазор между ними {gap} мм, длина по оси {length} мм',

  'drawing.fasteners.legend_tread':
    'Саморез {spec}: {fromNose} мм от носика и {fromBack} мм от заднего края ступени, на осях поперечин',
  'drawing.fasteners.legend_miter': 'То же у торцовки 45°: {offset} мм от линии шва',
  'drawing.fasteners.legend_summary':
    'Ступени: {treads} шт. Подступенки: {risers} шт., боковая зашивка: {cladding} шт. ({spec}, по 2 на стойку, {edge} мм от краёв доски)',

  // Чертежи: слои, блоки и стили (для DXF / SVG)
  'drawing.layer.outline': 'Контур',
  'drawing.layer.thin': 'Тонкие',
  'drawing.layer.tread': 'Ступени',
  'drawing.layer.riser': 'Подступенки',
  'drawing.layer.cut_board': 'Сечение доски',
  'drawing.layer.cut_steel': 'Сечение металла',
  'drawing.layer.concrete': 'Бетон',
  'drawing.layer.ground': 'Земля',
  'drawing.layer.faint_beam': 'Балки условно',
  'drawing.layer.hidden': 'Невидимые',
  'drawing.layer.dimensions': 'Размеры',
  'drawing.layer.levels': 'Отметки',
  'drawing.layer.fasteners': 'Крепёж',
  'drawing.layer.section_marks': 'Секущие',
  'drawing.layer.notes': 'Надписи',

  'drawing.block.plus': 'Крепёж +',
  'drawing.block.plus_desc': 'Саморез по ступени',
  'drawing.block.cross': 'Крепёж ×',
  'drawing.block.cross_desc': 'Саморез у торцовки 45°',
  'drawing.block.level_mark': 'Отметка уровня',
  'drawing.block.level_mark_desc': 'Отметка уровня (ГОСТ 21.101)',
  'drawing.block.section_cut': 'Секущая плоскость',
  'drawing.block.section_cut_desc': 'Обозначение секущей плоскости (ГОСТ 2.305)',

  'drawing.style.dim_text': 'Размеры',
  'drawing.style.dim': 'Лестница',
} as const;

export type TranslationKey = keyof typeof ru;
