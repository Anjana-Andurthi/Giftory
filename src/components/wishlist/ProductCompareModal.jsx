import { ShoppingBag, Star } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { Badge, Button, Modal } from '../common';
import './ProductCompareModal.css';

/**
 * Side-by-side comparison matrix for 2-3 selected wishlist gifts.
 */
export default function ProductCompareModal({
  isOpen,
  onClose,
  products = [],
  onAddToCart,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Compare Selected Gifts"
      subtitle={`Side-by-side comparison of ${products.length} curated items`}
      footer={
        <Button variant="primary" onClick={onClose}>
          Done Comparing
        </Button>
      }
    >
      <div className="compare-table-wrap">
        <table className="compare-table">
          <tbody>
            <tr>
              <th>Gift</th>
              {products.map((item) => (
                <td key={item.id}>
                  <div className="compare-product-head">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="compare-product-img"
                    />
                    <strong style={{ fontFamily: 'var(--font-subheading)' }}>
                      {item.name}
                    </strong>
                  </div>
                </td>
              ))}
            </tr>

            <tr>
              <th>Price</th>
              {products.map((item) => (
                <td key={item.id}>
                  <strong style={{ color: 'var(--color-primary)' }}>
                    {formatCurrency(item.price)}
                  </strong>
                  {item.discountPercent ? (
                    <div className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                      {item.discountPercent}% OFF
                    </div>
                  ) : null}
                </td>
              ))}
            </tr>

            <tr>
              <th>Category</th>
              {products.map((item) => (
                <td key={item.id}>{item.category}</td>
              ))}
            </tr>

            <tr>
              <th>Rating</th>
              {products.map((item) => (
                <td key={item.id}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Star size={13} fill="#B69A70" color="#B69A70" />
                    {item.rating.toFixed(1)} ({item.reviewsCount || 0})
                  </span>
                </td>
              ))}
            </tr>

            <tr>
              <th>Occasions</th>
              {products.map((item) => (
                <td key={item.id}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                    {(item.occasions || []).map((occ) => (
                      <Badge key={occ} variant="blush">
                        {occ}
                      </Badge>
                    ))}
                  </div>
                </td>
              ))}
            </tr>

            <tr>
              <th>Availability</th>
              {products.map((item) => (
                <td key={item.id}>
                  <Badge variant={item.stock > 5 ? 'success' : 'warning'}>
                    {item.stock > 0 ? `${item.stock} in stock` : 'Out of stock'}
                  </Badge>
                </td>
              ))}
            </tr>

            <tr>
              <th>Action</th>
              {products.map((item) => (
                <td key={item.id}>
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<ShoppingBag size={13} />}
                    onClick={() => onAddToCart(item)}
                  >
                    Add to Bag
                  </Button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </Modal>
  );
}
