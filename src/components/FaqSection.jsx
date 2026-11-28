import React, { useState } from 'react';
import { Star, ArrowUpRight, Plus, Minus } from 'lucide-react';
import { faqItems } from '../data/products';
import { CONTACT_CONFIG } from '../config/contacts';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container faq-grid">
        {/* Left Side: Real Avito Rating & Title */}
        <div className="faq-left">
          <span className="section-eyebrow font-mono">ПРОЗРАЧНЫЙ РАСЧЁТ</span>
          <h2 className="section-title">Цена понятна.<br />Условия — тоже.</h2>

          <div className="rating-card">
            <div className="rating-top">
              <span className="rating-num font-mono">{CONTACT_CONFIG.avitoRating}</span>
              <div className="rating-stars" aria-label="Рейтинг 5 из 5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" strokeWidth={1.5} />
                ))}
              </div>
            </div>
            <p className="rating-text">
              Рейтинг {CONTACT_CONFIG.companyLegalName} на Авито на основе {CONTACT_CONFIG.avitoReviewsCount} отзывов покупателей (все оценки — 5★). {CONTACT_CONFIG.avitoSince}, собственное производство и проверенные реквизиты.
            </p>
            <a 
              href={CONTACT_CONFIG.avitoAllItemsUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="rating-link font-mono"
            >
              <span>Профиль и объявления на Авито</span>
              <ArrowUpRight size={15} strokeWidth={2} />
            </a>
          </div>
        </div>

        {/* Right Side: Accordion */}
        <div className="faq-right">
          <div className="accordion-list">
            {faqItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className={`accordion-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="accordion-trigger"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                  >
                    <span className="accordion-question">{item.question}</span>
                    <span className="accordion-icon" aria-hidden="true">
                      {isOpen ? <Minus size={18} strokeWidth={2} /> : <Plus size={18} strokeWidth={2} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div id={`faq-answer-${idx}`} className="accordion-body">
                      <p>{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
