import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, MessageCircle, Send, Phone, X } from 'lucide-react';
import { CONTACT_CONFIG, getWhatsAppDirectUrl, getTelegramDirectUrl } from '../config/contacts';

export default function QuickContactWidget({ onOpenQuote }) {
  const [isOpen, setIsOpen] = useState(false);
  const widgetRef = useRef(null);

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
      onOpenQuote('Экспресс-консультация по подбору');
    }
  };

  return (
    <div className="quick-contact-container" ref={widgetRef}>
      {isOpen && (
        <div 
          className="quick-contact-popup"
          role="dialog"
          aria-label="Каналы связи с инженером"
        >
          <div className="quick-contact-popup-header">
            <div className="popup-header-info">
              <span className="popup-title">Отдел подбора</span>
              <span className="popup-status">
                <span className="status-dot"></span>
                На связи {CONTACT_CONFIG.workHours.replace('Ежедневно ', '')}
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
            Склад и демо-зал в {CONTACT_CONFIG.city}е. Уточним наличие и расчёт доставки:
          </p>

          <div className="quick-contact-links">
            <a 
              href={getWhatsAppDirectUrl()} 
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

            <a 
              href={getTelegramDirectUrl()} 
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

            <a 
              href={`tel:${CONTACT_CONFIG.phoneHref}`} 
              className="quick-link-item quick-link-phone"
            >
              <div className="quick-link-icon-wrap">
                <Phone size={18} strokeWidth={2} />
              </div>
              <div className="quick-link-text">
                <span className="quick-link-label">{CONTACT_CONFIG.phoneDisplay}</span>
                <span className="quick-link-sub font-mono">{CONTACT_CONFIG.city} · {CONTACT_CONFIG.workHours.replace('Ежедневно ', '')}</span>
              </div>
            </a>
          </div>

          <div className="quick-contact-action">
            <button 
              type="button" 
              className="btn btn-primary"
              style={{ width: '100%', fontSize: '13px', padding: '10px 14px', minHeight: '42px' }}
              onClick={handleOpenModal}
            >
              Заказать обратный звонок
            </button>
          </div>
        </div>
      )}

      <button 
        type="button" 
        className={`quick-contact-trigger ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Открыть каналы связи и контакты"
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
