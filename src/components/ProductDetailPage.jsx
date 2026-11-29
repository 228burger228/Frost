import React, { useState, useEffect } from 'react';
import { ArrowRight, ArrowUpRight, BarChart2, Heart, Check } from 'lucide-react';
import { formatPrice, products } from '../data/products';
import { CONTACT_CONFIG } from '../config/contacts';

export default function ProductDetailPage({ product, onBack, onSelectProduct, onOpenQuote, onToast }) {
  const [activeTab, setActiveTab] = useState('specs'); // specs | delivery
  const [isFavorite, setIsFavorite] = useState(false);
  const [isCompared, setIsCompared] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const galleryImages = product.gallery?.length ? product.gallery : [product.detailImage || product.image];

  // Sibling models in the same lineup (e.g., M2 / M2.5 / M3 / M3.5 / M4 / M4.5)
  const familyVariants = product.familyGroup
    ? products.filter((p) => p.familyGroup === product.familyGroup)
    : [];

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
          <span className="breadcrumb-current">{product.sku} · {product.name}</span>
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
                {product.availabilityText || 'Склад: СПб, ул. Бехтерева, 2'}
              </span>
            </div>
          </div>

          {/* Details Column */}
          <div className="pdp-summary">
            <div className="pdp-meta-top font-mono">
              <span>АРТИКУЛ: {product.sku}</span>
              <span>·</span>
              <span>{product.manufacturer}</span>
            </div>

            <h1 className="pdp-title">{product.name}</h1>
            <p className="pdp-subtitle font-mono">{product.levels || product.dimensions}</p>

            {/* Family Variant Selector (Hurakan style) */}
            {familyVariants.length > 1 && (
              <div className="pdp-variants-block">
                <span className="variants-label font-mono">МОДИФИКАЦИИ ЛИНЕЙКИ:</span>
                <div className="variants-grid">
                  {familyVariants.map((variant) => (
                    <button
                      key={variant.id}
                      type="button"
                      className={`variant-chip font-mono ${variant.id === product.id ? 'active' : ''}`}
                      onClick={() => onSelectProduct && onSelectProduct(variant.id)}
                    >
                      {variant.shortName || variant.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 4 Key Metric Tiles */}
            <div className="pdp-metrics-grid">
              <div className="pdp-metric-tile">
                <span className="tile-val font-mono">{product.tempRange}</span>
                <span className="tile-label">температурный режим</span>
              </div>

              <div className="pdp-metric-tile">
                <span className="tile-val font-mono">{product.cycleFreeze || product.power}</span>
                <span className="tile-label">{isShockFreezer && product.cycleFreeze ? 'заморозка цикла' : 'мощность и питание'}</span>
              </div>

              <div className="pdp-metric-tile">
                <span className="tile-val font-mono">{product.dimensions}</span>
                <span className="tile-label">габариты</span>
              </div>

              <div className="pdp-metric-tile">
                <span className="tile-val font-mono">{product.warranty || 'До 1 года'}</span>
                <span className="tile-label">гарантия и условия</span>
              </div>
            </div>

            {/* Price Box */}
            <div className="pdp-price-box">
              <div className="pdp-price-row">
                <div className="pdp-price font-mono">
                  {formatPrice(product.priceRub)}
                  {product.priceUnit && <span className="pdp-price-unit">{product.priceUnit}</span>}
                </div>
                {product.vatDeductible && (
                  <span className="pdp-vat-pill font-mono">Получите вычет НДС</span>
                )}
              </div>
              <div className="pdp-price-sub">Комплектация и логистика уточняются до подтверждения заказа</div>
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
                    <span>Объявление на Авито</span>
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
                <span>Осмотр и проверка в работе: {CONTACT_CONFIG.address} ({CONTACT_CONFIG.metro})</span>
              </div>
              <div className="chk-item">
                <Check size={16} strokeWidth={2.5} className="chk-icon" />
                <span>Отправка по всей России транспортными компаниями или самовывоз</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section: Modular Specifications (Hurakan Style) */}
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
              Технический паспорт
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

              {product.specGroups ? (
                <div className="spec-groups-grid">
                  <div className="spec-group-card">
                    <h3 className="spec-group-title font-mono">[01] ГАБАРИТЫ И ЗАГРУЗКА</h3>
                    <table className="specs-table">
                      <tbody>
                        {product.specGroups.dimensions.map((s, i) => (
                          <tr key={i}>
                            <td className="spec-label">{s.label}</td>
                            <td className="spec-val font-mono">{s.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="spec-group-card">
                    <h3 className="spec-group-title font-mono">[02] ПРОИЗВОДИТЕЛЬНОСТЬ И РЕЖИМ</h3>
                    <table className="specs-table">
                      <tbody>
                        {product.specGroups.performance.map((s, i) => (
                          <tr key={i}>
                            <td className="spec-label">{s.label}</td>
                            <td className="spec-val font-mono">{s.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="spec-group-card">
                    <h3 className="spec-group-title font-mono">[03] ЭЛЕКТРИКА И ПОДКЛЮЧЕНИЕ</h3>
                    <table className="specs-table">
                      <tbody>
                        {product.specGroups.electrical.map((s, i) => (
                          <tr key={i}>
                            <td className="spec-label">{s.label}</td>
                            <td className="spec-val font-mono">{s.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="spec-group-card">
                    <h3 className="spec-group-title font-mono">[04] ПРОИЗВОДИТЕЛЬ И СЕРВИС</h3>
                    <table className="specs-table">
                      <tbody>
                        {product.specGroups.service.map((s, i) => (
                          <tr key={i}>
                            <td className="spec-label">{s.label}</td>
                            <td className="spec-val font-mono">{s.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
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
                </div>
              )}

              <p className="specs-disclaimer font-mono">
                Данные сверены с паспортом оборудования и актуальным описанием на Авито.
              </p>
            </div>
          ) : (
            <div className="pdp-specs-block">
              <h2 className="specs-section-title">Условия доставки и сервисный регламент</h2>
              <div className="delivery-info-grid">
                <div className="delivery-card">
                  <h4>Доставка по всей РФ</h4>
                  <p>Отправляем через проверенные транспортные компании в заводской упаковке / жесткой обрешетке. По ряду салат-баров и ванн действует бесплатная доставка по России.</p>
                </div>
                <div className="delivery-card">
                  <h4>Самовывоз со склада в СПб</h4>
                  <p>Адрес: {CONTACT_CONFIG.address} ({CONTACT_CONFIG.metro}). Работаем ежедневно с 10:00 до 20:00 без выходных.</p>
                </div>
                <div className="delivery-card">
                  <h4>Гарантия и запчасти</h4>
                  <p>Официальная гарантия до 1 года. Комплектующие для оборудования Кобальт и VALEX поддерживаются на складе в РФ.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="pdp-bottom-cta">
        <div className="container">
          <div className="pdp-cta-card">
            <div className="cta-left">
              <span className="section-eyebrow font-mono">ПОЛНАЯ СТОИМОСТЬ ДО ЗАКАЗА</span>
              <h2 className="cta-title">Рассчитайте полную стоимость до покупки.</h2>
              <p className="cta-sub">Уточним загрузку, проверим подключение 220/380 В и учтём доставку до вашего адреса.</p>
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
              <span className="cta-hours font-mono">{CONTACT_CONFIG.workHours}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
