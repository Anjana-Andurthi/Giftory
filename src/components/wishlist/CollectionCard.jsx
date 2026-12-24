import { Link } from 'react-router-dom';
import { ShoppingBag, Trash2, X } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { Badge, Button } from '../common';
import './CollectionCard.css';

/**
 * Displays a named Gift Collection organized by Occasion.
 */
export default function CollectionCard({
  collection,
  products,
  onAddAllToCart,
  onRemoveProduct,
  onDeleteCollection,
}) {
  const collectionProducts = collection.productIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const totalValue = collectionProducts.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="collection-box-card">
      <div className="collection-box-header">
        <div>
          <Badge variant="gold">{collection.occasion}</Badge>
          <h3
            style={{
              fontFamily: 'var(--font-subheading)',
              fontSize: 'var(--text-lg)',
              marginTop: '0.45rem',
            }}
          >
            {collection.name}
          </h3>
          <span className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
            {collectionProducts.length} saved gift(s)
          </span>
        </div>

        <button
          type="button"
          className="mini-qty-btn"
          aria-label={`Delete collection ${collection.name}`}
          onClick={() => onDeleteCollection(collection.id)}
          style={{ color: 'var(--color-danger)' }}
        >
          <Trash2 size={14} />
        </button>
      </div>

      {collectionProducts.length === 0 ? (
        <div
          className="text-muted"
          style={{
            fontSize: 'var(--text-xs)',
            padding: '1rem',
            borderRadius: 'var(--radius-md)',
            border: '1px dashed var(--color-border-strong)',
            textAlign: 'center',
          }}
        >
          No items assigned yet. Use “Add to Collection” on any saved gift above.
        </div>
      ) : (
        <div className="collection-box-items">
          {collectionProducts.map((item) => (
            <div key={item.id} className="collection-item-row">
              <div className="collection-item-left">
                <img
                  src={item.image}
                  alt={item.name}
                  className="collection-item-thumb"
                />
                <div style={{ minWidth: 0 }}>
                  <Link
                    to={`/product/${item.id}`}
                    style={{
                      fontWeight: 600,
                      fontSize: 'var(--text-xs)',
                      display: 'block',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {item.name}
                  </Link>
                  <span className="text-muted" style={{ fontSize: '0.72rem' }}>
                    {formatCurrency(item.price)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                aria-label={`Remove ${item.name} from ${collection.name}`}
                onClick={() => onRemoveProduct(collection.id, item.id)}
                style={{ color: 'var(--color-text-muted)', padding: '4px' }}
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="collection-box-footer">
        <div>
          <span className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
            Collection Value:{' '}
          </span>
          <strong style={{ color: 'var(--color-primary)' }}>
            {formatCurrency(totalValue)}
          </strong>
        </div>

        <Button
          variant="outline"
          size="sm"
          disabled={collectionProducts.length === 0}
          leftIcon={<ShoppingBag size={14} />}
          onClick={() => onAddAllToCart(collectionProducts)}
        >
          Add All to Bag
        </Button>
      </div>
    </div>
  );
}
