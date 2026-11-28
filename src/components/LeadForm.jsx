import React, { useState } from 'react';
import { Check, ArrowRight, MessageCircle, Send } from 'lucide-react';
import { submitLead } from '../services/leadService';
import { CONTACT_CONFIG } from '../config/contacts';

export default function LeadForm({ defaultProduct = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    equipment: defaultProduct || 'blast-freezers',
    consent: false
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [leadResult, setLeadResult] = useState(null);

  // Format phone number with +7 mask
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
      newErrors.phone = 'Проверьте номер телефона (10 цифр после +7)';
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
        equipment: formData.equipment
      });
      setLeadResult(result);
      setStatus('success');
    } catch (err) {
      console.error('Lead submission failed:', err);
      setStatus('error');
    }
  };

  return (
    <section id="lead-form" className="lead-section">
      <div className="container lead-grid">
        {/* Left Column */}
        <div className="lead-content">
          <span className="section-eyebrow eyebrow-light font-mono">РАСЧЁТ ПО ТЕХНОЛОГИЧЕСКОЙ КАРТЕ</span>
          <h2 className="lead-title title-light">
            Холод —<br />
            под нагрузку.<br />
            Цена — заранее.
          </h2>
          <p className="lead-subtitle">
            Укажите примерные объёмы и меню. Инженер рассчитает точную холодопроизводительность и пришлёт официальное коммерческое предложение.
          </p>

          <div className="lead-direct-contacts font-mono">
            <span>{CONTACT_CONFIG.city} · {CONTACT_CONFIG.workHours}</span>
            <p>Отгрузка в день оплаты со склада</p>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lead-form-card">
          <h3 className="form-card-title">Получить подбор и стоимость</h3>

          {status === 'success' ? (
            <div className="form-success-box" role="alert">
              <div className="success-icon">
                <Check size={28} strokeWidth={2.5} color="#243C31" />
              </div>
              <h4 className="success-title">Заявка успешно принята</h4>
              <p className="success-desc">
                Инженер проверит наличие и свяжется с вами по номеру <strong className="font-mono">{formData.phone}</strong> для согласования спецификации.
              </p>

              <div className="success-actions-stack" style={{ marginTop: '20px', width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {leadResult?.whatsappUrl && (
                  <a
                    href={leadResult.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                  >
                    <MessageCircle size={17} strokeWidth={2} />
                    <span>Открыть диалог в WhatsApp</span>
                  </a>
                )}
                {leadResult?.telegramUrl && (
                  <a
                    href={leadResult.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{ width: '100%' }}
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
                    style={{ width: '100%' }}
                  >
                    <span>Написать Алексею на Авито</span>
                    <ArrowRight size={16} strokeWidth={2} />
                  </a>
                )}
              </div>

              <button
                type="button"
                className="btn btn-secondary"
                style={{ marginTop: '12px', width: '100%' }}
                onClick={() => {
                  setStatus('idle');
                  setFormData({ name: '', phone: '', equipment: 'blast-freezers', consent: false });
                }}
              >
                Отправить ещё одну заявку
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="lead-form">
              <div className="form-row">
                {/* Name */}
                <div className="form-group">
                  <label htmlFor="lead-name" className="form-label">Ваше имя *</label>
                  <input
                    id="lead-name"
                    type="text"
                    className={`form-input ${errors.name ? 'input-error' : ''}`}
                    placeholder="Дмитрий"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData(prev => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors(prev => ({ ...prev, name: null }));
                    }}
                    disabled={status === 'submitting'}
                  />
                  {errors.name && <span className="field-error-msg">{errors.name}</span>}
                </div>

                {/* Phone */}
                <div className="form-group">
                  <label htmlFor="lead-phone" className="form-label">Телефон *</label>
                  <input
                    id="lead-phone"
                    type="tel"
                    className={`form-input font-mono ${errors.phone ? 'input-error' : ''}`}
                    placeholder="+7 (___) ___-__-__"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    disabled={status === 'submitting'}
                  />
                  {errors.phone && <span className="field-error-msg">{errors.phone}</span>}
                </div>
              </div>

              {/* Equipment Type */}
              <div className="form-group">
                <label htmlFor="lead-equipment" className="form-label">Тип оборудования</label>
                <select
                  id="lead-equipment"
                  className="form-select font-mono"
                  value={formData.equipment}
                  onChange={(e) => setFormData(prev => ({ ...prev, equipment: e.target.value }))}
                  disabled={status === 'submitting'}
                >
                  <option value="Шкафы и камеры шоковой заморозки">Шкафы и камеры шоковой заморозки (10/12 ур., VALEX 3 м³)</option>
                  <option value="Охлаждаемые ванны и салат-бары">Охлаждаемые ванны и салат-бары (М413, М3,5)</option>
                  <option value="Настольные и встраиваемые витрины">Настольные и встраиваемые витрины (Кобальт)</option>
                  <option value="Индивидуальный размер / под заказ">Индивидуальный размер / под заказ</option>
                </select>
              </div>

              {/* Consent Checkbox */}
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
                    Согласен на обработку персональных данных в соответствии с регламентом конфиденциальности.
                  </span>
                </label>
                {errors.consent && <span className="field-error-msg">{errors.consent}</span>}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="btn btn-accent btn-submit"
                disabled={status === 'submitting'}
              >
                <span>{status === 'submitting' ? 'Отправляем…' : 'Получить расчёт цены'}</span>
                <ArrowRight size={18} strokeWidth={2} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
