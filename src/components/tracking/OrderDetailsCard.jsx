import { formatCurrency } from '../../utils/formatCurrency';
import { Badge } from '../common';
import OrderTimeline from './OrderTimeline';
import './OrderDetailsCard.css';

function getStatusBadgeVariant(status) {
  if (status === 'Delivered') return 'success';
  if (status === 'Out for Delivery' || status === 'Shipped') return 'gold';
  return 'rosewood';
}

/**
 * Complete Order Details & Visual Progress card displaying Order ID, dates,
 * 6-step timeline, purchased items, custom gift box packaging & card info.
 */
export default function OrderDetailsCard({ order }) {
  const formattedDate = order.createdAt
    ? new Date(order.createdAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : '';

  return (
    <article className="order-details-card">
      <div className="order-card-head">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <h3 style={{ fontFamily: 'var(--font-subheading)', fontSize: 'var(--text-xl)' }}>
              {order.id}
            </h3>
            <Badge variant={getStatusBadgeVariant(order.status)}>{order.status}</Badge>
          </div>
          <div className="order-meta-pills" style={{ marginTop: '0.35rem' }}>
            <span>Placed: <strong>{formattedDate}</strong></span>
            <span>Estimated Delivery: <strong>{order.estimatedDelivery}</strong></span>
            <span>Payment: <strong>{order.paymentMethod}</strong></span>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>Order Total</div>
          <strong style={{ fontSize: 'var(--text-lg)', color: 'var(--color-primary)' }}>
            {formatCurrency(order.pricing?.finalTotal)}
          </strong>
        </div>
      </div>

      {/* 6-Stage Progress Timeline */}
      <OrderTimeline currentStatus={order.status} />

      {/* Purchased Products & Custom Boxes */}
      <div className="order-items-breakdown">
        {(order.items || []).map((item) => (
          <div key={item.id} className="order-item-line">
            <img src={item.image} alt={item.name} className="order-item-thumb" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: 'var(--text-sm)' }}>
                  {item.name} × {item.quantity}
                </strong>
                <strong>{formatCurrency(item.price * item.quantity)}</strong>
              </div>

              {item.type === 'custom-box' && (
                <div className="order-custom-details">
                  <div>
                    <strong>Box &amp; Size:</strong> {item.box?.name} ({item.size?.name})
                  </div>
                  <div>
                    <strong>Gifts Inside:</strong>{' '}
                    {(item.items || []).map((sub) => `${sub.name} (×${sub.quantity})`).join(', ')}
                  </div>
                  <div>
                    <strong>Packaging:</strong> {item.packaging?.wrappingPaperName} ·{' '}
                    {item.packaging?.ribbonColorName} · {item.packaging?.premiumOptionName}
                  </div>
                  {item.greetingCard && (
                    <div>
                      <strong>Greeting Card:</strong> To{' '}
                      <em>{item.greetingCard.recipientName || 'Recipient'}</em> from{' '}
                      <em>{item.greetingCard.senderName || 'Sender'}</em>
                      {item.greetingCard.message ? ` — “${item.greetingCard.message}”` : ''}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Destination & Price Breakdown */}
      <div className="order-footer-grid">
        <div>
          <div className="packaging-meta-label">Delivery Destination</div>
          <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginTop: '0.25rem' }}>
            {order.customer?.name}
          </p>
          <p className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
            {order.shippingAddress?.street}, {order.shippingAddress?.city},{' '}
            {order.shippingAddress?.state} — {order.shippingAddress?.pincode}
          </p>
          {order.giftDeliveryNote && (
            <p className="text-muted" style={{ fontSize: 'var(--text-xs)', marginTop: '0.35rem' }}>
              Note: “{order.giftDeliveryNote}”
            </p>
          )}
        </div>

        <div className="price-lines" style={{ fontSize: 'var(--text-xs)' }}>
          <div className="price-line-row">
            <span>Subtotal</span>
            <span>{formatCurrency(order.pricing?.itemsSubtotal)}</span>
          </div>
          {order.pricing?.discountAmount > 0 && (
            <div className="price-line-row price-discount-row">
              <span>Discount ({order.pricing?.couponCode})</span>
              <span>-{formatCurrency(order.pricing?.discountAmount)}</span>
            </div>
          )}
          <div className="price-line-row">
            <span>Delivery</span>
            <span>
              {order.pricing?.shippingFee === 0
                ? 'Complimentary'
                : formatCurrency(order.pricing?.shippingFee)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
