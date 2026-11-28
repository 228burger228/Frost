/**
 * Единая конфигурация контактов и каналов связи ООО «АЛЕКСПРОМ».
 * Все реквизиты подтверждены профилем продавца на Авито.
 */
export const CONTACT_CONFIG = {
  // 1. Telegram Bot (заполняется для фонового приёма заявок из форм сайта)
  telegramBotToken: '',
  telegramChatId: '',

  // 2. Formspree ID (заполняется для дублирования заявок на email)
  formspreeId: '',

  // 3. Подтверждённые данные компании
  companyLegalName: 'ООО «АЛЕКСПРОМ»',
  brandName: 'Алекспром',
  contactPerson: 'Алексей',
  city: 'Санкт-Петербург',
  address: 'Санкт-Петербург, ул. Бехтерева, 2',
  metro: 'м. Елизаровская (1,4 км)',
  workHours: 'Ежедневно 10:00–20:00',
  avitoSince: 'На Авито с апреля 2017 года',
  avitoRating: '5,0',
  avitoReviewsCount: 7,

  // 4. Подтверждённые ссылки на Авито и карту
  avitoProfileUrl: 'https://www.avito.ru/brands/i111724737',
  avitoAllItemsUrl: 'https://www.avito.ru/brands/i111724737/items/all?s=profile_search_show_all&sellerId=19e54b0b53a86d263dbd036b709a3dee',
  avitoUrl: 'https://www.avito.ru/brands/i111724737',
  mapUrl: 'https://yandex.ru/maps/?text=Санкт-Петербург%2C%20улица%20Бехтерева%2C%202',

  // 5. Опциональные прямые каналы (остаются пустыми до подтверждения владельцем)
  whatsappPhone: '',
  telegramUsername: '',
  phoneDisplay: '',
  phoneHref: '',
  email: ''
};

export const getWhatsAppDirectUrl = (text = 'Здравствуйте! Интересует холодильное оборудование Алекспром') =>
  CONTACT_CONFIG.whatsappPhone
    ? `https://wa.me/${CONTACT_CONFIG.whatsappPhone}?text=${encodeURIComponent(text)}`
    : '';

export const getTelegramDirectUrl = () =>
  CONTACT_CONFIG.telegramUsername
    ? `https://t.me/${CONTACT_CONFIG.telegramUsername}`
    : '';
