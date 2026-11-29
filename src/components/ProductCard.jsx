import React, { useState } from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { formatPrice } from '../data/products';

export default function ProductCard({ product, onSelectProduct, onOpenQuote, onToast }) {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    const nextState = !isFavorite;
    setIsFavorite(nextState);
    if (onToast) {
      onToast(nextState ? `«${product.name}» добавлен в избранное` : `«${product.name}» удалён из избранного`);
    }
  };

  const isInStock = product.availability === 'in-stock';

  return (
    <article className="product-card">
      {/* Top Bar: Category Pill + Status + Favorite */}
      <div className="product-card-topbar">
        <span className="product-cat-pill font-mono">
          {product.categoryLabel || 'Холодильное'}
        </span>

        <div className="product-topbar-right">
          <span className={`stock-pill font-mono ${isInStock ? 'in-stock' : 'on-request'}`}>
            <span className="stock-dot" aria-hidden="true"></span>
            {isInStock ? 'В наличии' : 'Под заказ'}
          </span>

          <button
            type="button"
            className={`favorite-btn ${isFavorite ? 'active' : ''}`}
            onClick={handleFavoriteClick}
            aria-label={isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
            aria-pressed={isFavorite}
          >
            <Heart size={15} strokeWidth={2} fill={isFavorite ? '#24362D' : 'none'} color="#24362D" />
          </button>
        </div>
      </div>

      {/* Media Box */}
      <div 
        className="product-card-media"
        onClick={() => onSelectProduct(product.id)}
        role="button"
        tabIndex={0}
        aria-label={`Открыть характеристики: ${product.name}`}
      >
        <img 
          src={product.image} 
          alt={product.name} 
          className="product-card-img"
          width="320"
          height="240"
          loading="lazy"
          decoding="async"
        />
        {product.badge && (
          <span className="product-card-badge font-mono">{product.badge}</span>
        )}
      </div>

      {/* Accent divider line (Hurakan style) */}
      <div className="product-card-accent-line" aria-hidden="true"></div>

      {/* Info Body */}
      <div className="product-card-body">
        <div className="product-sku-row font-mono">
          <span>{product.sku}</span>
          <span>·</span>
          <span>{product.manufacturer?.split(' ')[0]}</span>
        </div>

        <h3 
          className="product-card-title"
          onClick={() => onSelectProduct(product.id)}
          role="button"
          tabIndex={0}
        >
          {product.name}
        </h3>

        <div className="product-card-specs font-mono">
          <span>{product.dimensions}</span>
          <span className="spec-sep">•</span>
          <span>{product.power}</span>
        </div>

        <div className="product-card-footer">
          <div className="product-price-wrap">
            <div className="product-card-price font-mono">
              {formatPrice(product.priceRub)}
              {product.priceUnit && <span className="price-unit">{product.priceUnit}</span>}
            </div>
            {product.vatDeductible && (
              <span className="vat-tag font-mono">Вычет НДС</span>
            )}
          </div>

          <div className="product-card-actions">
            <button
              type="button"
              className="btn-card-link"
              onClick={() => onSelectProduct(product.id)}
            >
              <span>Подробнее</span>
              <ArrowRight size={14} strokeWidth={2} />
            </button>
            <button
              type="button"
              className="btn-card-quote font-mono"
              onClick={() => onOpenQuote(`Запрос расчёта: ${product.name}`)}
            >
              Расчёт
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
