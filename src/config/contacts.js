/**
 * Единая конфигурация контактов и каналов приёма заявок «Алекспром».
 */
export const CONTACT_CONFIG = {
  // 1. Telegram Bot (для мгновенной отправки заявок в Telegram)
  telegramBotToken: '',
  telegramChatId: '',

  // 2. Formspree ID (для отправки заявок на почту)
  formspreeId: '',

  // 3. Прямые ссылки на площадки и мессенджеры
  avitoUrl: 'https://www.avito.ru/sankt-peterburg/oborudovanie_dlya_biznesa/vanna_ohlazhdaemaya_m413_1887605917',
  whatsappPhone: '79219001234',
  telegramUsername: 'alexprom_cold',

  // 4. Телефон и реквизиты
  phoneDisplay: '+7 (812) 385-74-60',
  phoneHref: '+78123857460',
  email: 'info@alexprom-cold.ru',
  city: 'Санкт-Петербург',
  workHours: 'Ежедневно 10:00–20:00'
};

export const getWhatsAppDirectUrl = (text = 'Здравствуйте! Интересует холодильное оборудование Алекспром') =>
  `https://wa.me/${CONTACT_CONFIG.whatsappPhone}?text=${encodeURIComponent(text)}`;

export const getTelegramDirectUrl = () =>
  `https://t.me/${CONTACT_CONFIG.telegramUsername}`;
