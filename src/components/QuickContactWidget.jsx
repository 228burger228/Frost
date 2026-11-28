import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, MessageCircle, Send, Phone, X, MapPin, ArrowUpRight } from 'lucide-react';
import { CONTACT_CONFIG, getWhatsAppDirectUrl, getTelegramDirectUrl } from '../config/contacts';

export default function QuickContactWidget({ onOpenQuote }) {
  const [isOpen, setIsOpen] = useState(false);
  const widgetRef = useRef(null);

  const whatsappUrl = getWhatsAppDirectUrl();
  const telegramUrl = getTelegramDirectUrl();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    const handleClickOutside = (e) => {
      if (widgetRef.current && !widgetRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleOpenModal = () => {
    setIsOpen(false);
    if (onOpenQuote) {
      onOpenQuote('Расчёт и подбор оборудования');
    }
  };

  return (
    <div className="quick-contact-container" ref={widgetRef}>
      {isOpen && (
        <div 
          className="quick-contact-popup"
          role="dialog"
          aria-label="Каналы связи и адрес склада"
        >
          <div className="quick-contact-popup-header">
            <div className="popup-header-info">
              <span className="popup-title">{CONTACT_CONFIG.brandName} · {CONTACT_CONFIG.contactPerson}</span>
              <span className="popup-status">
                <span className="status-dot"></span>
                {CONTACT_CONFIG.workHours}
              </span>
            </div>
            <button 
              type="button" 
              className="popup-close-btn" 
              onClick={() => setIsOpen(false)}
              aria-label="Закрыть меню связи"
            >
              <X size={18} strokeWidth={2} />
            </button>
          </div>

          <p className="popup-desc">
            Склад и осмотр: {CONTACT_CONFIG.address} ({CONTACT_CONFIG.metro}).
          </p>

          <div className="quick-contact-links">
            <a 
              href={CONTACT_CONFIG.avitoAllItemsUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="quick-link-item"
            >
              <div className="quick-link-icon-wrap">
                <ArrowUpRight size={18} strokeWidth={2} />
              </div>
              <div className="quick-link-text">
                <span className="quick-link-label">Профиль на Авито</span>
                <span className="quick-link-sub font-mono">Рейтинг {CONTACT_CONFIG.avitoRating} · {CONTACT_CONFIG.avitoReviewsCount} отзывов</span>
              </div>
            </a>

            <a 
              href={CONTACT_CONFIG.mapUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="quick-link-item"
            >
              <div className="quick-link-icon-wrap">
                <MapPin size={18} strokeWidth={2} />
              </div>
              <div className="quick-link-text">
                <span className="quick-link-label">ул. Бехтерева, 2 (СПб)</span>
                <span className="quick-link-sub font-mono">Открыть на Яндекс.Картах</span>
              </div>
            </a>

            {whatsappUrl && (
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="quick-link-item quick-link-whatsapp"
              >
                <div className="quick-link-icon-wrap">
                  <MessageCircle size={18} strokeWidth={2} />
                </div>
                <div className="quick-link-text">
                  <span className="quick-link-label">Написать в WhatsApp</span>
                  <span className="quick-link-sub font-mono">Прямой чат</span>
                </div>
              </a>
            )}

            {telegramUrl && (
              <a 
                href={telegramUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="quick-link-item quick-link-telegram"
              >
                <div className="quick-link-icon-wrap">
                  <Send size={18} strokeWidth={2} />
                </div>
                <div className="quick-link-text">
                  <span className="quick-link-label">Чат в Telegram</span>
                  <span className="quick-link-sub font-mono">@{CONTACT_CONFIG.telegramUsername}</span>
                </div>
              </a>
            )}

            {CONTACT_CONFIG.phoneDisplay && (
              <a 
                href={`tel:${CONTACT_CONFIG.phoneHref}`} 
                className="quick-link-item quick-link-phone"
              >
                <div className="quick-link-icon-wrap">
                  <Phone size={18} strokeWidth={2} />
                </div>
                <div className="quick-link-text">
                  <span className="quick-link-label">{CONTACT_CONFIG.phoneDisplay}</span>
                  <span className="quick-link-sub font-mono">{CONTACT_CONFIG.city}</span>
                </div>
              </a>
            )}
          </div>

          <div className="quick-contact-action">
            <button 
              type="button" 
              className="btn btn-primary"
              style={{ width: '100%', fontSize: '13px', padding: '10px 14px', minHeight: '42px' }}
              onClick={handleOpenModal}
            >
              Заказать расчёт стоимости
            </button>
          </div>
        </div>
      )}

      <button 
        type="button" 
        className={`quick-contact-trigger ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Открыть каналы связи и адрес"
        aria-expanded={isOpen}
      >
        <span className="trigger-pulse"></span>
        {isOpen ? (
          <X size={20} strokeWidth={2.2} />
        ) : (
          <MessageSquare size={20} strokeWidth={2} />
        )}
        <span className="trigger-badge font-mono">Связь</span>
      </button>
    </div>
  );
}
