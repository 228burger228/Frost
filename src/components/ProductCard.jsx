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

  return (
    <article className="product-card">
      {/* Media Header */}
      <div 
        className="product-card-media"
        onClick={() => onSelectProduct(product.id)}
        role="button"
        tabIndex={0}
        aria-label={`Открыть характеристики товара ${product.name}`}
      >
        {product.badge && (
          <span className="product-card-badge font-mono">{product.badge}</span>
        )}

        <button
          type="button"
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavoriteClick}
          aria-label={isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
          aria-pressed={isFavorite}
        >
          <Heart size={17} strokeWidth={2} fill={isFavorite ? '#24362D' : 'none'} color="#24362D" />
        </button>

        <img 
          src={product.image} 
          alt={product.name} 
          className="product-card-img"
          width="340"
          height="240"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Info Body */}
      <div className="product-card-body">
        <h3 
          className="product-card-title"
          onClick={() => onSelectProduct(product.id)}
          role="button"
          tabIndex={0}
        >
          {product.name}
        </h3>

        <div className="product-card-specs font-mono">
          <p>{product.dimensions}</p>
          <p>{product.power || product.capacity || product.levels}</p>
        </div>

        <div className="product-card-footer">
          <div className="product-card-price font-mono">
            {formatPrice(product.priceRub)}
          </div>

          <button
            type="button"
            className="btn btn-card-action"
            onClick={() => onOpenQuote(`Заявка на ${product.name}`)}
          >
            <span>Рассчитать с доставкой</span>
            <ArrowRight size={15} strokeWidth={2} />
          </button>
        </div>
      </div>
    </article>
  );
}
