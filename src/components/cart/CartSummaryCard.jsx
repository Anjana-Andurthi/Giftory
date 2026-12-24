import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Heart, ShieldCheck, Tag, Truck, X } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { COUPON_CODES } from '../../utils/priceCalculator';
import { Button } from '../common';
import './CartSummaryCard.css';

/**
 * Editorial Rosewood & Ivory Shopping Bag summary card powered by calculateCartTotals.
 * Includes live coupon application, delivery calculation, security badge,
 * Checkout action, and Move to Wishlist action.
 */
export default function CartSummaryCard({
  cartTotals,
  itemCount = 0,
  couponCode = '',
  onApplyCoupon,
  onClearCoupon,
  onMoveAllToWishlist = null,
  actionButton = null,
}) {
  const [draftCode, setDraftCode] = useState(couponCode);

  const amountRemaining = Math.max(
    0,
    cartTotals.freeShippingThreshold - (cartTotals.itemsSubtotal - cartTotals.discountAmount)
  );
  const shippingProgress = Math.min(
    100,
    Math.round(
      ((cartTotals.itemsSubtotal - cartTotals.discountAmount) /
        cartTotals.freeShippingThreshold) *
        100
    )
  );

  const handleSubmit = (event) => {
    if (event) event.preventDefault();
    if (onApplyCoupon) {
      onApplyCoupon(draftCode);
    }
  };

  const handleQuickApply = (code) => {
    setDraftCode(code);
    if (onApplyCoupon) {
      onApplyCoupon(code);
    }
  };

  const handleClear = () => {
    setDraftCode('');
    if (onClearCoupon) {
      onClearCoupon();
    }
  };

  return (
    <aside className="cart-summary-card" aria-label="Order Price Summary">
      <div className="cart-summary-head">
        <h2 className="cart-summary-heading">Order Summary</h2>
      </div>

      {/* Price Breakdown Lines */}
      <div className="price-lines">
        <div className="price-line-row">
          <span>
            Subtotal {itemCount > 0 ? `(${itemCount} ${itemCount === 1 ? 'Item' : 'Items'})` : ''}
          </span>
          <span className="price-line-val">{formatCurrency(cartTotals.itemsSubtotal)}</span>
        </div>

        {cartTotals.discountAmount > 0 && (
          <div className="price-line-row price-discount-row">
            <span>Promo Discount ({cartTotals.appliedCoupon?.code})</span>
            <span>-{formatCurrency(cartTotals.discountAmount)}</span>
          </div>
        )}

        <div className="price-line-row">
          <span>Delivery Charges</span>
          <span>
            {cartTotals.shippingFee === 0 ? (
              <strong className="cart-delivery-free">Free</strong>
            ) : (
              formatCurrency(cartTotals.shippingFee)
            )}
          </span>
        </div>
      </div>

      {/* Free Delivery Progress Pill */}
      <div className="shipping-progress-box">
        <div className="shipping-progress-label">
          <Truck size={14} aria-hidden="true" />
          {amountRemaining === 0 ? (
            <span>
              Unlocked <strong>Free Delivery</strong> (Orders above ₹{cartTotals.freeShippingThreshold})
            </span>
          ) : (
            <span>
              Add <strong>{formatCurrency(amountRemaining)}</strong> more for free delivery.
            </span>
          )}
        </div>
        <div className="shipping-track">
          <div className="shipping-fill" style={{ width: `${shippingProgress}%` }} />
        </div>
      </div>

      {/* Coupon Form */}
      {onApplyCoupon && (
        <div className="coupon-box">
          <div className="coupon-form">
            <input
              type="text"
              className="coupon-input"
              placeholder="Promo code (e.g. GIFT10)"
              value={draftCode}
              onChange={(e) => setDraftCode(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              aria-label="Bag promo code"
            />
            <Button type="button" variant="secondary" size="sm" onClick={handleSubmit}>
              Apply
            </Button>
          </div>

          <div className="coupon-pills">
            {COUPON_CODES.map((c) => {
              const isSelected = couponCode === c.code && cartTotals.isCouponValid;
              return (
                <button
                  key={c.code}
                  type="button"
                  className={`coupon-sample-btn ${isSelected ? 'active' : ''}`}
                  title={c.description}
                  onClick={() => handleQuickApply(c.code)}
                >
                  <Tag size={10} style={{ display: 'inline', marginRight: '3px' }} />
                  {c.code}
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {couponCode && cartTotals.couponMessage && (
              <motion.div
                initial={{ opacity: 0, y: -4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
                className={`coupon-feedback ${
                  cartTotals.isCouponValid ? 'coupon-feedback-valid' : 'coupon-feedback-invalid'
                }`}
                role="status"
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  {cartTotals.isCouponValid && <CheckCircle2 size={14} />}
                  {cartTotals.couponMessage}
                </span>
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Remove coupon"
                  style={{ color: 'var(--color-text-muted)', display: 'inline-flex' }}
                >
                  <X size={13} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Total Row */}
      <div className="price-total-row">
        <span className="price-total-label">Total</span>
        <span className="price-total-value">
          {formatCurrency(cartTotals.finalTotal)}
        </span>
      </div>

      {/* Secure Checkout Callout */}
      <div className="cart-secure-banner">
        <ShieldCheck size={17} aria-hidden="true" />
        <div>
          <strong>Your gifts are safe with us</strong>
          <span>Secure &amp; Encrypted Checkout</span>
        </div>
      </div>

      {/* Primary Checkout CTA */}
      <div className="cart-summary-cta-stack">
        {actionButton || (
          <Button variant="primary" size="lg" fullWidth rightIcon={<ArrowRight size={17} />}>
            Proceed to Checkout
          </Button>
        )}

        {onMoveAllToWishlist && (
          <>
            <div className="cart-or-divider" aria-hidden="true">
              <span />
              <em>or</em>
              <span />
            </div>

            <button
              type="button"
              className="cart-move-wishlist-btn"
              onClick={onMoveAllToWishlist}
            >
              <Heart size={15} aria-hidden="true" />
              <span>Move to Wishlist</span>
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
