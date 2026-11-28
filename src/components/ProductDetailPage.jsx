import React, { useState, useEffect } from 'react';
import { ArrowRight, ArrowUpRight, BarChart2, Heart, Check } from 'lucide-react';
import { formatPrice } from '../data/products';
import { CONTACT_CONFIG } from '../config/contacts';

export default function ProductDetailPage({ product, onBack, onOpenQuote, onToast }) {
  const [activeTab, setActiveTab] = useState('specs'); // specs | delivery
  const [isFavorite, setIsFavorite] = useState(false);
  const [isCompared, setIsCompared] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const galleryImages = product.gallery?.length ? product.gallery : [product.detailImage || product.image];

  useEffect(() => {
    setActiveImageIdx(0);
  }, [product.id]);

  const handleFavoriteClick = () => {
    const nextState = !isFavorite;
    setIsFavorite(nextState);
    if (onToast) {
      onToast(nextState ? `«${product.name}» добавлен в избранное` : `«${product.name}» удалён из избранного`);
    }
  };

  const handleCompareClick = () => {
    const nextState = !isCompared;
    setIsCompared(nextState);
    if (onToast) {
      onToast(nextState ? `«${product.name}» добавлен к сравнению` : `«${product.name}» удалён из сравнения`);
    }
  };

  const isShockFreezer = product.category === 'blast-freezers';

  return (
    <div className="product-page">
      {/* Breadcrumbs */}
      <div className="container">
        <nav className="breadcrumbs font-mono" aria-label="Хлебные крошки">
          <button type="button" className="breadcrumb-btn" onClick={() => onBack('top')}>Главная</button>
          <span className="breadcrumb-sep">/</span>
          <button type="button" className="breadcrumb-btn" onClick={() => onBack('catalog')}>Каталог</button>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-current">{product.name}</span>
        </nav>
      </div>

      {/* Main PDP Grid */}
      <section className="pdp-main-section">
        <div className="container pdp-grid">
          {/* Gallery Column */}
          <div className="pdp-gallery">
            <div className="pdp-main-image-wrap">
              {product.badge && (
                <span className="pdp-image-badge font-mono">{product.badge}</span>
              )}
              <img 
                src={galleryImages[activeImageIdx] || product.detailImage || product.image} 
                alt={product.name} 
                className="pdp-main-img" 
                width="500"
                height="520"
                loading="eager"
                fetchpriority="high"
                decoding="async"
              />
            </div>
            
            <div className="pdp-thumbs-row">
              {galleryImages.map((imgSrc, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`pdp-thumb-item ${activeImageIdx === idx ? 'active' : ''}`}
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`Фото ${idx + 1}: ${product.name}`}
                >
                  <img 
                    src={imgSrc} 
                    alt={`${product.name} — вид ${idx + 1}`} 
                    width="64"
                    height="64"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              ))}
              <span className="thumb-note font-mono">
                {product.availabilityText || 'Склад и демо-зал: СПб, ул. Бехтерева, 2'}
              </span>
            </div>
          </div>

          {/* Details Column */}
          <div className="pdp-summary">
            <div className="pdp-category-tag font-mono">
              {product.category === 'blast-freezers' 
                ? 'БЫСТРЫЙ ХОЛОД · ШОКОВАЯ ЗАМОРОЗКА' 
                : product.category === 'salad-bars' 
                ? 'РАБОЧИЕ СТОЛЫ · САЛАТ-БАРЫ' 
                : 'ДЕМОНСТРАЦИОННЫЙ ХОЛОД · ВИТРИНЫ'}
            </div>

            <h1 className="pdp-title">{product.name}</h1>
            <p className="pdp-subtitle font-mono">{product.levels || product.dimensions} · официальная гарантия</p>

            {/* 4 Key Metric Tiles */}
            <div className="pdp-metrics-grid">
              <div className="pdp-metric-tile">
                <span className="tile-val font-mono">{product.tempRange}</span>
                <span className="tile-label">температурный режим</span>
              </div>

              <div className="pdp-metric-tile">
                <span className="tile-val font-mono">{product.cycleFreeze || product.levels || 'В наличии'}</span>
                <span className="tile-label">{isShockFreezer ? 'аккумуляция +20 → −18 °C' : 'вместимость / ярусы'}</span>
              </div>

              <div className="pdp-metric-tile">
                <span className="tile-val font-mono">{product.dimensions}</span>
                <span className="tile-label">габариты (Ш × Г × В)</span>
              </div>

              <div className="pdp-metric-tile">
                <span className="tile-val font-mono">{product.warranty || '1 год'}</span>
                <span className="tile-label">заводская гарантия</span>
              </div>
            </div>

            {/* Price Box */}
            <div className="pdp-price-box">
              <div className="pdp-price font-mono">{formatPrice(product.priceRub)}</div>
              <div className="pdp-price-sub">Комплектация и доставка — в расчёте до подтверждения заказа</div>
            </div>

            {/* Primary Action Button */}
            <div className="pdp-action-group">
              <button 
                type="button" 
                className="btn btn-primary pdp-btn-order"
                onClick={() => onOpenQuote(`Заявка на ${product.name}`)}
              >
                <span>Рассчитать с доставкой</span>
                <ArrowRight size={18} strokeWidth={2} />
              </button>

              <div className="pdp-secondary-actions">
                <button 
                  type="button" 
                  className={`pdp-text-btn ${isCompared ? 'active' : ''}`}
                  onClick={handleCompareClick}
                  aria-pressed={isCompared}
                >
                  <BarChart2 size={16} strokeWidth={2} />
                  <span>{isCompared ? 'В сравнении' : 'Сравнить'}</span>
                </button>

                <button 
                  type="button" 
                  className={`pdp-text-btn ${isFavorite ? 'active' : ''}`}
                  onClick={handleFavoriteClick}
                  aria-pressed={isFavorite}
                >
                  <Heart size={16} strokeWidth={2} fill={isFavorite ? 'currentColor' : 'none'} />
                  <span>{isFavorite ? 'В избранном' : 'В избранное'}</span>
                </button>

                {product.avitoUrl && (
                  <a 
                    href={product.avitoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pdp-text-btn"
                  >
                    <span>На Авито</span>
                    <ArrowUpRight size={15} strokeWidth={2} />
                  </a>
                )}
              </div>
            </div>

            {product.description && (
              <p className="pdp-description">{product.description}</p>
            )}

            {/* Checkpoints */}
            <div className="pdp-checkpoints">
              <div className="chk-item">
                <Check size={16} strokeWidth={2.5} className="chk-icon" />
                <span>Осмотр и проверка: {CONTACT_CONFIG.address} ({CONTACT_CONFIG.metro})</span>
              </div>
              <div className="chk-item">
                <Check size={16} strokeWidth={2.5} className="chk-icon" />
                <span>Отправка по всей России транспортными компаниями или самовывоз</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section: Specifications & Guarantee */}
      <section className="pdp-specs-section">
        <div className="container">
          <div className="pdp-tabs-nav" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'specs'}
              className={`pdp-tab-trigger ${activeTab === 'specs' ? 'active' : ''}`}
              onClick={() => setActiveTab('specs')}
            >
              Характеристики
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'delivery'}
              className={`pdp-tab-trigger ${activeTab === 'delivery' ? 'active' : ''}`}
              onClick={() => setActiveTab('delivery')}
            >
              Доставка и гарантия
            </button>
          </div>

          {activeTab === 'specs' ? (
            <div className="pdp-specs-block">
              <h2 className="specs-section-title">Нагрузка. Размеры. Подключение.</h2>

              <div className="specs-layout">
                {/* Left Table */}
                <div className="specs-table-wrap">
                  <table className="specs-table">
                    <tbody>
                      {product.specs?.map((spec, i) => (
                        <tr key={i}>
                          <td className="spec-label">{spec.label}</td>
                          <td className="spec-val font-mono">{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="specs-disclaimer font-mono">
                    Точность данных — по паспорту завода. Гарантия действует с момента отгрузки.
                  </p>
                </div>

                {/* Right Dark Widget */}
                <div className="pdp-dark-widget">
                  <h3 className="widget-title">
                    {isShockFreezer ? 'Планируйте загрузку на смену' : 'Режим непрерывной работы'}
                  </h3>

                  {isShockFreezer ? (
                    <>
                      <div className="widget-cycle">
                        <span className="cycle-type font-mono">ЗАМОРОЗКА</span>
                        <div className="cycle-temp font-mono">+20 → −18 °C</div>
                        <div className="cycle-time font-mono">{product.cycleFreeze || '24 кг за 75 минут'}</div>
                      </div>

                      <div className="widget-cycle" style={{ marginTop: '20px' }}>
                        <span className="cycle-type font-mono">ОХЛАЖДЕНИЕ</span>
                        <div className="cycle-temp font-mono">+90 → +3 °C</div>
                        <div className="cycle-time font-mono">{product.cycleCool || '55 минут'}</div>
                      </div>

                      <p className="widget-note">
                        Автоматическая оттайка горячим газом за 10 минут между рабочими циклами.
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="widget-cycle">
                        <span className="cycle-type font-mono">УДЕРЖАНИЕ ТЕМПЕРАТУРЫ</span>
                        <div className="cycle-temp font-mono">{product.tempRange}</div>
                        <div className="cycle-time font-mono">Равномерный статический / вентилируемый обдув</div>
                      </div>

                      <div className="widget-cycle" style={{ marginTop: '20px' }}>
                        <span className="cycle-type font-mono">ЭНЕРГОПОТРЕБЛЕНИЕ</span>
                        <div className="cycle-temp font-mono">{product.power}</div>
                        <div className="cycle-time font-mono">Экономичный режим при постоянной загрузке</div>
                      </div>

                      <p className="widget-note">
                        Цельнозаливной корпус из пенополиуретана снижает потери холода.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="pdp-specs-block">
              <h2 className="specs-section-title">Условия доставки и сервисный регламент</h2>
              <div className="delivery-info-grid">
                <div className="delivery-card">
                  <h4>Доставка по всей РФ</h4>
                  <p>Отправляем через проверенные ТК («Деловые Линии», «ПЭК», «Байкал Сервис») с обязательным страхованием и жесткой деревянной обрешеткой.</p>
                </div>
                <div className="delivery-card">
                  <h4>Самовывоз со склада в СПб</h4>
                  <p>Возможен самовывоз со склада в Санкт-Петербурге. Поможем с погрузкой на ваш грузовой транспорт или фургон.</p>
                </div>
                <div className="delivery-card">
                  <h4>Сервис и запчасти</h4>
                  <p>В наличии компрессоры, вентиляторы, термодатчики, уплотнители и платы управления. Собственный сервисный инженер на связи.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3 Value Cards */}
      <section className="pdp-trust-cards-section">
        <div className="container">
          <h2 className="section-title">Понятная стоимость. Доступный сервис.</h2>

          <div className="pdp-trust-grid">
            <div className="pdp-trust-card">
              <span className="trust-eyebrow font-mono">ДОСТАВКА</span>
              <h3 className="trust-card-title">Доставка с расчётом</h3>
              <p>Уточним стоимость и сроки доставки до вашего адреса. Согласуем отправку до подтверждения заказа.</p>
            </div>

            <div className="pdp-trust-card">
              <span className="trust-eyebrow font-mono">ГАРАНТИЯ</span>
              <h3 className="trust-card-title">Детали в наличии</h3>
              <p>Гарантия производителя — 1 год. Комплектующие для регулярного обслуживания на складе.</p>
            </div>

            <div className="pdp-trust-card">
              <span className="trust-eyebrow font-mono">ОСМОТР</span>
              <h3 className="trust-card-title">Осмотр перед покупкой</h3>
              <p>Посмотрите оборудование в Петербурге. Согласуем время и покажем нужное в реальной работе.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="pdp-bottom-cta">
        <div className="container">
          <div className="pdp-cta-card">
            <div className="cta-left">
              <span className="section-eyebrow font-mono">ПОЛНАЯ СТОИМОСТЬ ДО ЗАКАЗА</span>
              <h2 className="cta-title">Рассчитайте полную стоимость до покупки.</h2>
              <p className="cta-sub">Уточним загрузку, проверим подключение и учтём доставку.</p>
            </div>

            <div className="cta-right">
              <button 
                type="button" 
                className="btn btn-primary"
                onClick={() => onOpenQuote(`Расчёт полной стоимости: ${product.name}`)}
              >
                <span>Получить расчёт</span>
                <ArrowRight size={18} strokeWidth={2} />
              </button>
              <span className="cta-hours font-mono">Ежедневно, 10:00–20:00</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
