import blastFreezer12Img from '../assets/images/blast-freezer-12.png';
import blastFreezer10Img from '../assets/images/blast-freezer-10.png';
import blastFreezerTransparentImg from '../assets/images/blast-freezer-transparent.png';
import saladBarM35Img from '../assets/images/salad-bar-m35.png';
import displayCaseImg from '../assets/images/display-case.png';
import vitrinaShkafImg from '../assets/images/vitrina-shkaf.png';
import vannaM413Img from '../assets/images/avito/vanna-m413.webp';
import vitrinaSalatyImg from '../assets/images/avito/vitrina-salaty.webp';
import vitrinaIngredientyImg from '../assets/images/avito/vitrina-ingredienty.webp';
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
  { id: 'all', label: 'Все', count: 8 },
  { id: 'blast-freezers', label: 'Шоковая заморозка', count: 3 },
  { id: 'salad-bars', label: 'Салат-бары и ванны', count: 2 },
  { id: 'display-cases', label: 'Витрины', count: 3 }
];

export const products = [
  {
    id: 'blast-freezer-12',
    slug: 'shkaf-shokovoj-zamorozki-12-urovnej',
    name: 'Шкаф шоковой заморозки · 12 уровней',
    shortName: 'Шкаф шоковой заморозки',
    badge: 'Флагман',
    category: 'blast-freezers',
    priceRub: 465000,
    availability: 'in-stock',
    availabilityText: 'В наличии · СПб',
    manufacturer: 'Алекспром / по паспорту',
    image: blastFreezer12Img,
    detailImage: blastFreezerTransparentImg,
    gallery: [blastFreezerTransparentImg, blastFreezer12Img],
    dimensions: '780 × 850 × 1750 мм',
    power: '3600 Вт · 380 В, 3 фазы',
    weight: '195 кг',
    capacity: '0.26 м³',
    levels: '12 · GN 1/1, 600 × 400 мм',
    tempRange: 'от −35 до +10 °C',
    cycleFreeze: '24 кг / 75 мин (+20 → −18 °C)',
    cycleCool: '55 мин (+90 → +3 °C)',
    defrost: 'Горячим газом · 10 минут',
    shelfLoad: 'до 40 кг на полку',
    warranty: '1 год официальной гарантии',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/shkaf_shokovoy_zamorozki_12_urovney_novyy_1185902339',
    description: 'Шкаф шоковой заморозки на 12 уровней (GN 1/1 и 600×400 мм). Быстрый выход на рабочий режим за 2 минуты, оттайка горячим газом 10 минут, нагрузка на полку до 40 кг.',
    specs: [
      { label: 'Количество уровней', value: '12 · GN 1/1, 600 × 400 мм' },
      { label: 'Габариты (Ш × Г × В)', value: '780 × 850 × 1750 мм' },
      { label: 'Объём камеры', value: '0.26 м³' },
      { label: 'Вес', value: '195 кг' },
      { label: 'Мощность / питание', value: '3600 Вт, 380 В, 3 фазы' },
      { label: 'Температура в камере', value: 'от −35 до +10 °C' },
      { label: 'Замораживание (+20 → −18 °C)', value: '24 кг за 75 минут' },
      { label: 'Охлаждение (+90 → +3 °C)', value: '55 минут' },
      { label: 'Оттайка', value: 'Горячим газом, 10 минут' },
      { label: 'Допустимая нагрузка на полку', value: 'до 40 кг' }
    ]
  },
  {
    id: 'vanna-m413',
    slug: 'vanna-ohlazhdaemaya-m413',
    name: 'Ванна охлаждаемая М413',
    shortName: 'Ванна охлаждаемая М413',
    badge: 'В наличии · 2 шт.',
    category: 'salad-bars',
    priceRub: 47000,
    availability: 'in-stock',
    availabilityText: 'В наличии (2 шт.) · СПб',
    manufacturer: 'Кобальт (Россия)',
    image: vannaM413Img,
    detailImage: vannaM413Img,
    gallery: [vannaM413Img],
    dimensions: '800 × 410 × 360 мм',
    power: '0.2 кВт · 220 В',
    levels: 'Под различные гастроёмкости (отдельно)',
    tempRange: 'Среднетемпературный режим',
    warranty: 'До 1 года (в заводской упаковке)',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/vanna_ohlazhdaemaya_m413_1887605917',
    description: 'Встраиваемая в столешницу охлаждаемая ванна М413 производства «Кобальт» (Россия). Компактно монтируется в рабочую поверхность, надёжно сохраняет свежесть салатов, нарезок и соусов. Гастроёмкости выставлены для примера и в комплект не входят.',
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Состояние', value: 'Новое, в заводской упаковке' },
      { label: 'Габариты (Д × Ш × В)', value: '800 × 410 × 360 мм' },
      { label: 'Температурный режим', value: 'Среднетемпературный' },
      { label: 'Мощность / питание', value: '0.2 кВт · 220 В' },
      { label: 'Комплектация', value: 'Гастроёмкости приобретаются отдельно' },
      { label: 'Доставка по СПб и РФ', value: 'Бесплатная доставка по условиям объявления' },
      { label: 'Гарантия', value: '1 год' }
    ]
  },
  {
    id: 'salad-bar-m35',
    slug: 'salat-bar-holodilnyj-m35',
    name: 'Салат-бар холодильный М3,5',
    shortName: 'Салат-бар холодильный М3,5',
    badge: 'Последний товар',
    category: 'salad-bars',
    priceRub: 67000,
    availability: 'in-stock',
    availabilityText: 'В наличии · СПб',
    manufacturer: 'Кобальт (Россия)',
    image: saladBarM35Img,
    detailImage: saladBarM35Img,
    gallery: [saladBarM35Img],
    dimensions: '1210 × 600 × 360 мм',
    power: '0.3 кВт · 220 В',
    levels: 'Набор перекладин под GN в комплекте',
    tempRange: 'Среднетемпературный режим',
    warranty: 'До 1 года (в заводской упаковке)',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/salat_bar_holodilnyy_m35_2591317540',
    description: 'Охлаждаемый салат-бар М3,5 производства «Кобальт» для линии раздачи, кафе или столовой. Легко встраивается в столешницу (посадочный размер 1205×595 мм). Набор перекладин для комбинирования различных гастроёмкостей идёт в комплекте.',
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '1210 × 600 × 360 мм (1205 × 595 мм)' },
      { label: 'Температурный режим', value: 'Среднетемпературный' },
      { label: 'Мощность', value: '0.3 кВт · 220 В' },
      { label: 'Комплектация', value: 'Набор перекладин в комплекте (GN отдельно)' },
      { label: 'Состояние', value: 'Новое, в заводской упаковке' },
      { label: 'Гарантия', value: '1 год' }
    ]
  },
  {
    id: 'vitrina-salaty',
    slug: 'nastolnaya-vitrina-dlya-salatov',
    name: 'Настольная витрина для салатов',
    shortName: 'Настольная витрина для салатов',
    badge: 'Под заказ · 5 дней',
    category: 'display-cases',
    priceRub: 56200,
    availability: 'on-request',
    availabilityText: 'Под заказ · 5 дней',
    manufacturer: 'Кобальт (Россия)',
    image: vitrinaSalatyImg,
    detailImage: vitrinaSalatyImg,
    gallery: [vitrinaSalatyImg],
    dimensions: '850 × 310 × 210 мм',
    power: '120 Вт (0.2 кВт) · 220 В',
    levels: 'Настольное исполнение',
    tempRange: 'от 0 до +7 °C',
    warranty: 'До 1 года (в заводской упаковке)',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/nastolnaya_vitrina_dlya_salatov_1886945802',
    description: 'Компактная настольная холодильная витрина «Кобальт» для салатов и холодных закусок. Поддерживает температуру 0…+7 °C от обычной сети 220 В (120 Вт). Срок изготовления под заказ — 5 дней.',
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '850 × 310 × 210 мм' },
      { label: 'Температурный режим', value: 'от 0 до +7 °C' },
      { label: 'Питание / мощность', value: '220 В · 120 Вт (0.2 кВт)' },
      { label: 'Срок изготовления', value: '5 дней' },
      { label: 'Состояние', value: 'Новое, в заводской упаковке' },
      { label: 'Гарантия', value: '1 год' }
    ]
  },
  {
    id: 'vitrina-ingredienty',
    slug: 'vitrina-dlya-ingredientov-vstraivaemaya',
    name: 'Витрина для ингредиентов встраиваемая',
    shortName: 'Витрина для ингредиентов',
    badge: 'Под заказ',
    category: 'display-cases',
    priceRub: 92000,
    availability: 'on-request',
    availabilityText: 'Под заказ · СПб',
    manufacturer: 'Кобальт (Россия)',
    image: vitrinaIngredientyImg,
    detailImage: vitrinaIngredientyImg,
    gallery: [vitrinaIngredientyImg],
    dimensions: '1370 × 220 × 460 мм',
    power: '0.2 кВт · 220 В',
    levels: 'Под гастроёмкости 1/6 GN (h 200 мм)',
    tempRange: 'от 0 до +10 °C',
    warranty: 'До 1 года (в заводской упаковке)',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/vitrina_dlya_ingredientov_holodilnaya_vstraivaemaya_1919517243',
    description: 'Встраиваемый в столешницу холодильник для соусов и топпингов производства «Кобальт». Рассчитан под гастроёмкости 1/6 GN глубиной 200 мм, с откидной крышкой из нержавеющей стали.',
    specs: [
      { label: 'Производитель', value: 'Кобальт (Россия)' },
      { label: 'Габариты (Д × Ш × В)', value: '1370 × 220 × 460 мм' },
      { label: 'Температурный режим', value: 'от 0 до +10 °C' },
      { label: 'Совместимые гастроёмкости', value: '1/6 GN глубиной 200 мм' },
      { label: 'Питание / мощность', value: '220 В · 0.2 кВт' },
      { label: 'Монтаж', value: 'Встраивается в столешницу' },
      { label: 'Гарантия', value: '1 год' }
    ]
  },
  {
    id: 'blast-chamber-valex',
    slug: 'kamera-shokovoy-zamorozki-valex',
    name: 'Камера шоковой заморозки VALEX (3 м³)',
    shortName: 'Камера шоковой заморозки VALEX',
    badge: 'Под заказ · 3 м³',
    category: 'blast-freezers',
    priceRub: 1653000,
    availability: 'on-request',
    availabilityText: 'Под заказ · СПб',
    manufacturer: 'VALEX (Россия)',
    image: kameraValexImg,
    detailImage: kameraValexImg,
    gallery: [kameraValexImg, kameraValexPanelImg],
    dimensions: '1600 × 1400 × 2300 мм',
    power: 'до 5.5 кВт · 380 В, 50 Гц',
    weight: '525 кг',
    capacity: '3 м³ (под тележку 60 × 80 см)',
    levels: 'Под 1 шпильку-тележку 60 × 80 см',
    tempRange: 'Низкотемпературная (до −35 °C)',
    cycleFreeze: '100 кг / 120 мин (+20 → −18 °C)',
    cycleCool: '100 кг / 90 мин (+90 → +3 °C)',
    warranty: 'До 1 года (в заводской упаковке)',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/kamera_shokovoy_zamorozki_1951589596',
    description: 'Моноблочная камера шоковой заморозки VALEX под одну тележку 60×80 см (возможен вынос агрегата на улицу). Рассчитана на крупные производства с загрузкой до 100 кг за цикл.',
    specs: [
      { label: 'Производитель', value: 'VALEX (Россия)' },
      { label: 'Исполнение', value: 'Моноблочное (возможен вынос агрегата)' },
      { label: 'Формат загрузки', value: '1 тележка 60 × 80 см' },
      { label: 'Объём камеры', value: '3 м³' },
      { label: 'Габариты (Г × В × Ш)', value: '1600 × 2260 × 1360 мм (в карточке 1600 × 1400 × 2300 мм)' },
      { label: 'Масса', value: '525 кг' },
      { label: 'Охлаждение (+90 → +3 °C)', value: '100 кг за 90 минут' },
      { label: 'Замораживание (+20 → −18 °C)', value: '100 кг за 120 минут' },
      { label: 'Энергопотребление / сеть', value: 'не более 5.5 кВт · 380 В, 50 Гц' },
      { label: 'Гарантия', value: 'До 1 года' }
    ]
  },
  {
    id: 'blast-freezer-10',
    slug: 'shkaf-shokovoj-zamorozki-10-urovnej',
    name: 'Шкаф шоковой заморозки · 10 уровней',
    shortName: 'Шкаф шоковой заморозки · 10 ур.',
    category: 'blast-freezers',
    priceRub: 290000,
    availability: 'in-stock',
    availabilityText: 'Уточнить наличие · СПб',
    manufacturer: 'Алекспром',
    image: blastFreezer10Img,
    detailImage: blastFreezer10Img,
    gallery: [blastFreezer10Img],
    dimensions: '10 уровней (под запрос)',
    power: 'Уточняется по паспорту',
    levels: '10 уровней',
    tempRange: 'Низкотемпературный режим',
    warranty: 'Гарантия по паспорту',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/shkaf_shokovoy_zamorozki_10_urovney_7870114679',
    description: 'Шкаф шоковой заморозки на 10 уровней. Полную техническую спецификацию и актуальное наличие на складе в Санкт-Петербурге предоставим по запросу.',
    specs: [
      { label: 'Количество уровней', value: '10 уровней' },
      { label: 'Спецификация и габариты', value: 'По запросу (паспорт модели)' },
      { label: 'Осмотр', value: 'Санкт-Петербург, ул. Бехтерева, 2' }
    ]
  },
  {
    id: 'display-case',
    slug: 'holodilnaya-vitrina-nastolnaya',
    name: 'Холодильная витрина настольная',
    shortName: 'Холодильная витрина настольная',
    category: 'display-cases',
    priceRub: 87500,
    availability: 'in-stock',
    availabilityText: 'Уточнить наличие · СПб',
    manufacturer: 'Алекспром',
    image: displayCaseImg,
    detailImage: vitrinaShkafImg,
    gallery: [displayCaseImg, vitrinaShkafImg],
    dimensions: 'Настольное исполнение (под запрос)',
    power: '220 В (уточняется по паспорту)',
    levels: 'Гнутое стекло · LED подсветка',
    tempRange: 'Среднетемпературный режим',
    warranty: 'По условиям производителя',
    avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/holodilnaya_vitrina_nastolnaya_4446952794',
    description: 'Настольная холодильная витрина с панорамным гнутым стеклом и подсветкой выкладки. Полный паспорт, габариты и наличие уточняются по запросу.',
    specs: [
      { label: 'Остекление', value: 'Гнутое панорамное стекло' },
      { label: 'Подсветка', value: 'LED подсветка' },
      { label: 'Полная спецификация', value: 'По запросу' },
      { label: 'Осмотр', value: 'Санкт-Петербург, ул. Бехтерева, 2' }
    ]
  }
];

export const faqItems = [
  {
    question: 'Сколько времени занимает доставка?',
    answer: 'Оборудование в наличии на складе в Санкт-Петербурге (ул. Бехтерева, 2) можно забрать самовывозом в день обращения или оформить доставку по городу. По отдельным позициям (например, ванна М413) действует бесплатная доставка по СПб и РФ, по остальным — отправляем транспортными компаниями с предварительным расчётом.'
  },
  {
    question: 'Есть гарантия на оборудование?',
    answer: 'Да, на новое оборудование в заводской упаковке (Кобальт, VALEX и др.) действует официальная гарантия до 1 года. Мы работаем на Авито с апреля 2017 года, статус производителя и реквизиты ООО «АЛЕКСПРОМ» проверены.'
  },
  {
    question: 'Можно ли изготовить витрину или салат-бар под заказ?',
    answer: 'Да. Например, настольные витрины для салатов изготавливаются за 5 дней, а встраиваемые модули и камеры шоковой заморозки поставляются под параметры вашего объекта. Инженер проверит размеры ниши и электропитание (220 В или 380 В).'
  },
  {
    question: 'Можно ли посмотреть оборудование перед покупкой?',
    answer: 'Да, склад и демонстрация находятся в Санкт-Петербурге по адресу ул. Бехтерева, 2 (рядом с метро Елизаровская и Площадь А. Невского). Работаем ежедневно без праздников и выходных с 10:00 до 20:00.'
  },
  {
    question: 'Входят ли гастроёмкости в стоимость салат-баров и ванн?',
    answer: 'На фото гастроёмкости выставлены для наглядности, в базовую стоимость они не входят. Для моделей вроде М3,5 в комплект сразу входит набор перекладин, чтобы вы могли комбинировать любые нужные ёмкости.'
  }
];
