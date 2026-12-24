import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Edit3, Gift, Heart, Mail, Minus, Package, Plus, Trash2 } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { Button } from '../common';
import './CartItemRow.css';

/**
 * Editorial Shopping Bag item card supporting standard catalog products
 * and bespoke Gift Box Builder entries with Gift Wrapping details,
 * Save for Later, stock badge, quantity stepper, and removal.
 */
export default function CartItemRow({
  item,
  catalogProduct = null,
  onUpdateQty,
  onRemove,
  onSaveForLater,
  onEditCustomBox,
}) {
  const isCustomBox = item.type === 'custom-box';
  const resolvedStock = catalogProduct?.stock ?? item.stock ?? 20;
  const maxStock = Math.max(1, resolvedStock);
  const isOutOfStock = resolvedStock <= 0;

  const originalPrice = item.originalPrice ?? catalogProduct?.originalPrice ?? null;
  const hasDiscount = Boolean(originalPrice) && originalPrice > item.price;
  const discountPercent =
    item.discountPercent ||
    catalogProduct?.discountPercent ||
    (hasDiscount ? Math.round(((originalPrice - item.price) / originalPrice) * 100) : 0);

  const giftSubline = isCustomBox
    ? `Custom Gift Box · ${item.size?.name || 'Bespoke'}`
    : catalogProduct?.category === 'Beauty & Fragrance'
      ? 'Premium packaging · Gift wrapping available'
      : 'Gift wrapping available · Handcrafted card included';

  return (
    <article className="cart-editorial-row">
      {/* Left: Realistic Product Image with Stock Pill */}
      <div className="cart-row-photo-wrap">
        {isCustomBox ? (
          item.image ? (
            <img src={item.image} alt={item.name} className="cart-row-photo" />
          ) : (
            <div className="cart-row-photo cart-row-photo-fallback" aria-hidden="true" />
          )
        ) : (
          <Link to={`/product/${item.id}`} aria-label={`View ${item.name}`}>
            <img
              src={item.image || catalogProduct?.image}
              alt={item.name}
              className="cart-row-photo"
              loading="lazy"
            />
          </Link>
        )}

        <span className={`cart-row-stock-pill ${isOutOfStock ? 'out' : 'in'}`}>
          <span className="cart-row-stock-dot" aria-hidden="true" />
          <span>{isOutOfStock ? 'Out of Stock' : 'In Stock'}</span>
        </span>
      </div>

      {/* Middle-Left: Title, Gift Wrapping & Price */}
      <div className="cart-row-info">
        <h3 className="cart-row-title">
          {isCustomBox ? (
            item.name
          ) : (
            <Link to={`/product/${item.id}`}>{item.name}</Link>
          )}
        </h3>

        <div className="cart-row-gift-note">
          <Gift size={13} aria-hidden="true" />
          <span>{giftSubline}</span>
        </div>

        <div className="cart-row-pricing">
          <span className="cart-row-price">{formatCurrency(item.price)}</span>
          {hasDiscount && (
            <>
              <span className="cart-row-mrp">{formatCurrency(originalPrice)}</span>
              {discountPercent > 0 && (
                <span className="cart-row-discount">{discountPercent}% OFF</span>
              )}
            </>
          )}
          {item.quantity > 1 && (
            <span className="cart-row-subtotal-chip">
              Line total: {formatCurrency(item.price * item.quantity)}
            </span>
          )}
        </div>

        {isCustomBox && (
          <div className="cart-custom-meta">
            <div className="cart-custom-row">
              <Gift size={13} className="cart-meta-icon" />
              <div>
                <strong>Inside Box:</strong>{' '}
                {(item.items || []).map((i) => `${i.name} (×${i.quantity})`).join(', ')}
              </div>
            </div>

            <div className="cart-custom-row">
              <Package size={13} className="cart-meta-icon" />
              <div>
                <strong>Packaging:</strong> {item.packaging?.wrappingPaperName} ·{' '}
                {item.packaging?.ribbonColorName} · {item.packaging?.premiumOptionName}
              </div>
            </div>

            {item.greetingCard?.recipientName && (
              <div className="cart-custom-row">
                <Mail size={13} className="cart-meta-icon" />
                <div>
                  <strong>Greeting Card For:</strong> {item.greetingCard.recipientName}
                </div>
              </div>
            )}

            {onEditCustomBox && (
              <div className="cart-custom-edit-row">
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<Edit3 size={13} />}
                  onClick={() => onEditCustomBox(item)}
                >
                  Edit Custom Box
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Middle-Right: Blush Stepper Control */}
      <div className="cart-row-qty-col">
        <div className="cart-qty-pill" role="group" aria-label={`Quantity controls for ${item.name}`}>
          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            className="cart-qty-btn"
            aria-label={`Decrease ${item.name} quantity`}
            disabled={item.quantity <= 1}
            onClick={() => onUpdateQty(item.id, Math.max(1, item.quantity - 1))}
          >
            <Minus size={13} />
          </motion.button>

          <span className="cart-qty-value" aria-live="polite">
            {item.quantity}
          </span>

          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            className="cart-qty-btn"
            aria-label={`Increase ${item.name} quantity`}
            disabled={item.quantity >= maxStock}
            onClick={() => onUpdateQty(item.id, Math.min(maxStock, item.quantity + 1))}
          >
            <Plus size={13} />
          </motion.button>
        </div>
      </div>

      {/* Far Right: Save for Later & Remove */}
      <div className="cart-row-actions-col">
        {onSaveForLater && (
          <button
            type="button"
            className="cart-action-link"
            onClick={() => onSaveForLater(item)}
          >
            <Heart size={14} aria-hidden="true" />
            <span>Save for Later</span>
          </button>
        )}

        <button
          type="button"
          className="cart-action-link cart-action-remove"
          aria-label={`Remove ${item.name} from bag`}
          onClick={() => onRemove(item.id)}
        >
          <Trash2 size={14} aria-hidden="true" />
          <span>Remove</span>
        </button>
      </div>
    </article>
  );
}
