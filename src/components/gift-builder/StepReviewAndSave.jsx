import { Link } from 'react-router-dom';
import { CheckCircle2, Edit3, Gift, Heart, Palette, PenTool, ShoppingBag, Sparkles } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { Badge, Button, Card } from '../common';
import GreetingCardEditor from '../greeting-card/GreetingCardEditor';
import GreetingCardPreview from '../greeting-card/GreetingCardPreview';
import LivePackagingPreview from '../packaging/LivePackagingPreview';
import PackagingSelector from '../packaging/PackagingSelector';
import PriceBreakdownCard from './PriceBreakdownCard';

/**
 * Step 3: Custom Packaging Studio embedded directly inside Gift Box Builder.
 */
export function StepPackagingPanel({
  selectedBox,
  selectedSize,
  packaging,
  onUpdatePackaging,
}) {
  return (
    <div className="step-block">
      <div>
        <Badge variant="gold" icon={<Palette size={12} />}>
          Step 3 · Custom Packaging Studio
        </Badge>
        <h2 className="step-section-title" style={{ marginTop: '0.6rem' }}>
          Style Your Wrapping Paper, Ribbon &amp; Seal
        </h2>
        <p className="step-section-subtitle">
          Every choice updates your live visual gift-box mockup and price breakdown in real time.
        </p>

        <div style={{ marginBottom: '1.75rem' }}>
          <LivePackagingPreview
            selectedBox={selectedBox}
            selectedSize={selectedSize}
            packaging={packaging}
          />
        </div>

        <PackagingSelector
          packaging={packaging}
          selectedBox={selectedBox}
          onUpdatePackaging={onUpdatePackaging}
          showBoxSelector={false}
        />
      </div>
    </div>
  );
}

/**
 * Step 4: Personalized Message Preview & Greeting Card Editor embedded in Builder.
 */
export function StepGreetingCardPanel({ greetingCard, onUpdateCard }) {
  return (
    <div className="step-block">
      <div>
        <Badge variant="gold" icon={<PenTool size={12} />}>
          Step 4 · Greeting Card Personalization
        </Badge>
        <h2 className="step-section-title" style={{ marginTop: '0.6rem' }}>
          Compose &amp; Preview Your Keepsake Card
        </h2>
        <p className="step-section-subtitle">
          Select card stock, typography, and ink color—your keepsake card updates live below.
        </p>

        <div style={{ marginBottom: '1.75rem' }}>
          <GreetingCardPreview greetingCard={greetingCard} />
        </div>

        <GreetingCardEditor
          greetingCard={greetingCard}
          onUpdateCard={onUpdateCard}
        />
      </div>
    </div>
  );
}

/**
 * Step 5: Complete Final Gift Preview including visual packaging, card preview, and itemized invoice.
 */
export function StepFinalPreviewPanel({
  selectedBox,
  selectedSize,
  selectedProducts,
  packaging,
  greetingCard,
  priceBreakdown,
  couponCode,
  onApplyCoupon,
  onClearCoupon,
  onJumpToStep,
}) {
  return (
    <div className="step-block">
      <div>
        <Badge variant="rosewood" icon={<Sparkles size={12} />}>
          Step 5 · Final Preview
        </Badge>
        <h2 className="step-section-title" style={{ marginTop: '0.6rem' }}>
          Review Your Bespoke Gift Box
        </h2>
        <p className="step-section-subtitle">
          Inspect your curated objects, custom packaging mockup, greeting card preview, and final invoice.
        </p>

        <div className="ds-stack">
          <Card
            variant="ivory"
            header={
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong>1. Gift Box &amp; Proportions</strong>
                <Button variant="ghost" size="sm" leftIcon={<Edit3 size={13} />} onClick={() => onJumpToStep(1)}>
                  Edit Box
                </Button>
              </div>
            }
          >
            <p>
              <strong>{selectedBox.name}</strong> ({selectedSize.name} · {selectedSize.dimensions}) —{' '}
              <strong>{formatCurrency(priceBreakdown.boxPrice)}</strong>
            </p>
          </Card>

          <Card
            variant="ivory"
            header={
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong>2. Curated Gifts ({selectedProducts.reduce((s, i) => s + i.quantity, 0)})</strong>
                <Button variant="ghost" size="sm" leftIcon={<Edit3 size={13} />} onClick={() => onJumpToStep(2)}>
                  Edit Gifts
                </Button>
              </div>
            }
          >
            {selectedProducts.length === 0 ? (
              <p className="text-muted">No products selected yet. Return to Step 2 to add gifts.</p>
            ) : (
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {selectedProducts.map((item) => (
                  <li
                    key={item.id}
                    style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)' }}
                  >
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <strong>{formatCurrency(item.price * item.quantity)}</strong>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card
            variant="ivory"
            header={
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong>3. Packaging Presentation</strong>
                <Button variant="ghost" size="sm" leftIcon={<Edit3 size={13} />} onClick={() => onJumpToStep(3)}>
                  Edit Packaging
                </Button>
              </div>
            }
          >
            <LivePackagingPreview
              selectedBox={selectedBox}
              selectedSize={selectedSize}
              packaging={packaging}
            />
          </Card>

          <Card
            variant="ivory"
            header={
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong>4. Personalized Greeting Card</strong>
                <Button variant="ghost" size="sm" leftIcon={<Edit3 size={13} />} onClick={() => onJumpToStep(4)}>
                  Edit Card
                </Button>
              </div>
            }
          >
            <GreetingCardPreview greetingCard={greetingCard} />
          </Card>

          <Card
            variant="ivory"
            header={<strong>Complete Price Breakdown</strong>}
          >
            <PriceBreakdownCard
              priceBreakdown={priceBreakdown}
              couponCode={couponCode}
              onApplyCoupon={onApplyCoupon}
              onClearCoupon={onClearCoupon}
              showItemizedProducts={true}
              showCouponControls={true}
            />
          </Card>
        </div>
      </div>
    </div>
  );
}

/**
 * Step 6: Save Customized Gift Box to Shopping Bag.
 */
export function StepAddToCartPanel({
  selectedProducts,
  editingCartItemId,
  savedCustomBoxId,
  onSaveToCart,
  onSaveToWishlist,
  onStartAnother,
}) {
  const canSave = selectedProducts.length > 0;

  return (
    <Card variant="ivory" elevated>
      <div style={{ textAlign: 'center', paddingBlock: '1.5rem' }}>
        <div
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '999px',
            backgroundColor: 'var(--color-primary-tint)',
            color: 'var(--color-primary)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem',
          }}
        >
          {savedCustomBoxId ? <CheckCircle2 size={28} /> : <Gift size={28} />}
        </div>

        <h2 className="step-section-title">
          {savedCustomBoxId
            ? 'Your Bespoke Gift Box Is Saved!'
            : editingCartItemId
            ? 'Update Your Customized Gift Box'
            : 'Save or Add Your Customized Box'}
        </h2>

        <p
          className="step-section-subtitle"
          style={{ maxWidth: '480px', marginInline: 'auto', marginTop: '0.5rem' }}
        >
          {savedCustomBoxId
            ? 'All box selections, gift quantities, packaging choices, and card details are preserved.'
            : canSave
            ? 'Add this customized gift box straight to your bag, or save it to your Wishlist to refine later.'
            : 'Please select at least 1 gift product in Step 2 before saving or adding this custom box.'}
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          {!savedCustomBoxId ? (
            <>
              <Button
                variant="primary"
                size="lg"
                disabled={!canSave}
                leftIcon={<ShoppingBag size={18} />}
                onClick={onSaveToCart}
              >
                {editingCartItemId ? 'Save Updated Box to Bag' : 'Add Custom Box to Bag'}
              </Button>
              {onSaveToWishlist && (
                <Button
                  variant="outline"
                  size="lg"
                  disabled={!canSave}
                  leftIcon={<Heart size={18} />}
                  onClick={onSaveToWishlist}
                >
                  Save Box to Wishlist
                </Button>
              )}
            </>
          ) : (
            <>
              <Link to="/cart">
                <Button variant="primary" size="lg" leftIcon={<ShoppingBag size={18} />}>
                  View Shopping Bag
                </Button>
              </Link>
              <Link to="/wishlist">
                <Button variant="outline" size="lg" leftIcon={<Heart size={18} />}>
                  View Wishlist
                </Button>
              </Link>
              <Button variant="ghost" size="lg" onClick={onStartAnother}>
                Build Another Gift Box
              </Button>
            </>
          )}
        </div>
      </div>
    </Card>
  );
}
