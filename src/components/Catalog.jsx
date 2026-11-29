import React, { useState, useMemo } from 'react';
import { ArrowRight, Search, RotateCcw } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from './ProductCard';

export default function Catalog({ onSelectProduct, onOpenQuote, onToast }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [voltageFilter, setVoltageFilter] = useState('all'); // 'all' | '220 В' | '380 В'
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('default');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    let list = products.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (voltageFilter !== 'all' && p.voltage !== voltageFilter) return false;
      if (onlyInStock && p.availability !== 'in-stock') return false;
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.dimensions} ${p.manufacturer} ${p.levels || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortOrder === 'price-asc') {
      list.sort((a, b) => (a.priceRub || 0) - (b.priceRub || 0));
    } else if (sortOrder === 'price-desc') {
      list.sort((a, b) => (b.priceRub || 0) - (a.priceRub || 0));
    }

    return list;
  }, [activeCategory, voltageFilter, onlyInStock, searchQuery, sortOrder]);

  const hasActiveFilters = activeCategory !== 'all' || voltageFilter !== 'all' || onlyInStock || searchQuery.trim() !== '';

  const resetFilters = () => {
    setActiveCategory('all');
    setVoltageFilter('all');
    setOnlyInStock(false);
    setSearchQuery('');
    setSortOrder('default');
  };

  return (
    <section id="catalog" className="catalog-section" aria-labelledby="catalog-heading">
      <div className="container">
        {/* Header */}
        <div className="catalog-header">
          <div className="catalog-header-left">
            <span className="section-eyebrow font-mono">[01] КАТАЛОГ ОБОРУДОВАНИЯ · {products.length} МОДЕЛИ</span>
            <h2 id="catalog-heading" className="section-title">Платите за нужную производительность</h2>
          </div>

          <div className="catalog-header-right">
            <p>Полный ассортимент оборудования Кобальт и VALEX. Склад в Санкт-Петербурге на ул. Бехтерева, 2, доставка по РФ.</p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="catalog-controls">
          <div className="category-tabs" role="tablist" aria-label="Категории оборудования">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span>{cat.label}</span>
                <span className="tab-count font-mono">({cat.count})</span>
              </button>
            ))}
          </div>

          <div className="catalog-sort">
            <label htmlFor="sort-select" className="sort-label font-mono">Сортировка:</label>
            <select
              id="sort-select"
              className="sort-select font-mono"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="default">По умолчанию</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
            </select>
          </div>
        </div>

        {/* Parametric Filter Bar (Search + Voltage + Stock) */}
        <div className="catalog-filter-bar">
          <div className="filter-search-wrap">
            <Search size={16} strokeWidth={2} className="filter-search-icon" aria-hidden="true" />
            <input
              type="search"
              className="filter-search-input"
              placeholder="Поиск по модели, размеру (800, 1205) или артикулу..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Поиск по каталогу"
            />
          </div>

          <div className="filter-pills-group">
            <div className="voltage-pills" role="group" aria-label="Напряжение сети">
              <span className="filter-group-label font-mono">Сеть:</span>
              {['all', '220 В', '380 В'].map((v) => (
                <button
                  key={v}
                  type="button"
                  className={`filter-pill font-mono ${voltageFilter === v ? 'active' : ''}`}
                  onClick={() => setVoltageFilter(v)}
                >
                  {v === 'all' ? 'Любая' : v}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`filter-pill stock-toggle font-mono ${onlyInStock ? 'active' : ''}`}
              onClick={() => setOnlyInStock(!onlyInStock)}
              aria-pressed={onlyInStock}
            >
              <span className="pill-dot" aria-hidden="true"></span>
              <span>В наличии</span>
            </button>

            <span className="catalog-count-label font-mono">
              Показано {filteredProducts.length} из {products.length}
            </span>
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="product-list">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onOpenQuote={onOpenQuote}
                onToast={onToast}
              />
            ))}
          </div>
        ) : (
          <div className="catalog-empty-state">
            <p className="empty-title">По выбранным параметрам модели не найдены</p>
            <p className="empty-sub">Сбросьте фильтры или запросите изготовление по вашим размерам.</p>
            <div className="empty-actions">
              <button type="button" className="btn btn-secondary" onClick={resetFilters}>
                <RotateCcw size={16} strokeWidth={2} />
                <span>Сбросить фильтры</span>
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onOpenQuote('Индивидуальный подбор по параметрам')}
              >
                <span>Подобрать с инженером</span>
                <ArrowRight size={16} strokeWidth={2} />
              </button>
            </div>
          </div>
        )}

        {hasActiveFilters && filteredProducts.length > 0 && (
          <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'flex-end' }}>
            <button type="button" className="reset-inline-btn font-mono" onClick={resetFilters}>
              <RotateCcw size={13} strokeWidth={2} />
              <span>Сбросить фильтры</span>
            </button>
          </div>
        )}

        {/* Bottom Banner */}
        <div className="catalog-bottom-banner">
          <div className="banner-text">
            <strong>Нужен нестандартный размер под вашу линию раздачи?</strong>
            <span> Изготовим встраиваемый салат-бар или витрину по вашим габаритам.</span>
          </div>
          <button
            type="button"
            className="btn btn-secondary banner-cta"
            onClick={() => onOpenQuote('Индивидуальный подбор оборудования')}
          >
            <span>Запросить подбор</span>
            <ArrowRight size={16} strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}
