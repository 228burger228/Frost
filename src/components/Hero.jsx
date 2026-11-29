import React from 'react';
import { ArrowRight } from 'lucide-react';
import blastFreezerTransparentImg from '../assets/images/blast-freezer-transparent.png';

export default function Hero({ onSelectProduct, onOpenQuote }) {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        {/* Left Column: Offer */}
        <div className="hero-content">
          <div className="hero-eyebrow font-mono">
            ПРОФЕССИОНАЛЬНЫЙ ХОЛОД · САНКТ-ПЕТЕРБУРГ
          </div>

          <h1 className="hero-title">
            Холод держит.<br />
            Работа идёт.
          </h1>

          <p className="hero-subtitle">
            Шоковая заморозка, охлаждение и хранение для кухонь и производств с непрерывной загрузкой.
          </p>

          <div className="hero-actions">
            <a href="#catalog" className="btn btn-primary">
              <span>Выбрать оборудование</span>
              <ArrowRight size={18} strokeWidth={2} />
            </a>

            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={() => onOpenQuote('Подбор под нагрузку кухни')}
            >
              Купить под нагрузку
            </button>
          </div>

          <p className="hero-note">
            Подбор и отгрузка в день оплаты. Склад и демо-зал в СПб.
          </p>

          <div className="hero-metrics-strip" aria-label="Ключевые показатели каталога">
            <div className="hero-stat-item">
              <span className="hero-stat-val font-mono">24 модели</span>
              <span className="hero-stat-label">в каталоге с НДС</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-val font-mono">до −35 °C</span>
              <span className="hero-stat-label">шоковая заморозка</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-val font-mono">220 / 380 В</span>
              <span className="hero-stat-label">сетевое питание</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-val font-mono">с 2017 г.</span>
              <span className="hero-stat-label">склад ул. Бехтерева, 2</span>
            </div>
          </div>
        </div>

        {/* Right Column: Flagship Showcase Card */}
        <div 
          className="hero-showcase-card"
          onClick={() => onSelectProduct('blast-freezer-12')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectProduct('blast-freezer-12');
            }
          }}
          role="button"
          tabIndex={0}
          title="Открыть характеристики модели на 12 уровней"
        >
          <div className="showcase-top">
            <span className="showcase-badge font-mono">−35 °C</span>
          </div>

          <div className="showcase-media">
            <img 
              src={blastFreezerTransparentImg} 
              alt="Шкаф шоковой заморозки 12 уровней" 
              className="showcase-img"
              width={420}
              height={460}
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
          </div>

          <div className="showcase-bottom">
            <div className="showcase-metric">
              <span className="metric-val font-mono">24 кг</span>
              <span className="metric-desc">за 75 минут</span>
            </div>

            <div className="showcase-price-box">
              <span className="showcase-price font-mono">465 000 ₽</span>
              <span className="showcase-name">Шкаф шоковой заморозки · 12 уровней</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
