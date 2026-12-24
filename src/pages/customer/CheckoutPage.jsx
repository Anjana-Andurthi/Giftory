import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CreditCard,
  Lock,
  MapPin,
  ShieldAlert,
  ShoppingBag,
  Smartphone,
  Tag,
  Truck,
  X,
} from 'lucide-react';
import { Badge, Button, Card, EmptyState, Input, SectionHeader } from '../../components/common';
import { useShop } from '../../hooks/useShop';
import { filterAddressesForCustomer } from '../../utils/customerAccount';
import { formatCurrency } from '../../utils/formatCurrency';
import { COUPON_CODES } from '../../utils/priceCalculator';
import './CheckoutPage.css';

const PAYMENT_METHODS = [
  {
    id: 'UPI (Simulated)',
    title: 'UPI / Instant QR (Simulated)',
    subtitle: 'Simulated UPI handle verification — no real money charged',
    icon: Smartphone,
  },
  {
    id: 'Credit / Debit Card (Simulated)',
    title: 'Credit / Debit Card (Simulated)',
    subtitle: 'Frontend demonstration mode — no real card transaction',
    icon: CreditCard,
  },
  {
    id: 'Cash on Delivery (Simulated)',
    title: 'Pay on Delivery (Simulated)',
    subtitle: 'Simulated pay-at-doorstep reservation',
    icon: Truck,
  },
];

/**
 * Simulated Checkout Page (/checkout) with form validation,
 * saved address quick-fill, mock payment options, and order placement.
 */
export default function CheckoutPage() {
  const navigate = useNavigate();
  const {
    cart,
    cartCouponCode,
    cartTotals,
    customerProfile,
    savedAddresses,
    applyCartCoupon,
    clearCartCoupon,
    placeOrder,
    showToast,
  } = useShop();

  const [couponDraft, setCouponDraft] = useState(cartCouponCode || '');

  const customerSavedAddresses = useMemo(
    () => filterAddressesForCustomer(savedAddresses, customerProfile),
    [savedAddresses, customerProfile]
  );

  const defaultAddr = customerSavedAddresses[0] || {};

  const [form, setForm] = useState({
    fullName: customerProfile?.name || '',
    email: customerProfile?.email || '',
    phone: customerProfile?.phone || '',
    street: defaultAddr.street || '',
    city: defaultAddr.city || '',
    state: defaultAddr.state || '',
    pincode: defaultAddr.pincode || '',
    giftDeliveryNote: '',
  });

  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0].id);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <EmptyState
            icon={<ShoppingBag size={26} />}
            title="Your bag is empty"
            description="Add curated gifts or a custom gift box before proceeding to checkout."
            action={
              <Link to="/shop">
                <Button variant="primary">Browse Gifts</Button>
              </Link>
            }
          />
        </div>
      </section>
    );
  }

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleApplySavedAddress = (addr) => {
    setForm((prev) => ({
      ...prev,
      fullName: addr.fullName || prev.fullName,
      phone: addr.phone || prev.phone,
      street: addr.street,
      city: addr.city,
      state: addr.state,
      pincode: addr.pincode,
    }));
    setErrors({});
    showToast(`Filled address: ${addr.label}`, 'info');
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Recipient/Customer name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s-]{10,15}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Enter a valid 10–15 digit phone number.';
    }
    if (!form.street.trim()) nextErrors.street = 'Street address is required.';
    if (!form.city.trim()) nextErrors.city = 'City is required.';
    if (!form.state.trim()) nextErrors.state = 'State is required.';
    if (!/^\d{5,6}$/.test(form.pincode.trim())) {
      nextErrors.pincode = 'Enter a valid 5 or 6 digit PIN code.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmitOrder = (event) => {
    event.preventDefault();
    if (!validateForm()) {
      showToast('Please complete the highlighted checkout fields.', 'warning');
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      const createdOrder = placeOrder({
        customer: {
          name: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
        },
        shippingAddress: {
          street: form.street.trim(),
          city: form.city.trim(),
          state: form.state.trim(),
          pincode: form.pincode.trim(),
        },
        paymentMethod,
        giftDeliveryNote: form.giftDeliveryNote.trim(),
      });
      setIsSubmitting(false);
      navigate(`/order-confirmation/${createdOrder.id}`);
    }, 450);
  };

  return (
    <div>
      <section className="cart-header">
        <div className="container">
          <SectionHeader
            eyebrow="Simulated Checkout Demo"
            title="Complete Your Gift Order"
            subtitle="Enter recipient delivery details and choose a simulated payment method to generate a live trackable order."
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <form className="checkout-grid" onSubmit={handleSubmitOrder} noValidate>
            <div className="checkout-form-stack">
              <div className="checkout-demo-banner">
                <ShieldAlert size={18} color="#7D6238" style={{ flexShrink: 0 }} />
                <span>
                  <strong>Frontend Simulation Notice:</strong> Payment, authentication, and order
                  dispatch are simulated locally using React Context &amp; LocalStorage for
                  portfolio demonstration. No real payment is processed.
                </span>
              </div>

              {/* Customer Contact Details */}
              <Card variant="ivory" header={<h3>1. Customer Contact Details</h3>}>
                <div className="ds-stack">
                  <Input
                    label="Full Name"
                    required
                    value={form.fullName}
                    error={errors.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  />
                  <div className="ds-grid-two">
                    <Input
                      label="Email Address"
                      type="email"
                      required
                      value={form.email}
                      error={errors.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                    />
                    <Input
                      label="Phone Number"
                      type="tel"
                      required
                      value={form.phone}
                      error={errors.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                    />
                  </div>
                </div>
              </Card>

              {/* Delivery Address */}
              <Card
                variant="ivory"
                header={
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <h3>2. Delivery Address</h3>
                    <span className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                      <MapPin size={13} style={{ display: 'inline', marginRight: '3px' }} />
                      Quick-fill saved address
                    </span>
                  </div>
                }
              >
                {customerSavedAddresses.length > 0 && (
                  <div className="saved-address-pills">
                    {customerSavedAddresses.map((addr) => (
                      <button
                        key={addr.id}
                        type="button"
                        className="saved-address-pill"
                        onClick={() => handleApplySavedAddress(addr)}
                      >
                        {addr.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="ds-stack">
                  <Input
                    label="Street Address / Apartment"
                    required
                    value={form.street}
                    error={errors.street}
                    onChange={(e) => handleFieldChange('street', e.target.value)}
                  />
                  <div className="ds-grid-two">
                    <Input
                      label="City"
                      required
                      value={form.city}
                      error={errors.city}
                      onChange={(e) => handleFieldChange('city', e.target.value)}
                    />
                    <Input
                      label="State"
                      required
                      value={form.state}
                      error={errors.state}
                      onChange={(e) => handleFieldChange('state', e.target.value)}
                    />
                  </div>
                  <div className="ds-grid-two">
                    <Input
                      label="PIN Code"
                      required
                      value={form.pincode}
                      error={errors.pincode}
                      onChange={(e) => handleFieldChange('pincode', e.target.value)}
                    />
                    <Input
                      label="Delivery / Surprise Note (Optional)"
                      placeholder="e.g., Leave with concierge"
                      value={form.giftDeliveryNote}
                      onChange={(e) => handleFieldChange('giftDeliveryNote', e.target.value)}
                    />
                  </div>
                </div>
              </Card>

              {/* Simulated Payment Selection */}
              <Card variant="ivory" header={<h3>3. Simulated Payment Selection</h3>}>
                <div className="payment-methods-grid">
                  {PAYMENT_METHODS.map((method) => {
                    const Icon = method.icon;
                    const selected = paymentMethod === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        className={`payment-option-card ${selected ? 'selected' : ''}`}
                        onClick={() => setPaymentMethod(method.id)}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                          <Icon size={20} color="#713F4A" />
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                              {method.title}
                            </div>
                            <div className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                              {method.subtitle}
                            </div>
                          </div>
                        </div>
                        <Badge variant={selected ? 'rosewood' : 'neutral'}>
                          {selected ? 'Selected' : 'Select'}
                        </Badge>
                      </button>
                    );
                  })}
                </div>
              </Card>
            </div>

            {/* Sticky Order Summary */}
            <aside className="cart-summary-card" aria-label="Checkout Order Summary">
              <h2 style={{ fontFamily: 'var(--font-subheading)', fontSize: 'var(--text-xl)' }}>
                Order Summary ({cart.length})
              </h2>

              <div className="checkout-mini-items">
                {cart.map((item) => (
                  <div key={item.id} className="checkout-mini-row">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <strong>{formatCurrency(item.price * item.quantity)}</strong>
                  </div>
                ))}
              </div>

              <div className="price-lines">
                <div className="price-line-row">
                  <span>Subtotal</span>
                  <span>{formatCurrency(cartTotals.itemsSubtotal)}</span>
                </div>
                {cartTotals.discountAmount > 0 && (
                  <div className="price-line-row price-discount-row">
                    <span>Discount ({cartTotals.appliedCoupon?.code})</span>
                    <span>-{formatCurrency(cartTotals.discountAmount)}</span>
                  </div>
                )}
                <div className="price-line-row">
                  <span>Studio Delivery</span>
                  <span>
                    {cartTotals.shippingFee === 0
                      ? 'Complimentary'
                      : formatCurrency(cartTotals.shippingFee)}
                  </span>
                </div>
              </div>

              <div className="price-total-row">
                <span className="price-total-label">Final Total</span>
                <span className="price-total-value">
                  {formatCurrency(cartTotals.finalTotal)}
                </span>
              </div>

              {/* Coupon Box inside Checkout Summary (non-form so outer submit is safe) */}
              <div className="coupon-box">
                <div className="coupon-form">
                  <input
                    type="text"
                    className="coupon-input"
                    placeholder="Promo code (GIFT10)"
                    value={couponDraft}
                    onChange={(e) => setCouponDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        applyCartCoupon(couponDraft);
                      }
                    }}
                    aria-label="Checkout promo code"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => applyCartCoupon(couponDraft)}
                  >
                    Apply
                  </Button>
                </div>

                <div className="coupon-pills">
                  {COUPON_CODES.map((c) => {
                    const isSelected = cartCouponCode === c.code && cartTotals.isCouponValid;
                    return (
                      <button
                        key={c.code}
                        type="button"
                        className={`coupon-sample-btn ${isSelected ? 'active' : ''}`}
                        title={c.description}
                        onClick={() => {
                          setCouponDraft(c.code);
                          applyCartCoupon(c.code);
                        }}
                      >
                        <Tag size={10} style={{ display: 'inline', marginRight: '3px' }} />
                        {c.code}
                      </button>
                    );
                  })}
                </div>

                {cartCouponCode && cartTotals.couponMessage && (
                  <div
                    className={`coupon-feedback ${
                      cartTotals.isCouponValid ? 'coupon-feedback-valid' : 'coupon-feedback-invalid'
                    }`}
                    role="status"
                  >
                    <span>{cartTotals.couponMessage}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setCouponDraft('');
                        clearCartCoupon();
                      }}
                      aria-label="Remove checkout coupon"
                      style={{ color: 'var(--color-text-muted)', display: 'inline-flex' }}
                    >
                      <X size={13} />
                    </button>
                  </div>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isLoading={isSubmitting}
                leftIcon={<Lock size={16} />}
              >
                Place Simulated Order
              </Button>
            </aside>
          </form>
        </div>
      </section>
    </div>
  );
}
