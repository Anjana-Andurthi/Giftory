import { useState } from 'react';
import { Tag, X } from 'lucide-react';
import { COUPON_CODES } from '../../utils/priceCalculator';
import { formatCurrency } from '../../utils/formatCurrency';
import { Button } from '../common';
import './PriceBreakdownCard.css';

/**
 * Reusable Live Price Calculator breakdown panel displaying box price,
 * individual product lines, packaging charges, coupon input, discount,
 * subtotal, and final total.
 */
export default function PriceBreakdownCard({
  priceBreakdown,
  couponCode = '',
  onApplyCoupon,
  onClearCoupon,
  showItemizedProducts = true,
  showCouponControls = true,
}) {
  const [draftCode, setDraftCode] = useState(couponCode);

  const handleSubmitCoupon = (event) => {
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

  const handleRemoveCoupon = () => {
    setDraftCode('');
    if (onClearCoupon) {
      onClearCoupon();
    }
  };

  return (
    <div className="price-breakdown">
      <div className="price-lines">
        {/* Gift Box Price */}
        <div className="price-line-row">
          <span>
            Gift Box ({formatCurrency(priceBreakdown.boxBasePrice)}
            {priceBreakdown.sizeAddonPrice > 0
              ? ` + ${formatCurrency(priceBreakdown.sizeAddonPrice)} size`
              : ''}
            )
          </span>
          <span>{formatCurrency(priceBreakdown.boxPrice)}</span>
        </div>

        {/* Products Subtotal + Itemized Lines */}
        <div className="price-line-row">
          <span>Products ({priceBreakdown.totalItemsCount} items)</span>
          <span>{formatCurrency(priceBreakdown.productsTotal)}</span>
        </div>

        {showItemizedProducts && priceBreakdown.lineItems.length > 0 && (
          <div className="price-line-sublist">
            {priceBreakdown.lineItems.map((item) => (
              <div key={item.id} className="price-line-subrow">
                <span>
                  {item.name} ({formatCurrency(item.unitPrice)} × {item.quantity})
                </span>
                <span>{formatCurrency(item.lineTotal)}</span>
              </div>
            ))}
          </div>
        )}

        {/* Packaging Breakdown */}
        <div className="price-line-row">
          <span>
            Packaging ({formatCurrency(priceBreakdown.wrappingPaperCharge)} wrap +{' '}
            {formatCurrency(priceBreakdown.premiumPackagingCharge)} finish)
          </span>
          <span>{formatCurrency(priceBreakdown.packagingTotal)}</span>
        </div>

        {/* Subtotal */}
        <div className="price-line-row price-subtotal-row">
          <span>Subtotal</span>
          <span>{formatCurrency(priceBreakdown.subtotal)}</span>
        </div>

        {/* Discount */}
        {priceBreakdown.discountAmount > 0 && (
          <div className="price-line-row price-discount-row">
            <span>
              Discount ({priceBreakdown.appliedCoupon?.code})
            </span>
            <span>-{formatCurrency(priceBreakdown.discountAmount)}</span>
          </div>
        )}
      </div>

      {/* Interactive Coupon Box */}
      {showCouponControls && (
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
                  handleSubmitCoupon();
                }
              }}
              aria-label="Coupon code"
            />
            <Button type="button" variant="secondary" size="sm" onClick={handleSubmitCoupon}>
              Apply
            </Button>
          </div>

          <div className="coupon-pills" aria-label="Available sample promo codes">
            {COUPON_CODES.map((c) => {
              const isSelected = couponCode === c.code && priceBreakdown.isCouponValid;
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

          {couponCode && priceBreakdown.couponMessage && (
            <div
              className={`coupon-feedback ${
                priceBreakdown.isCouponValid
                  ? 'coupon-feedback-valid'
                  : 'coupon-feedback-invalid'
              }`}
              role="status"
            >
              <span>{priceBreakdown.couponMessage}</span>
              <button
                type="button"
                onClick={handleRemoveCoupon}
                aria-label="Clear coupon"
                style={{ color: 'var(--color-text-muted)', display: 'inline-flex' }}
              >
                <X size={13} />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Final Total */}
      <div className="price-total-row">
        <span className="price-total-label">Final Total</span>
        <span className="price-total-value">
          {formatCurrency(priceBreakdown.finalTotal)}
        </span>
      </div>
    </div>
  );
}
