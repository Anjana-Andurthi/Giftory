import { Edit3, ShoppingBag, Trash2 } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { Badge, Button } from '../common';
import './SavedCustomBoxCard.css';

/**
 * Displays a customized Gift Box saved to Wishlist with Edit & Move to Bag controls.
 */
export default function SavedCustomBoxCard({
  savedBox,
  onMoveToCart,
  onEditInBuilder,
  onRemove,
}) {
  const itemCount = (savedBox.items || []).reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="saved-box-card">
      <div className="saved-box-top">
        <img
          src={savedBox.image}
          alt={savedBox.name}
          className="saved-box-img"
        />
        <div style={{ minWidth: 0, flex: 1 }}>
          <Badge variant="rosewood">Custom Box · {savedBox.size?.name}</Badge>
          <h3
            style={{
              fontFamily: 'var(--font-subheading)',
              fontSize: 'var(--text-base)',
              marginTop: '0.4rem',
            }}
          >
            {savedBox.name}
          </h3>
          <div style={{ fontWeight: 700, color: 'var(--color-primary)', marginTop: '0.25rem' }}>
            {formatCurrency(savedBox.price)}
          </div>
        </div>
      </div>

      <div className="saved-box-body">
        <div>
          <strong>Gifts Inside ({itemCount}):</strong>{' '}
          {(savedBox.items || []).map((i) => `${i.name} (×${i.quantity})`).join(', ')}
        </div>
        <div>
          <strong>Packaging:</strong> {savedBox.packaging?.wrappingPaperName} ·{' '}
          {savedBox.packaging?.ribbonColorName}
        </div>
        {savedBox.greetingCard?.recipientName && (
          <div>
            <strong>Card For:</strong> {savedBox.greetingCard.recipientName}
          </div>
        )}
      </div>

      <div className="saved-box-actions">
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <Button
            variant="primary"
            size="sm"
            leftIcon={<ShoppingBag size={13} />}
            onClick={() => onMoveToCart(savedBox)}
          >
            Add to Bag
          </Button>
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Edit3 size={13} />}
            onClick={() => onEditInBuilder(savedBox)}
          >
            Edit Box
          </Button>
        </div>

        <button
          type="button"
          className="mini-qty-btn"
          aria-label={`Remove saved box ${savedBox.name}`}
          onClick={() => onRemove(savedBox.id)}
          style={{ color: 'var(--color-danger)' }}
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
