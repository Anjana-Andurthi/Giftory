import { useMemo, useState } from 'react';
import { Minus, Plus, Search, Trash2 } from 'lucide-react';
import { useShop } from '../../hooks/useShop';
import { formatCurrency } from '../../utils/formatCurrency';
import { Button, Input } from '../common';
import './StepChooseProducts.css';

/**
 * Step 2: Browse available gifts, add/remove items, and adjust quantities inside the box.
 */
export default function StepChooseProducts({
  products,
  selectedProducts,
  selectedSize,
  totalItemsCount,
  onAddProduct,
  onUpdateQty,
  onRemoveProduct,
}) {
  const { categories } = useShop();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const selectableProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return products.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      if (query) {
        return (
          item.name.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.shortDescription.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [products, activeCategory, searchTerm]);

  const capacityPercent = Math.min(
    100,
    Math.round((totalItemsCount / selectedSize.maxItems) * 100)
  );

  return (
    <div>
      <h2 className="step-section-title">Choose Gifts for Your Box</h2>
      <p className="step-section-subtitle">
        Mix and match artisanal treats, keepsake stationery, and botanical home objects.
      </p>

      {/* Capacity Progress */}
      <div className="step-capacity-bar">
        <div className="capacity-header">
          <span>
            <strong>{selectedSize.name} Box Capacity:</strong> {totalItemsCount} of{' '}
            {selectedSize.maxItems} items selected
          </span>
          <span className="text-muted">
            {Math.max(0, selectedSize.maxItems - totalItemsCount)} slot(s) remaining
          </span>
        </div>
        <div className="capacity-track">
          <div className="capacity-fill" style={{ width: `${capacityPercent}%` }} />
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="step-products-toolbar">
        <div style={{ flex: 1, minWidth: '220px', maxWidth: '380px' }}>
          <Input
            placeholder="Filter gifts by name or material..."
            leftIcon={<Search size={15} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Filter gift builder products"
          />
        </div>
      </div>

      <div className="category-pills-row">
        <button
          type="button"
          className={`cat-pill ${activeCategory === 'all' ? 'active' : ''}`}
          onClick={() => setActiveCategory('all')}
        >
          All Gifts
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`cat-pill ${activeCategory === category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="builder-products-grid">
        {selectableProducts.map((product) => {
          const boxEntry = selectedProducts.find((item) => item.id === product.id);
          const qtyInBox = boxEntry ? boxEntry.quantity : 0;

          return (
            <div
              key={product.id}
              className={`builder-product-card ${qtyInBox > 0 ? 'in-box' : ''}`}
            >
              <div className="builder-product-media">
                <img src={product.image} alt={product.name} loading="lazy" />
                {qtyInBox > 0 && (
                  <span className="builder-product-qty-badge">
                    {qtyInBox} in box
                  </span>
                )}
              </div>

              <div className="builder-product-body">
                <span className="product-card-category">{product.category}</span>
                <h3 className="builder-product-title">{product.name}</h3>
                <p className="box-design-meta">{product.shortDescription}</p>

                <div className="builder-product-actions">
                  <strong>{formatCurrency(product.price)}</strong>

                  {qtyInBox === 0 ? (
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={product.stock <= 0}
                      leftIcon={<Plus size={14} />}
                      onClick={() => onAddProduct(product)}
                    >
                      Add to Box
                    </Button>
                  ) : (
                    <div className="mini-qty-controls">
                      <button
                        type="button"
                        className="mini-qty-btn"
                        aria-label={`Decrease ${product.name} quantity`}
                        onClick={() => onUpdateQty(product.id, qtyInBox - 1)}
                      >
                        <Minus size={13} />
                      </button>
                      <span style={{ minWidth: '20px', textAlign: 'center', fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                        {qtyInBox}
                      </span>
                      <button
                        type="button"
                        className="mini-qty-btn"
                        aria-label={`Increase ${product.name} quantity`}
                        onClick={() => onUpdateQty(product.id, qtyInBox + 1)}
                      >
                        <Plus size={13} />
                      </button>
                      <button
                        type="button"
                        className="mini-qty-btn"
                        aria-label={`Remove ${product.name}`}
                        onClick={() => onRemoveProduct(product.id)}
                        style={{ color: 'var(--color-danger)' }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
