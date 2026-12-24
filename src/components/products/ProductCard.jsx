import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import { Badge, Button, Modal } from '../common';
import { formatCurrency } from '../../utils/formatCurrency';
import './ProductCard.css';

/**
 * Reusable editorial ProductCard used across Homepage, Catalogue, and Occasion pages.
 * Displays photograph, title, short description, star rating, original/discounted pricing,
 * discount percentage, Wishlist heart, Add to Cart button, and Quick View modal.
 */
export default function ProductCard({
  product,
  isWishlisted = false,
  onToggleWishlist,
  onQuickAdd,
}) {
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const hasDiscount =
    Boolean(product.originalPrice) && product.originalPrice > product.price;
  const computedDiscount =
    product.discountPercent ||
    (hasDiscount
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0);

  const handleWishlistClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (onToggleWishlist) {
      onToggleWishlist(product);
    }
  };

  const handleOpenQuickView = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsQuickViewOpen(true);
  };

  return (
    <>
      <article className="product-card">
        <div className="product-card-media">
          <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
            <img
              src={product.image}
              alt={product.name}
              className="product-card-img"
              loading="lazy"
            />
          </Link>

          {product.badge && (
            <div className="product-card-badges">
              <Badge
                variant={
                  product.badge === 'Limited Edition' || product.badge === 'Fine Jewellery'
                    ? 'gold'
                    : 'rosewood'
                }
              >
                {product.badge}
              </Badge>
            </div>
          )}

          <button
            type="button"
            className={`product-card-wishlist ${isWishlisted ? 'active' : ''}`.trim()}
            aria-label={
              isWishlisted
                ? `Remove ${product.name} from wishlist`
                : `Save ${product.name} to wishlist`
            }
            onClick={handleWishlistClick}
          >
            <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>

          <button
            type="button"
            className="product-card-quickview-pill"
            aria-label={`Quick view ${product.name}`}
            onClick={handleOpenQuickView}
          >
            <Eye size={14} />
            <span>Quick View</span>
          </button>
        </div>

        <div className="product-card-body">
          <div className="product-card-meta">
            <span className="product-card-category">
              {product.category}
              {product.ageGroupLabel &&
              (product.generation === 'kids' ||
                product.generation === 'all-generations' ||
                product.generation === 'grandparents-elders')
                ? ` · ${product.ageGroupLabel}`
                : ''}
            </span>
            <span className="product-card-rating" aria-label={`Rated ${product.rating.toFixed(1)} out of 5`}>
              <Star size={13} fill="#C69749" color="#C69749" />
              <span>{product.rating.toFixed(1)}</span>
              {product.reviewsCount ? (
                <span className="text-muted" style={{ fontWeight: 400 }}>
                  ({product.reviewsCount})
                </span>
              ) : null}
            </span>
          </div>

          <h3 className="product-card-title">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>

          <p className="product-card-subtitle">{product.shortDescription}</p>

          <div className="product-card-footer">
            <div className="product-card-price-group">
              <span className="product-card-price">{formatCurrency(product.price)}</span>
              {hasDiscount && (
                <>
                  <span className="product-card-original-price">
                    {formatCurrency(product.originalPrice)}
                  </span>
                  {computedDiscount > 0 && (
                    <span className="product-card-discount-pill">
                      {computedDiscount}% OFF
                    </span>
                  )}
                </>
              )}
            </div>

            <div className="product-card-actions-group">
              {onQuickAdd && (
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<ShoppingBag size={14} />}
                  disabled={product.stock <= 0}
                  onClick={() => onQuickAdd(product)}
                >
                  {product.stock <= 0 ? 'Sold Out' : 'Add to Cart'}
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Eye size={14} />}
                onClick={handleOpenQuickView}
              >
                Quick View
              </Button>
            </div>
          </div>
        </div>
      </article>

      <Modal
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        title={product.name}
        subtitle={`${product.category}${product.occasions?.length ? ` · ${product.occasions.join(', ')}` : ''}`}
        footer={
          <div className="quickview-footer-actions">
            <Link to={`/product/${product.id}`} onClick={() => setIsQuickViewOpen(false)}>
              <Button variant="ghost" size="sm">
                Full Product Details
              </Button>
            </Link>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {onToggleWishlist && (
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<Heart size={14} fill={isWishlisted ? 'currentColor' : 'none'} />}
                  onClick={() => onToggleWishlist(product)}
                >
                  {isWishlisted ? 'Saved' : 'Wishlist'}
                </Button>
              )}
              {onQuickAdd && (
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<ShoppingBag size={14} />}
                  disabled={product.stock <= 0}
                  onClick={() => {
                    onQuickAdd(product);
                    setIsQuickViewOpen(false);
                  }}
                >
                  Add to Cart
                </Button>
              )}
            </div>
          </div>
        }
      >
        <div className="quickview-grid">
          <div className="quickview-image-wrap">
            <img src={product.image} alt={product.name} className="quickview-image" />
          </div>
          <div className="quickview-details">
            <div className="quickview-meta-row">
              {product.badge && <Badge variant="rosewood">{product.badge}</Badge>}
              <span className="product-card-rating">
                <Star size={14} fill="#C69749" color="#C69749" />
                {product.rating.toFixed(1)} ({product.reviewsCount || 0} reviews)
              </span>
            </div>

            <div className="quickview-pricing">
              <span className="quickview-price">{formatCurrency(product.price)}</span>
              {hasDiscount && (
                <>
                  <span className="product-card-original-price">
                    {formatCurrency(product.originalPrice)}
                  </span>
                  {computedDiscount > 0 && (
                    <span className="product-card-discount-pill">
                      {computedDiscount}% OFF
                    </span>
                  )}
                </>
              )}
            </div>

            <p className="quickview-desc">{product.description || product.shortDescription}</p>

            {product.highlights?.length > 0 && (
              <ul className="quickview-highlights">
                {product.highlights.slice(0, 3).map((item) => (
                  <li key={item}>
                    <Check size={14} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Modal>
    </>
  );
}
