import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { CONTACT_CONFIG, getWhatsAppDirectUrl, getTelegramDirectUrl } from '../config/contacts';

export default function Footer({ onNavigate, onSelectProduct, onOpenQuote, onOpenPrivacy }) {
  const whatsappUrl = getWhatsAppDirectUrl();
  const telegramUrl = getTelegramDirectUrl();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        {/* Brand Col */}
        <div className="footer-brand-col">
          <div className="footer-logo">
            <span className="logo-title">АЛЕКСПРОМ</span>
            <span className="logo-subtitle">{CONTACT_CONFIG.companyLegalName} · Собственное производство</span>
          </div>
          <p className="footer-brand-desc">
            Поставка промышленного и коммерческого холодильного оборудования (Кобальт, VALEX) для кухонь, линий раздачи и пищевых производств.
          </p>
        </div>

        {/* Links Col 1 */}
        <div className="footer-links-col">
          <h4 className="footer-col-title font-mono">Оборудование</h4>
          <ul className="footer-links-list">
            <li><button type="button" onClick={() => onNavigate('home', 'catalog')}>Шоковая заморозка</button></li>
            <li><button type="button" onClick={() => onSelectProduct('vanna-m413')}>Ванна охлаждаемая М413</button></li>
            <li><button type="button" onClick={() => onSelectProduct('salad-bar-m35')}>Салат-бар М3,5</button></li>
            <li><button type="button" onClick={() => onSelectProduct('blast-chamber-valex')}>Камера VALEX 3 м³</button></li>
            <li><button type="button" onClick={() => onOpenQuote('Запрос подбора оборудования')}>Подбор под заказ</button></li>
          </ul>
        </div>

        {/* Links Col 2 */}
        <div className="footer-links-col">
          <h4 className="footer-col-title font-mono">Покупателям</h4>
          <ul className="footer-links-list">
            <li><button type="button" onClick={() => onNavigate('home', 'faq')}>Доставка по всей России</button></li>
            <li><button type="button" onClick={() => onNavigate('home', 'benefits')}>Гарантия и сервис</button></li>
            <li><button type="button" onClick={() => onNavigate('home', 'faq')}>Вопросы и ответы</button></li>
            <li><button type="button" onClick={() => onNavigate('home', 'steps')}>Порядок оформления</button></li>
          </ul>
        </div>

        {/* Links Col 3: Real Verified Contacts */}
        <div className="footer-links-col">
          <h4 className="footer-col-title font-mono">Склад и контакты</h4>
          <div className="footer-contacts">
            {CONTACT_CONFIG.phoneDisplay && (
              <a href={`tel:${CONTACT_CONFIG.phoneHref}`} className="footer-phone font-mono">
                {CONTACT_CONFIG.phoneDisplay}
              </a>
            )}
            <p className="contact-time font-mono">{CONTACT_CONFIG.workHours}</p>
            <p className="contact-city">Контактное лицо: {CONTACT_CONFIG.contactPerson}</p>

            <a 
              href={CONTACT_CONFIG.mapUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-inline-link"
            >
              <MapPin size={14} strokeWidth={2} />
              <span>{CONTACT_CONFIG.address}</span>
            </a>
            <p className="contact-city font-mono" style={{ fontSize: '12px' }}>{CONTACT_CONFIG.metro}</p>

            <div className="footer-messengers-row">
              <a 
                href={CONTACT_CONFIG.avitoAllItemsUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-messenger-badge font-mono"
              >
                <span>Авито (все объявления)</span>
                <ArrowUpRight size={12} strokeWidth={2} style={{ display: 'inline', marginLeft: '4px', verticalAlign: 'middle' }} />
              </a>
              {whatsappUrl && (
                <a 
                  href={whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="footer-messenger-badge font-mono"
                >
                  WhatsApp
                </a>
              )}
              {telegramUrl && (
                <a 
                  href={telegramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="footer-messenger-badge font-mono"
                >
                  Telegram
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span className="copy-text font-mono">© {CONTACT_CONFIG.companyLegalName} · 2017–2026</span>
        <span className="copy-center font-mono">Проверенный производитель · {CONTACT_CONFIG.city}</span>
        <button type="button" className="privacy-btn font-mono" onClick={onOpenPrivacy}>
          Политика конфиденциальности
        </button>
      </div>
    </footer>
  );
}
