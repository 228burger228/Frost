import React, { useEffect } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contacts';

export default function PrivacyModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="privacy-modal-title">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Закрыть окно политики конфиденциальности"
        >
          <X size={18} strokeWidth={2} />
        </button>

        <span className="modal-eyebrow font-mono">РЕГЛАМЕНТ ОБРАБОТКИ ДАННЫХ</span>
        <h3 id="privacy-modal-title" className="modal-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldCheck size={22} strokeWidth={2} />
          <span>Политика конфиденциальности</span>
        </h3>

        <div className="privacy-modal-body">
          <p>
            Компания «Алекспром» ({CONTACT_CONFIG.city}) обрабатывает персональные данные пользователей (имя, контактный телефон, выбранный тип оборудования) исключительно в целях:
          </p>
          <ul>
            <li>расчёта стоимости оборудования и логистики до объекта;</li>
            <li>проверки совместимости подключения (220/380 В) и габаритов проёмов;</li>
            <li>обратной связи с клиентом и согласования осмотра в демо-зале.</li>
          </ul>
          <p>
            Данные не передаются третьим лицам в рекламных целях и хранятся в соответствии с требованиями 152-ФЗ «О персональных данных».
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          style={{ width: '100%', marginTop: '20px' }}
          onClick={onClose}
        >
          Понятно
        </button>
      </div>
    </div>
  );
}
