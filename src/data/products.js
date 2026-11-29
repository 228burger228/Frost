import blastFreezer12Img from '../assets/images/blast-freezer-12.png';
import blastFreezer10Img from '../assets/images/blast-freezer-10.png';
import blastFreezerTransparentImg from '../assets/images/blast-freezer-transparent.png';
import saladBarM35Img from '../assets/images/salad-bar-m35.png';
import displayCaseImg from '../assets/images/display-case.png';
import vitrinaShkafImg from '../assets/images/vitrina-shkaf.png';

// Реальные фотографии с Авито (ООО «АЛЕКСПРОМ»)
import vannaM413Img from '../assets/images/avito/vanna-m413.webp';
import vannaM313Img from '../assets/images/avito/vanna-m313.webp';
import vitrinaSalatyImg from '../assets/images/avito/vitrina-salaty.webp';
import vitrinaIngredientyImg from '../assets/images/avito/vitrina-ingredienty.webp';
import vitrinaOtelImg from '../assets/images/avito/vitrina-otel.webp';
import vitrinaGotovayaImg from '../assets/images/avito/vitrina-gotovaya.webp';
import vitrinaM3Img from '../assets/images/avito/vitrina-m3.webp';
import poverhnostImg from '../assets/images/avito/poverhnost-800x600.webp';
import saladettaImg from '../assets/images/avito/saladetta.webp';
import salatBarM2Img from '../assets/images/avito/salat-bar-m2.webp';
import salatBarM25Img from '../assets/images/avito/salat-bar-m25.webp';
import salatBarM4Img from '../assets/images/avito/salat-bar-m4.webp';
import salatBarM45Img from '../assets/images/avito/salat-bar-m45.webp';
import salatBarM513Img from '../assets/images/avito/salat-bar-m513.webp';
import salatBarM613Img from '../assets/images/avito/salat-bar-m613.webp';
import shoker10StdImg from '../assets/images/avito/shoker-10-std.webp';
import shoker10ProImg from '../assets/images/avito/shoker-10-pro.webp';
import shoker12NewImg from '../assets/images/avito/shoker-12-new.webp';
import shoker15Img from '../assets/images/avito/shoker-15.webp';
import shoker20Img from '../assets/images/avito/shoker-20.webp';
import shoker20ProImg from '../assets/images/avito/shoker-20-pro.webp';
import shokerArendaImg from '../assets/images/avito/shoker-arenda.webp';
import kameraValexImg from '../assets/images/avito/kamera-valex.webp';
import kameraValexPanelImg from '../assets/images/avito/kamera-valex-panel.webp';

export const formatPrice = (value) => {
  if (value === null || value === undefined) return 'Цена по запросу';
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0
  }).format(value);
};

export const categories = [
  { id: 'all', label: 'Все модели', count: 24 },
  { id: 'blast-freezers', label: 'Шоковая заморозка', count: 8 },
  { id: 'salad-bars', label: 'Салат-бары и ванны', count: 10 },
  { id: 'display-cases', label: 'Витрины и поверхности', count: 6 }
];

export const products = [
  // =========================================================================
  // 1. ШОКОВАЯ ЗАМОРОЗКА (8 позиций)
  // =========================================================================
  {
    id: 'blast-freezer-12',
    sku: 'KB-SHK-12',
    slug: 'shkaf-shokovoj-zamorozki-12-urovnej',
    name: 'Шкаф шоковой заморозки · 12 уровней',
    shortName: '12 ур. (465 000 ₽)',
    badge: 'Флагман · НДС',
    category: 'blast-freezers',
    categoryLabel: 'Шоковая заморозка',
    familyGroup: 'shock-cabinets',
    priceRub: 465000,
    vatDeductible: true,
    availability: 'in-stock',
    availabilityText: 'В наличии · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '380 В',
    image: shoker12NewImg,
    detailImage: blastFreezerTransparentImg,
    gallery: [blastFreezerTransparentImg, shoker12NewImg, blastFreezer12Img],
    dimensions: '780 × 850 × 1750 мм',
    power: '3.6 кВт · 380 В',
    weight: '195 кг',
    capacity: '0.26 м³',
    levels: '12 · GN 1/1 / 600×400 мм',
    tempRange: 'от −35 до +20 °C',
    cycleFreeze: '24 кг / 75 мин (+20 → −18 °C)',
    cycleCool: '55 мин (+90 → +3 °C)',
    defrost: 'Горячим газом · 10 мин',
    shelfLoad: 'до 40 кг на полку',
    warranty: '1 год (запчасти в наличии)',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/shkaf_shokovoy_zamorozki_12_urovney_novyy_1185902339',
    description: 'Флагманский шкаф шоковой заморозки на 12 уровней GN 1/1 (600×400 мм). Выход на рабочий режим через 2 минуты после включения, скоростная оттайка горячим газом 10 минут, слив в канализацию. Полки выдерживают до 40 кг каждая.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Ш × Г × В)', value: '780 × 850 × 1750 мм' },
        { label: 'Уровней загрузки', value: '12 (GN 1/1, 600 × 400 мм)' },
        { label: 'Полезный объём', value: '0.26 м³' },
        { label: 'Вес нетто', value: '195 кг' }
      ],
      performance: [
        { label: 'Температура камеры', value: 'от −35 до +20 °C' },
        { label: 'Заморозка (+20 → −18 °C)', value: '24 кг за 75 мин' },
        { label: 'Охлаждение (+90 → +3 °C)', value: '55 мин' },
        { label: 'Нагрузка на полку', value: 'до 40 кг' }
      ],
      electrical: [
        { label: 'Питание / фазы', value: '380 В · 3 фазы' },
        { label: 'Мощность', value: '3600 Вт (3.6 кВт)' },
        { label: 'Оттайка', value: 'Горячим газом (10 мин)' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Наличие / НДС', value: 'В наличии · вычет НДС' },
        { label: 'Гарантия', value: '1 год · детали на складе' }
      ]
    },
    specs: [
      { label: 'Количество уровней', value: '12 · GN 1/1, 600 × 400 мм' },
      { label: 'Габариты (Ш × Г × В)', value: '780 × 850 × 1750 мм' },
      { label: 'Объём камеры', value: '0.26 м³' },
      { label: 'Вес', value: '195 кг' },
      { label: 'Мощность / питание', value: '3600 Вт, 380 В, 3 фазы' },
      { label: 'Температура в камере', value: 'от −35 до +20 °C' },
      { label: 'Заморозка (+20 → −18 °C)', value: '24 кг за 75 минут' },
      { label: 'Охлаждение (+90 → +3 °C)', value: '55 минут' },
      { label: 'Оттайка', value: 'Горячим газом, 10 минут' },
      { label: 'Допустимая нагрузка на полку', value: 'до 40 кг' }
    ]
  },
  {
    id: 'blast-freezer-10-std',
    sku: 'KB-SHK-10S',
    slug: 'shkaf-shokovoj-zamorozki-10-urovnej',
    name: 'Шкаф шоковой заморозки · 10 уровней',
    shortName: '10 ур. (290 000 ₽)',
    badge: 'В наличии',
    category: 'blast-freezers',
    categoryLabel: 'Шоковая заморозка',
    familyGroup: 'shock-cabinets',
    priceRub: 290000,
    availability: 'in-stock',
    availabilityText: 'В наличии · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '380 В',
    image: shoker10StdImg,
    detailImage: shoker10StdImg,
    gallery: [shoker10StdImg, blastFreezer10Img],
    dimensions: '780 × 850 × 1600 мм',
    power: '2.8 кВт · 380 В',
    weight: '150 кг',
    capacity: '0.2 м³',
    levels: '10 · GN 1/1 / листы',
    tempRange: 'от −35 °C (низкотемп.)',
    cycleFreeze: '20 кг / 120 мин (+20 → −18 °C)',
    cycleCool: '80 мин (+90 → +3 °C)',
    defrost: 'Естественным теплопритоком',
    warranty: 'До 1 года',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/shkaf_shokovoy_zamorozki_10_urovney_7870114679',
    description: 'Надёжная рабочая модель на 10 уровней для цехов, пекарен и ресторанов. Принимает как гастроёмкости GN 1/1, так и пекарские листы. Охлаждение 20 кг за 80 мин, заморозка за 120 мин, полный цикл 90→−18 °C за 180 мин.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Ш × Г × В)', value: '780 × 850 × 1600 мм' },
        { label: 'Уровней загрузки', value: '10 уровней (GN 1/1 и листы)' },
        { label: 'Вес нетто', value: '150 кг' }
      ],
      performance: [
        { label: 'Охлаждение (+90 → +3 °C)', value: '20 кг за 80 мин' },
        { label: 'Заморозка (+20 → −18 °C)', value: '20 кг за 120 мин' },
        { label: 'Полный цикл (+90 → −18 °C)', value: '20 кг за 180 мин' }
      ],
      electrical: [
        { label: 'Питание', value: '380 В' },
        { label: 'Потребление', value: 'до 2.8 кВт' },
        { label: 'Оттайка', value: 'Естественным теплопритоком' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Статус', value: 'В наличии · СПб' },
        { label: 'Гарантия', value: 'До 1 года' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Количество уровней', value: '10 рабочих уровней' },
      { label: 'Габариты (Ш × Г × В)', value: '780 × 850 × 1600 мм' },
      { label: 'Вес', value: '150 кг' },
      { label: 'Питание / мощность', value: 'до 2.8 кВт · 380 В' },
      { label: 'Охлаждение (+90 → +3 °C)', value: '20 кг за 80 мин' },
      { label: 'Заморозка (+20 → −18 °C)', value: '20 кг за 120 мин' },
      { label: 'Полный цикл (+90 → −18 °C)', value: '20 кг за 180 мин' }
    ]
  },
  {
    id: 'blast-freezer-10-pro',
    sku: 'KB-SHK-10P',
    slug: 'shkaf-shokovoj-zamorozki-10-urovnej-pro',
    name: 'Шкаф шоковой заморозки · 10 ур. (усиленный)',
    shortName: '10 ур. PRO (410 000 ₽)',
    badge: 'Усиленный · НДС',
    category: 'blast-freezers',
    categoryLabel: 'Шоковая заморозка',
    familyGroup: 'shock-cabinets',
    priceRub: 410000,
    vatDeductible: true,
    availability: 'in-stock',
    availabilityText: 'В наличии · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '380 В',
    image: shoker10ProImg,
    detailImage: shoker10ProImg,
    gallery: [shoker10ProImg],
    dimensions: '780 × 840 × 1500 мм',
    power: '3.5 кВт · 380 В',
    weight: '180 кг',
    capacity: '0.2 м³',
    levels: '10 · шаг 75 мм (60×40 / GN 1/1)',
    tempRange: 'до −35 °C',
    cycleFreeze: '20 кг / 90 мин (+20 → −18 °C)',
    cycleCool: '60 мин (+90 → +3 °C)',
    defrost: 'Скоростная горячим газом',
    warranty: 'До 1 года',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/shkaf_shokovoy_zamorozki_na_10_urovney_1618818011',
    description: 'Скоростная усиленная модель на 10 уровней с шагом 75 мм. Заморозка полуфабрикатов (пельмени, котлеты, круассаны) за 45–50 мин при −35 °C. Скоростная оттайка горячим газом, возможен тест-драйв на складе.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Ш × Г × В)', value: '780 × 840 × 1500 мм' },
        { label: 'Уровни / шаг', value: '10 уровней · шаг 75 мм (GN 1/1)' },
        { label: 'Вес нетто', value: '180 кг' }
      ],
      performance: [
        { label: 'Охлаждение (+90 → +3 °C)', value: '20 кг за 60 мин' },
        { label: 'Заморозка (+20 → −18 °C)', value: '20 кг за 90 мин' },
        { label: 'Полный цикл (+90 → −18 °C)', value: '20 кг за 140 мин' }
      ],
      electrical: [
        { label: 'Питание / мощность', value: '380 В · 3500 Вт (3.5 кВт)' },
        { label: 'Оттайка', value: 'Скоростная горячим газом' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Наличие / НДС', value: 'В наличии · вычет НДС' },
        { label: 'Тест на складе', value: 'Доступен осмотр в СПб' }
      ]
    },
    specs: [
      { label: 'Габариты (Ш × Г × В)', value: '780 × 840 × 1500 мм' },
      { label: 'Количество уровней', value: '10 · шаг 75 мм (60×40 см, GN 1/1)' },
      { label: 'Вес', value: '180 кг' },
      { label: 'Мощность / питание', value: '3500 Вт · 380 В' },
      { label: 'Охлаждение (+90 → +3 °C)', value: '20 кг за 60 мин' },
      { label: 'Заморозка (+20 → −18 °C)', value: '20 кг за 90 мин' },
      { label: 'Полный цикл (+90 → −18 °C)', value: '20 кг за 140 мин' }
    ]
  },
  {
    id: 'blast-freezer-15',
    sku: 'KB-SHK-15',
    slug: 'shkaf-shokovoj-zamorozki-15-urovnej',
    name: 'Шкаф шоковой заморозки · 15 уровней',
    shortName: '15 ур. (480 000 ₽)',
    badge: '35 кг/цикл',
    category: 'blast-freezers',
    categoryLabel: 'Шоковая заморозка',
    familyGroup: 'shock-cabinets',
    priceRub: 480000,
    availability: 'in-stock',
    availabilityText: 'В наличии · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '380 В',
    image: shoker15Img,
    detailImage: shoker15Img,
    gallery: [shoker15Img],
    dimensions: '780 × 800 × 1800 мм',
    power: '4.2 кВт · 380 В',
    weight: '285 кг',
    capacity: '0.2 м³',
    levels: '15 · шаг 65 мм (GN 1/1 / 60×40)',
    tempRange: 'до −35 °C',
    cycleFreeze: '35 кг / 90 мин (+20 → −18 °C)',
    cycleCool: '55 мин (+75 → +3 °C)',
    defrost: 'Скоростная горячим газом',
    shelfLoad: 'до 40 кг на полку',
    warranty: '1 год (запчасти в РФ)',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/shkaf_shokovoy_zamorozki_na_15_urovney_7902922827',
    description: 'Высокопроизводительный шкаф на 15 уровней (шаг 65 мм) с сервисной доступностью с трёх сторон, выпариваемым конденсатом и быстросъёмной фронтальной панелью. Старт заморозки через 2 минуты, загрузка 35 кг.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Ш × Г × В)', value: '780 × 800 × 1800 мм' },
        { label: 'Уровни / шаг', value: '15 · шаг 65 мм (GN 1/1, 600×400)' },
        { label: 'Вес нетто', value: '~285 кг' }
      ],
      performance: [
        { label: 'Охлаждение (+75 → +3 °C)', value: '35 кг за 55 мин' },
        { label: 'Заморозка (+20 → −18 °C)', value: '35 кг за 90 мин' },
        { label: 'Полный цикл (+75 → −18 °C)', value: '35 кг за 130 мин' },
        { label: 'Полки', value: 'до 40 кг на уровень' }
      ],
      electrical: [
        { label: 'Питание / мощность', value: '380 В · 4.2 кВт' },
        { label: 'Оттайка', value: 'Горячим газом · автовыпаривание' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Обслуживание', value: 'Сервисный доступ с 3 сторон' },
        { label: 'Гарантия', value: '1 год · в наличии в СПб' }
      ]
    },
    specs: [
      { label: 'Габариты (Ш × Г × В)', value: '780 × 800 × 1800 мм' },
      { label: 'Уровни / шаг полок', value: '15 · шаг 65 мм (GN 1/1, 600×400 мм)' },
      { label: 'Вес нетто', value: '~285 кг' },
      { label: 'Питание / мощность', value: '380 В · 4.2 кВт' },
      { label: 'Производительность (35 кг)', value: '+75→+3 °C: 55 мин · +20→−18 °C: 90 мин' },
      { label: 'Дополнительно', value: 'Выпариваемый конденсат, доступ с 3 сторон' }
    ]
  },
  {
    id: 'blast-freezer-20',
    sku: 'KB-SHK-20',
    slug: 'shkaf-shokovoj-zamorozki-20-urovnej',
    name: 'Шкаф шоковой заморозки · 20 уровней',
    shortName: '20 ур. (652 000 ₽)',
    badge: '20 уровней · НДС',
    category: 'blast-freezers',
    categoryLabel: 'Шоковая заморозка',
    familyGroup: 'shock-cabinets',
    priceRub: 652000,
    vatDeductible: true,
    availability: 'in-stock',
    availabilityText: 'В наличии · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '380 В',
    image: shoker20Img,
    detailImage: shoker20Img,
    gallery: [shoker20Img],
    dimensions: 'Компактный цеховой корпус (1.2 м³)',
    power: '4.5 кВт · 380 В',
    levels: '20 уровней (до 40 кг/полка)',
    tempRange: 'Низкотемпературный режим',
    cycleFreeze: '120 мин (+90 → −18 °C)',
    cycleCool: 'Старт заморозки через 2 мин',
    defrost: 'Скоростная горячим газом',
    warranty: 'До 1 года',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/shkaf_shokovoy_zamorozki_20_urovney_1887795525',
    description: 'Профессиональный 20-уровневый шкаф шоковой заморозки для крупных пищевых цехов и фабрик-кухонь. Полная заморозка партии (+90 °C → −18 °C) за 120 минут, сервисный доступ с трёх сторон, нагрузка до 40 кг на полку.',
    specGroups: {
      dimensions: [
        { label: 'Уровней загрузки', value: '20 (переставляемые полки)' },
        { label: 'Объём', value: '1.2 м³' },
        { label: 'Нагрузка на полку', value: 'до 40 кг на уровень' }
      ],
      performance: [
        { label: 'Выход на рабочий режим', value: '2 минуты после включения' },
        { label: 'Полный цикл (+90 → −18 °C)', value: '120 минут' }
      ],
      electrical: [
        { label: 'Питание / мощность', value: '380 В · 4.5 кВт' },
        { label: 'Оттайка', value: 'Скоростная горячим газом' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Доступность / НДС', value: 'В наличии · вычет НДС' },
        { label: 'Сервис', value: 'Доступ с 3 сторон · гарантия 1 год' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Количество уровней', value: '20 уровней (до 40 кг на полку)' },
      { label: 'Мощность / питание', value: '4.5 кВт · 380 В' },
      { label: 'Полная заморозка (+90 → −18 °C)', value: '120 минут' },
      { label: 'Сервисное обслуживание', value: 'Доступ с трёх сторон, оттайка горячим газом' }
    ]
  },
  {
    id: 'blast-freezer-20-pro',
    sku: 'KB-SHK-20P',
    slug: 'shkaf-shokovoj-zamorozki-20-urovnej-6600w',
    name: 'Шкаф шоковой заморозки · 20 ур. (6.6 кВт)',
    shortName: '20 ур. 6.6 кВт (1.48M ₽)',
    badge: '40 кг за 50 мин',
    category: 'blast-freezers',
    categoryLabel: 'Шоковая заморозка',
    familyGroup: 'shock-cabinets',
    priceRub: 1480000,
    availability: 'on-request',
    availabilityText: 'Под заказ · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '380 В',
    image: shoker20ProImg,
    detailImage: shoker20ProImg,
    gallery: [shoker20ProImg],
    dimensions: '780 × 800 × 2050 мм',
    power: '6.6 кВт · 380 В',
    weight: '465 кг',
    capacity: '1 м³',
    levels: '20 · шаг 50 мм (кратность 25 мм)',
    tempRange: 'Низкотемпературный режим',
    cycleFreeze: '40 кг / 50 мин (+20 → −18 °C)',
    cycleCool: '40 кг / 35 мин (+90 → +3 °C)',
    warranty: '1 год (сенсорный экран)',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/shkaf_shokovoy_zamorozki_novyy_3518706160',
    description: 'Индустриальный 20-уровневый шкаф с сенсорным экраном управления и мощностью 6600 Вт. Охлаждает 40 кг за 35 минут (+90→+3 °C) и замораживает за 50 минут (+20→−18 °C). Регулируемые ножки 10–250 мм.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Ш × Д × В)', value: '780 × 800 × 2050 мм' },
        { label: 'Уровни / шаг', value: '20 (GN 1/1 / 60×40) · шаг 50 мм' },
        { label: 'Вес нетто', value: '465 кг' }
      ],
      performance: [
        { label: 'Охлаждение (+90 → +3 °C)', value: '40 кг за 35 мин' },
        { label: 'Заморозка (+20 → −18 °C)', value: '40 кг за 50 мин' },
        { label: 'Полный цикл (+90 → −18 °C)', value: '40 кг за 80 мин' }
      ],
      electrical: [
        { label: 'Мощность / питание', value: '6600 Вт · 380 В' },
        { label: 'Управление', value: 'Сенсорный экран' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Регулировка ножек', value: '10–250 мм' },
        { label: 'Гарантия', value: '1 год · под заказ' }
      ]
    },
    specs: [
      { label: 'Габариты (Ш × Д × В)', value: '780 × 800 × 2050 мм' },
      { label: 'Количество уровней', value: '20 (60×40 / GN 1/1), шаг 50 мм (кратно 25 мм)' },
      { label: 'Вес', value: '465 кг' },
      { label: 'Мощность / питание', value: '6600 Вт · 380 В' },
      { label: 'Охлаждение 40 кг (+90 → +3 °C)', value: '35 минут' },
      { label: 'Заморозка 40 кг (+20 → −18 °C)', value: '50 минут' },
      { label: 'Полный цикл 40 кг (+90 → −18 °C)', value: '80 минут' }
    ]
  },
  {
    id: 'blast-chamber-valex',
    sku: 'VLX-CHM-3M',
    slug: 'kamera-shokovoy-zamorozki-valex',
    name: 'Камера шоковой заморозки VALEX (3 м³)',
    shortName: 'Камера VALEX 3 м³',
    badge: '100 кг/цикл',
    category: 'blast-freezers',
    categoryLabel: 'Шоковая заморозка',
    familyGroup: 'shock-cabinets',
    priceRub: 1653000,
    availability: 'on-request',
    availabilityText: 'Под заказ · СПб',
    manufacturer: 'VALEX (Россия)',
    voltage: '380 В',
    image: kameraValexImg,
    detailImage: kameraValexImg,
    gallery: [kameraValexImg, kameraValexPanelImg],
    dimensions: '1600 × 1400 × 2300 мм',
    power: 'до 5.5 кВт · 380 В',
    weight: '525 кг',
    capacity: '3 м³ (под тележку 60×80)',
    levels: 'Под 1 тележку-шпильку 60 × 80 см',
    tempRange: 'до −35 °C',
    cycleFreeze: '100 кг / 120 мин (+20 → −18 °C)',
    cycleCool: '100 кг / 90 мин (+90 → +3 °C)',
    warranty: 'До 1 года',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/kamera_shokovoy_zamorozki_1951589596',
    description: 'Моноблочная камера шоковой заморозки под одну тележку 60×80 см с пандусом. Возможен вынос агрегата на улицу. Рассчитана на загрузку 100 кг продукта за цикл.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Г × В × Ш)', value: '1600 × 2260 × 1360 мм (карточка 1600×1400×2300)' },
        { label: 'Объём камеры', value: '3 м³' },
        { label: 'Масса', value: '525 кг' }
      ],
      performance: [
        { label: 'Охлаждение (+90 → +3 °C)', value: '100 кг за 90 мин' },
        { label: 'Заморозка (+20 → −18 °C)', value: '100 кг за 120 мин' }
      ],
      electrical: [
        { label: 'Потребление / сеть', value: 'до 5.5 кВт · 380 В, 50 Гц' },
        { label: 'Конфигурация', value: 'Моноблок / вынос агрегата на улицу' }
      ],
      service: [
        { label: 'Производитель', value: 'VALEX (Россия)' },
        { label: 'Загрузка', value: '1 тележка 60 × 80 см' },
        { label: 'Гарантия', value: 'До 1 года · под заказ' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'VALEX (Россия)' },
      { label: 'Формат загрузки', value: '1 тележка 60 × 80 см' },
      { label: 'Объём камеры', value: '3 м³' },
      { label: 'Габариты', value: '1600 × 2260 × 1360 мм' },
      { label: 'Масса', value: '525 кг' },
      { label: 'Охлаждение 100 кг (+90 → +3 °C)', value: '90 минут' },
      { label: 'Замораживание 100 кг (+20 → −18 °C)', value: '120 минут' },
      { label: 'Питание / мощность', value: 'не более 5.5 кВт · 380 В, 50 Гц' }
    ]
  },
  {
    id: 'blast-freezer-rent',
    sku: 'TRT-RENT-15',
    slug: 'arenda-shkafa-shokovoy-zamorozki',
    name: 'Аренда шкафа шоковой заморозки (15 ур.)',
    shortName: 'Аренда 15 ур. (50 000 ₽/мес)',
    badge: 'Аренда · В наличии',
    category: 'blast-freezers',
    categoryLabel: 'Аренда оборудования',
    familyGroup: 'shock-cabinets',
    priceRub: 50000,
    priceUnit: '/мес',
    availability: 'in-stock',
    availabilityText: 'В наличии · мин. 3 мес',
    manufacturer: 'Tatra (Россия)',
    voltage: '380 В',
    image: shokerArendaImg,
    detailImage: shokerArendaImg,
    gallery: [shokerArendaImg],
    dimensions: '900 × 800 × 1700 мм',
    power: 'Уточняется при подборе',
    capacity: '200 л (15 уровней)',
    levels: '15 уровней · залог 420 000 ₽',
    tempRange: 'Низкотемпературный режим',
    warranty: 'Шеф-монтаж и доставка по договору',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/arenda_shkafa_shokovoy_zamorozki_7710760666',
    description: 'Аренда шкафа шоковой заморозки на 15 уровней (50 000 ₽/мес, минимальный срок от 3 месяцев, возвратный залог 420 000 ₽). Запуск производства и тест технологий без крупных вложений.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Д × Ш × В)', value: '900 × 800 × 1700 мм' },
        { label: 'Объём / уровни', value: '200 л · 15 уровней' }
      ],
      performance: [
        { label: 'Режим работы', value: 'Низкотемпературная шоковая заморозка' },
        { label: 'Состояние', value: 'Новое, в заводской упаковке' }
      ],
      electrical: [
        { label: 'Стоимость аренды', value: '50 000 ₽/мес' },
        { label: 'Минимальный срок', value: 'от 3 месяцев' }
      ],
      service: [
        { label: 'Производитель', value: 'Tatra' },
        { label: 'Возвратный залог', value: '420 000 ₽ (100% возврат)' },
        { label: 'Шеф-монтаж / доставка', value: 'Согласуются дополнительно' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Tatra' },
      { label: 'Габариты (Д × Ш × В)', value: '900 × 800 × 1700 мм' },
      { label: 'Объём', value: '200 л (15 уровней)' },
      { label: 'Стоимость аренды', value: '50 000 ₽/мес (от 3 месяцев)' },
      { label: 'Залог', value: '420 000 ₽ (возвращается полностью)' }
    ]
  },

  // =========================================================================
  // 2. САЛАТ-БАРЫ И ОХЛАЖДАЕМЫЕ ВАННЫ (10 позиций)
  // =========================================================================
  {
    id: 'vanna-m313',
    sku: 'KB-M313',
    slug: 'vanna-ohlazhdaemaya-vstraivaemaya-m313',
    name: 'Ванна охлаждаемая встраиваемая М313',
    shortName: 'М313 · 610×410 (42 000 ₽)',
    badge: 'Последний товар',
    category: 'salad-bars',
    categoryLabel: 'Охлаждаемые ванны',
    familyGroup: 'built-in-baths',
    priceRub: 42000,
    availability: 'in-stock',
    availabilityText: 'В наличии · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '220 В',
    image: vannaM313Img,
    detailImage: vannaM313Img,
    gallery: [vannaM313Img],
    dimensions: '610 × 410 × 370 мм',
    power: '0.1 кВт · 220 В',
    levels: 'Для льда, ягод, топпингов и барной станции',
    tempRange: 'Низко-/среднетемп. с цифровым дисплеем',
    warranty: 'До 1 года',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/vanna_ohlazhdaemaya_vstraivaemaya_m313_7934262250',
    description: 'Компактный встраиваемый барный охладитель М313 для льда и ингредиентов в кофейни, бары и кухонные острова. Цифровой дисплей температуры, простая мойка и экономия места на стойке.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Д × Ш × В)', value: '610 × 410 × 370 мм' },
        { label: 'Монтаж', value: 'Встраивается в барную стойку / остров' }
      ],
      performance: [
        { label: 'Назначение', value: 'Для льда, фруктов, коктейлей и топпингов' },
        { label: 'Индикация', value: 'Цифровой дисплей температуры' }
      ],
      electrical: [
        { label: 'Мощность', value: '0.1 кВт' },
        { label: 'Питание', value: '220 В' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Наличие', value: 'Последний товар в СПб' },
        { label: 'Гарантия', value: 'До 1 года' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '610 × 410 × 370 мм' },
      { label: 'Мощность', value: '0.1 кВт' },
      { label: 'Состояние', value: 'Новое, в заводской упаковке' },
      { label: 'Гарантия', value: 'До 1 года' }
    ]
  },
  {
    id: 'vanna-m413',
    sku: 'KB-M413',
    slug: 'vanna-ohlazhdaemaya-m413',
    name: 'Ванна охлаждаемая М413',
    shortName: 'М413 · 800×410 (47 000 ₽)',
    badge: 'В наличии · 2 шт.',
    category: 'salad-bars',
    categoryLabel: 'Охлаждаемые ванны',
    familyGroup: 'built-in-baths',
    priceRub: 47000,
    availability: 'in-stock',
    availabilityText: 'В наличии (2 шт.) · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '220 В',
    image: vannaM413Img,
    detailImage: vannaM413Img,
    gallery: [vannaM413Img],
    dimensions: '800 × 410 × 360 мм',
    power: '0.2 кВт · 220 В',
    levels: 'Под различные гастроёмкости (отдельно)',
    tempRange: 'Среднетемпературный режим',
    warranty: '1 год · бесплатная доставка по СПб/РФ',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/vanna_ohlazhdaemaya_m413_1887605917',
    description: 'Встраиваемая в столешницу охлаждаемая ванна М413 (80×41 см) производства «Кобальт». Удобна для салатов, начинок и соусов, гастроёмкости комбинируются под задачу (приобретаются отдельно). Бесплатная доставка по России по условиям объявления.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Д × Ш × В)', value: '800 × 410 × 360 мм' },
        { label: 'Монтаж', value: 'Легко встраивается в столешницу' }
      ],
      performance: [
        { label: 'Температурный режим', value: 'Среднетемпературный' },
        { label: 'Гастроёмкости', value: 'Комбинируются (в цену не входят)' }
      ],
      electrical: [
        { label: 'Питание / мощность', value: '220 В · 0.2 кВт' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Доставка', value: 'Бесплатная доставка по СПб и РФ' },
        { label: 'Гарантия', value: '1 год · в наличии 2 шт.' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '800 × 410 × 360 мм' },
      { label: 'Мощность / питание', value: '0.2 кВт · 220 В' },
      { label: 'Доставка', value: 'Бесплатно по СПб и РФ' },
      { label: 'Гарантия', value: '1 год' }
    ]
  },
  {
    id: 'salat-bar-m513',
    sku: 'KB-M513',
    slug: 'salat-bar-ohlazhdaemyy-vstraivaemyy-m513',
    name: 'Салат-бар встраиваемый М513',
    shortName: 'М513 · 970×410 (52 000 ₽)',
    badge: 'Бесплатная доставка',
    category: 'salad-bars',
    categoryLabel: 'Салат-бары',
    familyGroup: 'built-in-baths',
    priceRub: 52000,
    availability: 'in-stock',
    availabilityText: 'В наличии · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '220 В',
    image: salatBarM513Img,
    detailImage: salatBarM513Img,
    gallery: [salatBarM513Img],
    dimensions: '970 × 410 × 380 мм',
    power: '0.2 кВт · 220 В',
    levels: 'Перегородки под GN 1/3, 1/6, 1/9 в комплекте',
    tempRange: 'Стабильные +2…+6 °C',
    warranty: '12 месяцев · бесплатная доставка по РФ',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/salat_bar_ohlazhdaemyy_vstraivaemyy_m513_7902242354',
    description: 'Встраиваемый заподлицо в столешницу салат-бар М513 (970×410 мм). Стабильные +2…+6 °C при постоянном открывании, гибкая система перегородок под GN 1/3, 1/6, 1/9 в комплекте. Бесплатная доставка по РФ.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Д × Ш × В)', value: '970 × 410 × 380 мм' },
        { label: 'Монтаж', value: 'Врезной, заподлицо в столешницу' }
      ],
      performance: [
        { label: 'Температура в GN', value: '+2…+6 °C' },
        { label: 'Перегородки под GN', value: 'Набор в комплекте (GN 1/3, 1/6, 1/9)' }
      ],
      electrical: [
        { label: 'Питание / мощность', value: '220 В · 0.2 кВт' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Доставка', value: 'Бесплатная доставка по России' },
        { label: 'Гарантия', value: '12 месяцев · в наличии в СПб' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '970 × 410 × 380 мм' },
      { label: 'Температура', value: 'от +2 до +6 °C' },
      { label: 'Мощность / питание', value: '0.2 кВт · 220 В' },
      { label: 'Комплектация', value: 'Полный набор перегородок под GN (ёмкости отдельно)' }
    ]
  },
  {
    id: 'salat-bar-m613',
    sku: 'KB-M613',
    slug: 'salat-bar-ohlazhdaemyy-vstraivaemyy-m613',
    name: 'Салат-бар встраиваемый М613',
    shortName: 'М613 · 1150×410 (57 000 ₽)',
    badge: 'Бесплатная доставка',
    category: 'salad-bars',
    categoryLabel: 'Салат-бары',
    familyGroup: 'built-in-baths',
    priceRub: 57000,
    availability: 'in-stock',
    availabilityText: 'В наличии · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '220 В',
    image: salatBarM613Img,
    detailImage: salatBarM613Img,
    gallery: [salatBarM613Img],
    dimensions: '1150 × 410 × 400 мм',
    power: '0.2 кВт · 220 В',
    levels: 'Под гастроёмкости кратные GN 1/1',
    tempRange: '0…+5 °C (контроль влажности)',
    warranty: '1 год · бесплатная доставка по РФ',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/salat_bar_ohlazhdaemyy_vstraivaemyy_m613_7870053218',
    description: 'Встраиваемый охлаждаемый салат-бар М613 с электронным дисплеем (1159×410 мм). Равномерное охлаждение 0…+5 °C с контролем влажности предотвращает заветривание овощей и соусов.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Д × Ш × В)', value: '1150 × 410 × 400 мм (1159 × 410 мм)' },
        { label: 'Исполнение', value: 'Встраиваемый или на ножках/колёсах' }
      ],
      performance: [
        { label: 'Температура', value: '0…+5 °C · контроль влажности' },
        { label: 'Управление', value: 'Электронный дисплей' }
      ],
      electrical: [
        { label: 'Питание / мощность', value: '220 В · 0.2 кВт' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Доставка', value: 'Бесплатная доставка по России' },
        { label: 'Гарантия', value: '1 год · последний товар' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '1150 × 410 × 400 мм' },
      { label: 'Температурный режим', value: 'от 0 до +5 °C' },
      { label: 'Питание / мощность', value: '220 В · 0.2 кВт' },
      { label: 'Доставка', value: 'Бесплатно по РФ' }
    ]
  },
  {
    id: 'salat-bar-m2',
    sku: 'KB-M2',
    slug: 'salat-bar-ohlazhdaemyy-m2',
    name: 'Салат-бар охлаждаемый М2',
    shortName: 'М2 · 735×600 (50 000 ₽)',
    badge: 'В наличии',
    category: 'salad-bars',
    categoryLabel: 'Салат-бары',
    familyGroup: 'wide-salad-bars',
    priceRub: 50000,
    availability: 'in-stock',
    availabilityText: 'В наличии · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '220 В',
    image: salatBarM2Img,
    detailImage: salatBarM2Img,
    gallery: [salatBarM2Img],
    dimensions: '735 × 600 × 360 мм',
    power: '0.2 кВт · 220 В',
    levels: 'Глубина ванны 100 мм · под GN 1/1',
    tempRange: '0…+5 °C (электронный дисплей)',
    warranty: '1 год',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/salat-bar_ohlazhdaemyy_m2_1544278789',
    description: 'Компактный широкий салат-бар М2 (735×600 мм, глубина ванны 100 мм) для встраивания в столешницу или линию раздачи. Электронный дисплей, питание 220 В, подходит под любые гастроёмкости кратные GN 1/1.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Д × Ш × В)', value: '735 × 600 × 360 мм' },
        { label: 'Глубина ванны', value: '100 мм' }
      ],
      performance: [
        { label: 'Температурный режим', value: '0…+5 °C' },
        { label: 'Управление', value: 'Электронный дисплей' }
      ],
      electrical: [
        { label: 'Питание / мощность', value: '220 В · 0.2 кВт' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Статус', value: 'В наличии · СПб' },
        { label: 'Гарантия', value: '1 год' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '735 × 600 × 360 мм' },
      { label: 'Глубина ванны', value: '100 мм' },
      { label: 'Температура', value: '0…+5 °C' },
      { label: 'Питание / мощность', value: '220 В · 0.2 кВт' }
    ]
  },
  {
    id: 'salat-bar-m25',
    sku: 'KB-M2.5',
    slug: 'salat-bar-ohlazhdaemyy-vstraivaemyy-m25',
    name: 'Салат-бар встраиваемый М2,5',
    shortName: 'М2,5 · 880×600 (54 000 ₽)',
    badge: 'Последний товар',
    category: 'salad-bars',
    categoryLabel: 'Салат-бары',
    familyGroup: 'wide-salad-bars',
    priceRub: 54000,
    availability: 'in-stock',
    availabilityText: 'В наличии · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '220 В',
    image: salatBarM25Img,
    detailImage: salatBarM25Img,
    gallery: [salatBarM25Img],
    dimensions: '880 × 600 × 360 мм',
    power: '0.3 кВт · 220 В',
    levels: 'Набор перекладин под GN в комплекте',
    tempRange: 'Среднетемпературный режим',
    warranty: '1 год',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/salat-bar_ohlazhdaemyy_vstraivaemyy_m25_2591806361',
    description: 'Встраиваемый в столешницу или линию раздачи салат-бар М2,5 размером 880×600 мм. В комплекте идёт набор перекладин для комбинирования различных гастроёмкостей.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Д × Ш × В)', value: '880 × 600 × 360 мм' },
        { label: 'Монтаж', value: 'В столешницу или линию раздачи' }
      ],
      performance: [
        { label: 'Режим', value: 'Среднетемпературный' },
        { label: 'Комплектация', value: 'Набор перекладин в комплекте' }
      ],
      electrical: [
        { label: 'Мощность / сеть', value: '0.3 кВт · 220 В' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Наличие', value: 'Последний товар в СПб' },
        { label: 'Гарантия', value: '1 год' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '880 × 600 × 360 мм' },
      { label: 'Мощность / питание', value: '0.3 кВт · 220 В' },
      { label: 'Комплектация', value: 'Набор перекладин в комплекте' }
    ]
  },
  {
    id: 'vitrina-m3',
    sku: 'KB-M3',
    slug: 'vitrina-holodilnaya-vstraivaemaya-m3',
    name: 'Холодильный салат-бар встраиваемый М3',
    shortName: 'М3 · 1040×595 (60 000 ₽)',
    badge: 'Бесплатная доставка',
    category: 'salad-bars',
    categoryLabel: 'Салат-бары',
    familyGroup: 'wide-salad-bars',
    priceRub: 60000,
    availability: 'in-stock',
    availabilityText: 'В наличии (1 шт.) · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '220 В',
    image: vitrinaM3Img,
    detailImage: vitrinaM3Img,
    gallery: [vitrinaM3Img],
    dimensions: '1040 × 595 × 360 мм',
    power: '0.3 кВт · 220 В',
    levels: 'Набор перекладин в комплекте',
    tempRange: 'Среднетемпературный режим',
    warranty: '1 год · бесплатная доставка по РФ',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/vitrina_holodilnaya_vstraivaemaya_dlya_shaurmy_m3_2526872854',
    description: 'Встраиваемый холодильный салат-бар М3 из пищевой стали (1040×595 мм) для линии раздачи, кафе или столовой. Набор перекладин под разные гастроёмкости в комплекте. Бесплатная доставка по России.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Д × Ш × В)', value: '1040 × 595 × 360 мм' },
        { label: 'Материал', value: 'Пищевая нержавеющая сталь' }
      ],
      performance: [
        { label: 'Режим', value: 'Среднетемпературный' },
        { label: 'Комплектация', value: 'Перекладины под GN в комплекте' }
      ],
      electrical: [
        { label: 'Мощность / сеть', value: '0.3 кВт · 220 В' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Доставка', value: 'Бесплатная по России' },
        { label: 'Гарантия', value: '1 год · в наличии 1 шт.' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '1040 × 595 × 360 мм' },
      { label: 'Мощность / питание', value: '0.3 кВт · 220 В' },
      { label: 'Доставка', value: 'Бесплатная доставка по России' }
    ]
  },
  {
    id: 'salad-bar-m35',
    sku: 'KB-M3.5',
    slug: 'salat-bar-holodilnyj-m35',
    name: 'Салат-бар холодильный М3,5',
    shortName: 'М3,5 · 1210×600 (67 000 ₽)',
    badge: 'Последний товар',
    category: 'salad-bars',
    categoryLabel: 'Салат-бары',
    familyGroup: 'wide-salad-bars',
    priceRub: 67000,
    availability: 'in-stock',
    availabilityText: 'В наличии · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '220 В',
    image: saladBarM35Img,
    detailImage: saladBarM35Img,
    gallery: [saladBarM35Img],
    dimensions: '1210 × 600 × 360 мм',
    power: '0.3 кВт · 220 В',
    levels: 'Набор перекладин под GN в комплекте',
    tempRange: 'Среднетемпературный режим',
    warranty: '1 год',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/salat_bar_holodilnyy_m35_2591317540',
    description: 'Охлаждаемый салат-бар М3,5 для линии раздачи, кафе и столовой. Врезной размер 1205×595 мм, набор перекладин под разные гастроёмкости в комплекте (сами ёмкости отдельно).',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Д × Ш × В)', value: '1210 × 600 × 360 мм (врезка 1205×595)' },
        { label: 'Монтаж', value: 'Встраивается в столешницу' }
      ],
      performance: [
        { label: 'Режим', value: 'Среднетемпературный' },
        { label: 'Комплектация', value: 'Набор перекладин в комплекте' }
      ],
      electrical: [
        { label: 'Мощность / сеть', value: '0.3 кВт · 220 В' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Наличие', value: 'Последний товар в СПб' },
        { label: 'Гарантия', value: '1 год' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '1210 × 600 × 360 мм (1205 × 595 мм)' },
      { label: 'Мощность / питание', value: '0.3 кВт · 220 В' },
      { label: 'Комплектация', value: 'Набор перекладин в комплекте (GN отдельно)' }
    ]
  },
  {
    id: 'salat-bar-m4',
    sku: 'KB-M4',
    slug: 'salat-bar-s-ohlazhdeniem-m4',
    name: 'Салат-бар с охлаждением М4',
    shortName: 'М4 · 1380×600 (70 000 ₽)',
    badge: 'В наличии · 4 шт.',
    category: 'salad-bars',
    categoryLabel: 'Салат-бары',
    familyGroup: 'wide-salad-bars',
    priceRub: 70000,
    availability: 'in-stock',
    availabilityText: 'В наличии (4 шт.) · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '220 В',
    image: salatBarM4Img,
    detailImage: salatBarM4Img,
    gallery: [salatBarM4Img],
    dimensions: '1380 × 600 × 360 мм',
    power: '0.3 кВт · 220 В',
    levels: 'Регулируемые перекладины под GN в комплекте',
    tempRange: 'Среднетемпературный режим',
    warranty: '1 год',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/salat-bar_s_ohlazhdeniem_m4_2590887767',
    description: 'Вместительный салат-бар М4 (врезка 1370×595 мм) для расширенной выкладки салатов, закусок, овощей и соусов. В наличии 4 единицы на складе в Санкт-Петербурге, регулируемые перекладины в комплекте.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Д × Ш × В)', value: '1380 × 600 × 360 мм (1370 × 595 мм)' },
        { label: 'Монтаж', value: 'Встраивается в столешницу' }
      ],
      performance: [
        { label: 'Режим', value: 'Среднетемпературный' },
        { label: 'Комплектация', value: 'Набор регулируемых перекладин' }
      ],
      electrical: [
        { label: 'Мощность / сеть', value: '0.3 кВт · 220 В' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Наличие', value: 'В наличии 4 шт. · СПб' },
        { label: 'Гарантия', value: '1 год' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '1380 × 600 × 360 мм' },
      { label: 'Мощность / питание', value: '0.3 кВт · 220 В' },
      { label: 'Наличие', value: '4 штуки на складе в СПб' }
    ]
  },
  {
    id: 'salat-bar-m45',
    sku: 'KB-M4.5',
    slug: 'salat-bar-holodilnyy-m45',
    name: 'Салат-бар холодильный М4,5',
    shortName: 'М4,5 · 1550×610 (78 000 ₽)',
    badge: 'Максимальный размер',
    category: 'salad-bars',
    categoryLabel: 'Салат-бары',
    familyGroup: 'wide-salad-bars',
    priceRub: 78000,
    availability: 'in-stock',
    availabilityText: 'В наличии · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '220 В',
    image: salatBarM45Img,
    detailImage: salatBarM45Img,
    gallery: [salatBarM45Img],
    dimensions: '1550 × 610 × 360 мм',
    power: '0.3 кВт · 220 В',
    levels: 'Набор перекладин в комплекте',
    tempRange: 'Среднетемпературный режим',
    warranty: '1 год',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/salat-bar_holodilnyy_dlya_shavermy_m45_2590833139',
    description: 'Самый длинный салат-бар в линейке — М4,5 (1550×610 мм). Позволяет организовать полную линию раздачи или заготовки на одном агрегате. Набор перекладин в комплекте.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Д × Ш × В)', value: '1550 × 610 × 360 мм' },
        { label: 'Монтаж', value: 'В столешницу или линию раздачи' }
      ],
      performance: [
        { label: 'Режим', value: 'Среднетемпературный' },
        { label: 'Комплектация', value: 'Набор перекладин в комплекте' }
      ],
      electrical: [
        { label: 'Мощность / сеть', value: '0.3 кВт · 220 В' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Наличие', value: 'Последний товар в СПб' },
        { label: 'Гарантия', value: '1 год' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '1550 × 610 × 360 мм' },
      { label: 'Мощность / питание', value: '0.3 кВт · 220 В' },
      { label: 'Комплектация', value: 'Перекладины в комплекте (GN отдельно)' }
    ]
  },

  // =========================================================================
  // 3. ВИТРИНЫ И ПОВЕРХНОСТИ (6 позиций)
  // =========================================================================
  {
    id: 'vitrina-gotovaya',
    sku: 'KB-VGP-78',
    slug: 'vitrina-ohlazhdaemaya-dlya-gotovoy-produktsii',
    name: 'Витрина для готовой продукции (8×1/6 GN)',
    shortName: '780×400 мм (47 000 ₽)',
    badge: 'Последний товар',
    category: 'display-cases',
    categoryLabel: 'Витрины',
    familyGroup: 'display-group',
    priceRub: 47000,
    availability: 'in-stock',
    availabilityText: 'В наличии · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '220 В',
    image: vitrinaGotovayaImg,
    detailImage: vitrinaGotovayaImg,
    gallery: [vitrinaGotovayaImg],
    dimensions: '780 × 400 × 360 мм',
    power: '0.2 кВт · 220 В',
    levels: 'Под 8 шт. 1/6 GN (78×40 см)',
    tempRange: 'Среднетемпературный режим',
    warranty: '1 год',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/vitrina_ohlazhdaemaya_dlya_gotovoy_produktsii_1887489940',
    description: 'Компактная охлаждаемая витрина для готовой продукции размером 78×40 см под 8 гастроёмкостей 1/6 GN (гастроёмкости отдельно). Питание 220 В, гарантия 1 год.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Д × Ш × В)', value: '780 × 400 × 360 мм' },
        { label: 'Вместимость', value: '8 гастроёмкостей 1/6 GN' }
      ],
      performance: [
        { label: 'Температурный режим', value: 'Среднетемпературный' }
      ],
      electrical: [
        { label: 'Питание / мощность', value: '220 В · 0.2 кВт' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Наличие', value: 'Последний товар в СПб' },
        { label: 'Гарантия', value: '1 год' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '780 × 400 × 360 мм' },
      { label: 'Вместимость', value: 'под 8 шт. 1/6 GN (отдельно)' },
      { label: 'Питание / мощность', value: '220 В · 0.2 кВт' }
    ]
  },
  {
    id: 'vitrina-salaty',
    sku: 'KB-NVS-85',
    slug: 'nastolnaya-vitrina-dlya-salatov',
    name: 'Настольная витрина для салатов',
    shortName: 'Настольная 850 мм (56 200 ₽)',
    badge: 'Под заказ · 5 дней',
    category: 'display-cases',
    categoryLabel: 'Витрины',
    familyGroup: 'display-group',
    priceRub: 56200,
    availability: 'on-request',
    availabilityText: 'Под заказ · 5 дней',
    manufacturer: 'Кобальт (Россия)',
    voltage: '220 В',
    image: vitrinaSalatyImg,
    detailImage: vitrinaSalatyImg,
    gallery: [vitrinaSalatyImg],
    dimensions: '850 × 310 × 210 мм',
    power: '120 Вт (0.2 кВт) · 220 В',
    levels: 'Настольное исполнение',
    tempRange: 'от 0 до +7 °C',
    warranty: 'До 1 года · изготовление 5 дней',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/nastolnaya_vitrina_dlya_salatov_1886945802',
    description: 'Компактная настольная холодильная витрина «Кобальт» для салатов и закусок (850×310×210 мм). Экономичное энергопотребление 120 Вт от обычной розетки 220 В, срок изготовления 5 дней.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Д × Ш × В)', value: '850 × 310 × 210 мм' },
        { label: 'Установка', value: 'Настольная' }
      ],
      performance: [
        { label: 'Температурный режим', value: 'от 0 до +7 °C' }
      ],
      electrical: [
        { label: 'Питание / мощность', value: '220 В · 120 Вт (0.2 кВт)' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Срок изготовления', value: '5 дней' },
        { label: 'Гарантия', value: 'До 1 года' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '850 × 310 × 210 мм' },
      { label: 'Температура', value: 'от 0 до +7 °C' },
      { label: 'Питание / мощность', value: '220 В · 120 Вт' },
      { label: 'Срок изготовления', value: '5 дней' }
    ]
  },
  {
    id: 'saladetta-nastolnaya',
    sku: 'KB-SLD-88',
    slug: 'saladetta-nastolnaya',
    name: 'Саладетта настольная (8×1/6 GN)',
    shortName: 'Саладетта 880 мм (67 700 ₽)',
    badge: 'Прозрачная крышка',
    category: 'display-cases',
    categoryLabel: 'Витрины',
    familyGroup: 'display-group',
    priceRub: 67700,
    availability: 'on-request',
    availabilityText: 'Под заказ · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '220 В',
    image: saladettaImg,
    detailImage: saladettaImg,
    gallery: [saladettaImg],
    dimensions: '880 × 400 × 220 мм',
    power: '120 Вт (0.2 кВт) · 220 В',
    levels: '8 гастроёмкостей GN 1/6',
    tempRange: 'Среднетемпературный режим',
    warranty: 'До 1 года',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/saladetta_nastolnaya_2111325439',
    description: 'Настольная саладетта с прозрачной откидной крышкой для кафе и закусочных. Позволяет разместить 8 гастроёмкостей GN 1/6, наглядно демонстрирует продукцию и защищает её от обветривания.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Д × Ш × В)', value: '880 × 400 × 220 мм' },
        { label: 'Крышка', value: 'Прозрачная защитная' }
      ],
      performance: [
        { label: 'Вместимость', value: '8 гастроёмкостей GN 1/6' },
        { label: 'Режим', value: 'Среднетемпературный' }
      ],
      electrical: [
        { label: 'Питание / мощность', value: '220 В · 0.12 кВт (0.2 кВт макс.)' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Доступность', value: 'Под заказ' },
        { label: 'Гарантия', value: 'До 1 года' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '880 × 400 × 220 мм' },
      { label: 'Вместимость', value: '8 гастроёмкостей GN 1/6' },
      { label: 'Питание / мощность', value: '220 В · 0.12 кВт' }
    ]
  },
  {
    id: 'poverhnost-800x600',
    sku: 'AP-POV-8060',
    slug: 'ohlazhdaemaya-poverhnost-800-600',
    name: 'Охлаждаемая поверхность 800×600',
    shortName: 'Поверхность −15…+15 °C (68 000 ₽)',
    badge: 'от −15 до +15 °C',
    category: 'display-cases',
    categoryLabel: 'Охлаждаемые поверхности',
    familyGroup: 'display-group',
    priceRub: 68000,
    availability: 'on-request',
    availabilityText: 'Под заказ · СПб',
    manufacturer: 'Алекспром (Россия)',
    voltage: '220 В',
    image: poverhnostImg,
    detailImage: poverhnostImg,
    gallery: [poverhnostImg],
    dimensions: '800 × 600 мм (встраиваемая)',
    power: '0.3 кВт · 220 В',
    levels: 'Пищевая нержавеющая сталь',
    tempRange: 'от −15 до +15 °C',
    warranty: '1 год',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/ohlazhdaemaya_poverhnost_800600_2591090925',
    description: 'Встраиваемая охлаждаемая поверхность из пищевой стали для выкладки кондитерских изделий, десертов, суши и холодных блюд. Широкий диапазон регулировки от −15 до +15 °C, питание 220 В 300 Вт.',
    specGroups: {
      dimensions: [
        { label: 'Размер поверхности', value: '800 × 600 мм' },
        { label: 'Установка', value: 'Встраиваемая в столешницу' }
      ],
      performance: [
        { label: 'Температурный диапазон', value: 'от −15 до +15 °C' },
        { label: 'Материал', value: 'Пищевая нержавеющая сталь' }
      ],
      electrical: [
        { label: 'Питание / мощность', value: '220 В · 300 Вт (0.3 кВт)' }
      ],
      service: [
        { label: 'Производство', value: 'Россия' },
        { label: 'Доступность', value: 'Под заказ' },
        { label: 'Гарантия', value: '1 год' }
      ]
    },
    specs: [
      { label: 'Размер поверхности', value: '800 × 600 мм (встраиваемая)' },
      { label: 'Температурный режим', value: 'от −15 до +15 °C' },
      { label: 'Питание / мощность', value: '220 В · 300 Вт' },
      { label: 'Гарантия', value: '1 год' }
    ]
  },
  {
    id: 'display-case',
    sku: 'KB-HOT-90',
    slug: 'holodilnaya-vitrina-nastolnaya',
    name: 'Холодильная витрина настольная (для отелей)',
    shortName: 'Витрина для отелей (87 500 ₽)',
    badge: 'Антивандальная шторка',
    category: 'display-cases',
    categoryLabel: 'Витрины',
    familyGroup: 'display-group',
    priceRub: 87500,
    availability: 'on-request',
    availabilityText: 'Под заказ · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '220 В',
    image: vitrinaOtelImg,
    detailImage: vitrinaOtelImg,
    gallery: [vitrinaOtelImg, displayCaseImg, vitrinaShkafImg],
    dimensions: '900 × 600 × 550 мм',
    power: '0.2 кВт · 220 В',
    levels: 'Под гастроёмкости и тарелки',
    tempRange: 'Среднетемпературный режим',
    warranty: 'До 1 года',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/holodilnaya_vitrina_nastolnaya_4446952794',
    description: 'Специальная настольная витрина для шведских столов отелей и кафе. Все кнопки управления убраны, контроллер скрыт за стеклом от случайных нажатий гостей. Шторка фиксируется в верхнем положении собственным весом.',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Д × Ш × В)', value: '900 × 600 × 550 мм' },
        { label: 'Остекление', value: 'Возможно изменение формы стекла' }
      ],
      performance: [
        { label: 'Выкладка', value: 'Гастроёмкости или сервировочные тарелки' },
        { label: 'Защита от гостей', value: 'Скрытый контроллер за стеклом' }
      ],
      electrical: [
        { label: 'Питание / мощность', value: '220 В · 0.2 кВт' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Доступность', value: 'Под заказ' },
        { label: 'Гарантия', value: 'До 1 года' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '900 × 600 × 550 мм' },
      { label: 'Мощность / питание', value: '0.2 кВт · 220 В' },
      { label: 'Особенности', value: 'Скрытый контроллер за стеклом, фиксация шторки' }
    ]
  },
  {
    id: 'vitrina-ingredienty',
    sku: 'KB-ING-137',
    slug: 'vitrina-dlya-ingredientov-vstraivaemaya',
    name: 'Витрина для ингредиентов встраиваемая',
    shortName: 'Для соусов 1370 мм (92 000 ₽)',
    badge: 'Под 1/6 GN h 200',
    category: 'display-cases',
    categoryLabel: 'Витрины',
    familyGroup: 'display-group',
    priceRub: 92000,
    availability: 'on-request',
    availabilityText: 'Под заказ · СПб',
    manufacturer: 'Кобальт (Россия)',
    voltage: '220 В',
    image: vitrinaIngredientyImg,
    detailImage: vitrinaIngredientyImg,
    gallery: [vitrinaIngredientyImg],
    dimensions: '1370 × 220 × 460 мм',
    power: '0.2 кВт · 220 В',
    levels: 'Под гастроёмкости 1/6 GN (h 200 мм)',
    tempRange: 'от 0 до +10 °C',
    warranty: 'До 1 года',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/vitrina_dlya_ingredientov_holodilnaya_vstraivaemaya_1919517243',
    description: 'Встраиваемый в столешницу узкий холодильник для соусов и топпингов (ширина всего 220 мм, длина 1370 мм). Поддерживает 0…+10 °C, рассчитан под глубокие гастроёмкости 1/6 GN (200 мм).',
    specGroups: {
      dimensions: [
        { label: 'Габариты (Д × Ш × В)', value: '1370 × 220 × 460 мм' },
        { label: 'Монтаж', value: 'Встраивается в столешницу' }
      ],
      performance: [
        { label: 'Температура', value: 'от 0 до +10 °C' },
        { label: 'Совместимые GN', value: '1/6 GN глубиной 200 мм' }
      ],
      electrical: [
        { label: 'Питание / мощность', value: '220 В · 0.2 кВт' }
      ],
      service: [
        { label: 'Производитель', value: 'Кобальт (Россия)' },
        { label: 'Доступность', value: 'Под заказ' },
        { label: 'Гарантия', value: 'До 1 года' }
      ]
    },
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '1370 × 220 × 460 мм' },
      { label: 'Температурный режим', value: 'от 0 до +10 °C' },
      { label: 'Совместимые гастроёмкости', value: '1/6 GN глубиной 200 мм' },
      { label: 'Питание / мощность', value: '220 В · 0.2 кВт' }
    ]
  }
];

export const faqItems = [
  {
    question: 'Сколько времени занимает доставка?',
    answer: 'Оборудование в наличии на складе в Санкт-Петербурге (ул. Бехтерева, 2) можно забрать самовывозом в день обращения. По ряду моделей (ванны М413, М513, М613, витрина М3) действует бесплатная доставка по России, остальные позиции доставляются ТК с расчётом до подтверждения заказа.'
  },
  {
    question: 'Есть гарантия на оборудование?',
    answer: 'Да, на новое оборудование в заводской упаковке (Кобальт, VALEX и др.) действует официальная гарантия до 1 года. Комплектующие хранятся на складе в РФ, а реквизиты ООО «АЛЕКСПРОМ» и статус производителя подтверждены на Авито с 2017 года.'
  },
  {
    question: 'Можно ли приехать и протестировать шкафы перед покупкой?',
    answer: 'Да, оборудование в наличии можно осмотреть, включить и протестировать на ваших продуктах на складе в Санкт-Петербурге по адресу ул. Бехтерева, 2 (рядом с м. Елизаровская). Работаем без праздников и выходных с 10:00 до 20:00.'
  },
  {
    question: 'Можно ли оформить с вычетом НДС или взять в аренду?',
    answer: 'Да, на линейку шкафов шоковой заморозки (10 ур. PRO, 12 ур., 20 ур.) предоставляется вычет НДС. Также доступна аренда 15-уровневого шкафа от 50 000 ₽/мес (от 3 месяцев, залог 420 000 ₽) для старта без крупных вложений.'
  },
  {
    question: 'Входят ли гастроёмкости в стоимость салат-баров и ванн?',
    answer: 'Гастроёмкости на фото показаны для примера и приобретаются отдельно. В комплект большинства салат-баров (М2,5, М3, М3,5, М4, М4,5, М513) уже входит полный набор регулируемых перекладин под форматы GN 1/1, 1/3, 1/6 и 1/9.'
  }
];
