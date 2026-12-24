import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Gift, PackageCheck, ShoppingBag } from 'lucide-react';
import { Badge, Button, Card, EmptyState } from '../../components/common';
import { useShop } from '../../hooks/useShop';
import { filterOrdersForCustomer } from '../../utils/customerAccount';
import { formatCurrency } from '../../utils/formatCurrency';
import './OrderConfirmationPage.css';

/**
 * Celebratory Order Confirmation Receipt Page (/order-confirmation/:orderId).
 */
export default function OrderConfirmationPage() {
  const { orderId } = useParams();
  const { orders, customerProfile } = useShop();

  const order = useMemo(() => {
    const customerOrders = filterOrdersForCustomer(orders, customerProfile);
    return orders.find((o) => o.id === orderId) || customerOrders[0] || null;
  }, [orders, customerProfile, orderId]);

  if (!order) {
    return (
      <section className="section">
        <div className="container">
          <EmptyState
            icon={<Gift size={26} />}
            title="Order Receipt Not Found"
            description="We could not locate this order confirmation. View all orders inside your Customer Dashboard."
            action={
              <Link to="/dashboard">
                <Button variant="primary">Open Customer Dashboard</Button>
              </Link>
            }
          />
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container confirmation-wrapper">
        <div className="confirmation-hero-card">
          <div className="confirmation-check-circle">
            <CheckCircle2 size={32} />
          </div>
          <Badge variant="gold">Simulated Order Confirmed</Badge>
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 3.8vw, 2.8rem)',
              marginTop: '0.75rem',
            }}
          >
            Thank You, {order.customer?.name}.
          </h1>
          <p className="text-muted" style={{ maxWidth: '520px', marginInline: 'auto', marginTop: '0.5rem' }}>
            Your thoughtful gift order has been recorded and queued for studio curation.
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '0.75rem',
              flexWrap: 'wrap',
              marginTop: '1.5rem',
            }}
          >
            <Link to="/dashboard?tab=orders">
              <Button variant="primary" leftIcon={<PackageCheck size={17} />}>
                Track Order Progress
              </Button>
            </Link>
            <Link to="/shop">
              <Button variant="outline" leftIcon={<ShoppingBag size={17} />}>
                Continue Shopping
              </Button>
            </Link>
          </div>

          <div className="confirmation-meta-grid">
            <div>
              <div className="confirmation-meta-label">Order ID</div>
              <div className="confirmation-meta-value">{order.id}</div>
            </div>
            <div>
              <div className="confirmation-meta-label">Current Status</div>
              <div className="confirmation-meta-value">
                <Badge variant="rosewood">{order.status}</Badge>
              </div>
            </div>
            <div>
              <div className="confirmation-meta-label">Estimated Delivery</div>
              <div className="confirmation-meta-value">{order.estimatedDelivery}</div>
            </div>
            <div>
              <div className="confirmation-meta-label">Payment Method</div>
              <div className="confirmation-meta-value">{order.paymentMethod}</div>
            </div>
          </div>
        </div>

        <div className="ds-grid-two">
          <Card variant="ivory" header={<h3>Purchased Gifts ({order.items?.length})</h3>}>
            <div className="ds-stack">
              {(order.items || []).map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    fontSize: 'var(--text-sm)',
                    paddingBottom: '0.6rem',
                    borderBottom: '1px solid var(--color-border)',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>
                      {item.name} × {item.quantity}
                    </div>
                    {item.type === 'custom-box' && (
                      <div className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                        Includes {(item.items || []).length} curated item(s) ·{' '}
                        {item.packaging?.ribbonColorName}
                      </div>
                    )}
                  </div>
                  <strong>{formatCurrency(item.price * item.quantity)}</strong>
                </div>
              ))}

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontWeight: 700,
                  color: 'var(--color-primary)',
                  fontSize: 'var(--text-lg)',
                }}
              >
                <span>Total Paid (Demo)</span>
                <span>{formatCurrency(order.pricing?.finalTotal)}</span>
              </div>
            </div>
          </Card>

          <Card variant="ivory" header={<h3>Delivery Destination</h3>}>
            <p style={{ fontWeight: 600 }}>{order.customer?.name}</p>
            <p className="text-muted" style={{ fontSize: 'var(--text-sm)', marginTop: '0.25rem' }}>
              {order.shippingAddress?.street}
              <br />
              {order.shippingAddress?.city}, {order.shippingAddress?.state} —{' '}
              {order.shippingAddress?.pincode}
            </p>
            <p className="text-muted" style={{ fontSize: 'var(--text-xs)', marginTop: '0.75rem' }}>
              Phone: {order.customer?.phone} · Email: {order.customer?.email}
            </p>
            {order.giftDeliveryNote && (
              <p
                style={{
                  marginTop: '0.85rem',
                  padding: '0.65rem 0.85rem',
                  backgroundColor: 'var(--color-beige)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--text-xs)',
                }}
              >
                <strong>Delivery Note:</strong> {order.giftDeliveryNote}
              </p>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
