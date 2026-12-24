import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Gift, Minus, Plus, RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { Badge, Button } from '../common';
import PriceBreakdownCard from './PriceBreakdownCard';
import './BuilderSummarySidebar.css';

/**
 * Sticky Selected Items Summary & Live Price Calculator sidebar.
 */
export default function BuilderSummarySidebar({
  currentStep,
  selectedBox,
  selectedSize,
  selectedProducts,
  packaging,
  totalItemsCount,
  priceBreakdown,
  couponCode,
  onApplyCoupon,
  onClearCoupon,
  onUpdateQty,
  onRemoveProduct,
  onPrevStep,
  onNextStep,
  onResetBuilder,
}) {
  return (
    <aside className="builder-summary-card" aria-label="Selected Gift Box Summary">
      <div className="summary-header">
        <h2 className="summary-title">Live Price &amp; Summary</h2>
        <Badge variant="rosewood">
          {totalItemsCount}/{selectedSize.maxItems} items
        </Badge>
      </div>

      {/* Selected Box Preview */}
      <div className="summary-box-row">
        <img
          src={selectedBox.image}
          alt={selectedBox.name}
          className="summary-box-thumb"
        />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>
            {selectedBox.name}
          </div>
          <div className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
            {selectedSize.name} · {formatCurrency(priceBreakdown.boxPrice)}
          </div>
          {packaging && (
            <div className="summary-wrap-pill">
              <span
                className="summary-ribbon-dot"
                style={{ backgroundColor: packaging.ribbonHex }}
              />
              <span>{packaging.wrappingPaperName}</span>
            </div>
          )}
        </div>
      </div>

      {/* Selected Products List */}
      <div>
        <div
          style={{
            fontSize: 'var(--text-xs)',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--color-gold)',
            marginBottom: '0.6rem',
          }}
        >
          Selected Gifts ({totalItemsCount})
        </div>

        {selectedProducts.length === 0 ? (
          <div
            className="text-muted"
            style={{
              fontSize: 'var(--text-xs)',
              padding: '0.9rem',
              borderRadius: 'var(--radius-md)',
              border: '1px dashed var(--color-border-strong)',
              textAlign: 'center',
            }}
          >
            No gifts added yet. Proceed to Step 2 to fill your box.
          </div>
        ) : (
          <div className="summary-items-list">
            <AnimatePresence initial={false}>
              {selectedProducts.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                  className="summary-item-row"
                >
                  <div className="summary-item-info">
                    <div className="summary-item-name">{item.name}</div>
                    <div className="text-muted">
                      {formatCurrency(item.price)} × {item.quantity} ={' '}
                      <strong>{formatCurrency(item.price * item.quantity)}</strong>
                    </div>
                  </div>

                  <div className="mini-qty-controls">
                    <button
                      type="button"
                      className="mini-qty-btn"
                      aria-label={`Decrease ${item.name}`}
                      onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                    >
                      <Minus size={11} />
                    </button>
                    <span style={{ minWidth: '14px', textAlign: 'center', fontWeight: 600 }}>
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="mini-qty-btn"
                      aria-label={`Increase ${item.name}`}
                      onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                    >
                      <Plus size={11} />
                    </button>
                    <button
                      type="button"
                      className="mini-qty-btn"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => onRemoveProduct(item.id)}
                      style={{ color: 'var(--color-danger)' }}
                    >
                      <Trash2 size={11} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Live Price Breakdown */}
      <PriceBreakdownCard
        priceBreakdown={priceBreakdown}
        couponCode={couponCode}
        onApplyCoupon={onApplyCoupon}
        onClearCoupon={onClearCoupon}
        showItemizedProducts={false}
        showCouponControls={true}
      />

      {/* Navigation Buttons */}
      <div className="summary-nav-actions">
        {currentStep > 1 && (
          <Button
            variant="outline"
            size="md"
            leftIcon={<ArrowLeft size={15} />}
            onClick={onPrevStep}
          >
            Back
          </Button>
        )}
        {currentStep < 6 && (
          <Button
            variant="primary"
            size="md"
            fullWidth
            rightIcon={<ArrowRight size={15} />}
            onClick={onNextStep}
          >
            Continue
          </Button>
        )}
      </div>

      <button
        type="button"
        onClick={onResetBuilder}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.35rem',
          fontSize: 'var(--text-xs)',
          color: 'var(--color-text-muted)',
          marginTop: '0.15rem',
        }}
      >
        <RotateCcw size={12} />
        <span>Start a fresh box</span>
      </button>

      {currentStep === 6 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: 'var(--text-xs)',
            color: 'var(--color-gold)',
            justifyContent: 'center',
          }}
        >
          <Sparkles size={13} />
          <Gift size={13} />
          <span>Ready to save to your bag</span>
        </div>
      )}
    </aside>
  );
}
