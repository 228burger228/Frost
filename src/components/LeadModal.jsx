import React, { useState, useEffect } from 'react';
import { X, Check, ArrowRight, MessageCircle, Send } from 'lucide-react';
import { submitLead } from '../services/leadService';

export default function LeadModal({ isOpen, onClose, productTitle = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    comment: '',
    consent: false
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [leadResult, setLeadResult] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePhoneChange = (e) => {
    let input = e.target.value.replace(/\D/g, '');
    if (input.startsWith('7') || input.startsWith('8')) {
      input = input.substring(1);
    }
    input = input.substring(0, 10);

    let formatted = '+7';
    if (input.length > 0) formatted += ' (' + input.substring(0, 3);
    if (input.length >= 3) formatted += ') ' + input.substring(3, 6);
    if (input.length >= 6) formatted += '-' + input.substring(6, 8);
    if (input.length >= 8) formatted += '-' + input.substring(8, 10);

    setFormData(prev => ({ ...prev, phone: formatted }));
    if (errors.phone) setErrors(prev => ({ ...prev, phone: null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Укажите имя — от 2 до 80 символов';
    }

    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (cleanPhone.length < 11) {
      newErrors.phone = 'Проверьте номер телефона';
    }

    if (!formData.consent) {
      newErrors.consent = 'Нужно согласие на обработку персональных данных';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setStatus('submitting');

    try {
      const result = await submitLead({
        name: formData.name,
        phone: formData.phone,
        comment: formData.comment,
        productTitle: productTitle || 'Запрос с сайта'
      });
      setLeadResult(result);
      setStatus('success');
    } catch (err) {
      console.error('Modal lead submit error:', err);
      setStatus('error');
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button 
          type="button" 
          className="modal-close-btn" 
          onClick={onClose}
          aria-label="Закрыть окно"
        >
          <X size={18} strokeWidth={2} />
        </button>

        {status === 'success' ? (
          <div className="modal-success-state">
            <div className="success-icon">
              <Check size={28} strokeWidth={2.5} color="#243C31" />
            </div>
            <h3 className="modal-title">Заявка принята</h3>
            <p className="modal-desc">
              Инженер свяжется с вами по номеру <strong className="font-mono">{formData.phone}</strong> для расчета стоимости и согласования доставки.
            </p>

            {leadResult?.whatsappUrl && (
              <a
                href={leadResult.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '16px' }}
              >
                <MessageCircle size={17} strokeWidth={2} />
                <span>Написать сразу в WhatsApp</span>
              </a>
            )}

            {leadResult?.telegramUrl && (
              <a
                href={leadResult.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ width: '100%', marginTop: '8px' }}
              >
                <Send size={16} strokeWidth={2} />
                <span>Написать в Telegram</span>
              </a>
            )}

            {leadResult?.avitoUrl && (
              <a
                href={leadResult.avitoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '12px' }}
              >
                <span>Написать Алексею на Авито</span>
                <ArrowRight size={16} strokeWidth={2} />
              </a>
            )}

            <button
              type="button"
              className="btn btn-secondary"
              style={{ width: '100%', marginTop: '10px' }}
              onClick={onClose}
            >
              Закрыть окно
            </button>
          </div>
        ) : (
          <div>
            <span className="modal-eyebrow font-mono">РАСЧЁТ СТОИМОСТИ И ДОСТАВКИ</span>
            <h3 className="modal-title">
              {productTitle ? productTitle : 'Запрос расчёта оборудования'}
            </h3>
            <p className="modal-desc">
              Оставьте контакты — инженер уточнит параметры вашей сети (220/380 В), габариты проёмов и рассчитает доставку до вашего адреса.
            </p>

            <form onSubmit={handleSubmit} noValidate className="modal-form">
              <div className="form-group">
                <label className="form-label" htmlFor="modal-name">Ваше имя *</label>
                <input
                  id="modal-name"
                  type="text"
                  className={`form-input ${errors.name ? 'input-error' : ''}`}
                  placeholder="Иван"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData(prev => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors(prev => ({ ...prev, name: null }));
                  }}
                  disabled={status === 'submitting'}
                />
                {errors.name && <span className="field-error-msg">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="modal-phone">Номер телефона *</label>
                <input
                  id="modal-phone"
                  type="tel"
                  className={`form-input font-mono ${errors.phone ? 'input-error' : ''}`}
                  placeholder="+7 (___) ___-__-__"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  disabled={status === 'submitting'}
                />
                {errors.phone && <span className="field-error-msg">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="modal-comment">Город / адрес доставки или комментарий</label>
                <input
                  id="modal-comment"
                  type="text"
                  className="form-input"
                  placeholder="Например: Санкт-Петербург или Москва"
                  value={formData.comment}
                  onChange={(e) => setFormData(prev => ({ ...prev, comment: e.target.value }))}
                  disabled={status === 'submitting'}
                />
              </div>

              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    className="form-checkbox"
                    checked={formData.consent}
                    onChange={(e) => {
                      setFormData(prev => ({ ...prev, consent: e.target.checked }));
                      if (errors.consent) setErrors(prev => ({ ...prev, consent: null }));
                    }}
                    disabled={status === 'submitting'}
                  />
                  <span className="checkbox-text">
                    Согласен на обработку персональных данных
                  </span>
                </label>
                {errors.consent && <span className="field-error-msg">{errors.consent}</span>}
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '10px' }}
                disabled={status === 'submitting'}
              >
                <span>{status === 'submitting' ? 'Отправляем…' : 'Получить расчёт'}</span>
                <ArrowRight size={18} strokeWidth={2} />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
