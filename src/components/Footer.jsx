import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_CONFIG, getWhatsAppDirectUrl, getTelegramDirectUrl } from '../config/contacts';

export default function Footer({ onNavigate, onOpenQuote, onOpenPrivacy }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        {/* Brand Col */}
        <div className="footer-brand-col">
          <div className="footer-logo">
            <span className="logo-title">АЛЕКСПРОМ</span>
            <span className="logo-subtitle">Холод для ежедневной работы</span>
          </div>
          <p className="footer-brand-desc">
            Поставка промышленного и коммерческого холодильного оборудования для предприятий общепита, производств и гастрономии.
          </p>
        </div>

        {/* Links Col 1 */}
        <div className="footer-links-col">
          <h4 className="footer-col-title font-mono">Оборудование</h4>
          <ul className="footer-links-list">
            <li><button type="button" onClick={() => onNavigate('home', 'catalog')}>Шоковая заморозка</button></li>
            <li><button type="button" onClick={() => onNavigate('home', 'catalog')}>Салат-бары и витрины</button></li>
            <li>
              <a 
                href={CONTACT_CONFIG.avitoUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-inline-link"
              >
                <span>Охлаждаемая ванна М413</span>
                <ArrowUpRight size={13} strokeWidth={2} />
              </a>
            </li>
            <li><button type="button" onClick={() => onOpenQuote('Заказ нестандартных размеров')}>Нестандартные размеры</button></li>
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

        {/* Links Col 3: Contacts */}
        <div className="footer-links-col">
          <h4 className="footer-col-title font-mono">На связи каждый день</h4>
          <div className="footer-contacts">
            <a href={`tel:${CONTACT_CONFIG.phoneHref}`} className="footer-phone font-mono">
              {CONTACT_CONFIG.phoneDisplay}
            </a>
            <p className="contact-time font-mono">{CONTACT_CONFIG.workHours}</p>
            
            <div className="footer-messengers-row">
              <a 
                href={getWhatsAppDirectUrl()} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-messenger-badge font-mono"
              >
                WhatsApp
              </a>
              <a 
                href={getTelegramDirectUrl()} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-messenger-badge font-mono"
              >
                Telegram
              </a>
              <a 
                href={CONTACT_CONFIG.avitoUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-messenger-badge font-mono"
              >
                Авито
              </a>
            </div>

            <p className="contact-city">Склад и демо-зал: {CONTACT_CONFIG.city}</p>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span className="copy-text font-mono">© Алекспром 2026</span>
        <span className="copy-center font-mono">Технический холод · {CONTACT_CONFIG.city}</span>
        <button type="button" className="privacy-btn font-mono" onClick={onOpenPrivacy}>
          Политика конфиденциальности
        </button>
      </div>
    </footer>
  );
}
