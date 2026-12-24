import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Gift,
  Heart,
  LayoutDashboard,
  LogIn,
  LogOut,
  MapPin,
  PackageCheck,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  User,
} from 'lucide-react';
import { Badge, Button, Card, EmptyState, Input } from '../../components/common';
import OrderDetailsCard from '../../components/tracking/OrderDetailsCard';
import OrderTimeline from '../../components/tracking/OrderTimeline';
import CollectionCard from '../../components/wishlist/CollectionCard';
import SavedCustomBoxCard from '../../components/wishlist/SavedCustomBoxCard';
import ProductCard from '../../components/products/ProductCard';
import { ORDER_STATUS_STEPS } from '../../data/mockOrders';
import { useGiftBuilder } from '../../hooks/useGiftBuilder';
import { useShop } from '../../hooks/useShop';
import {
  filterAddressesForCustomer,
  filterOrdersForCustomer,
} from '../../utils/customerAccount';
import { formatCurrency } from '../../utils/formatCurrency';
import './CustomerDashboardPage.css';

const DASHBOARD_TABS = [
  { id: 'overview', label: 'My Dashboard', icon: LayoutDashboard },
  { id: 'orders', label: 'My Orders', icon: PackageCheck },
  { id: 'profile', label: 'Account Details', icon: User },
  { id: 'addresses', label: 'Addresses', icon: MapPin },
  { id: 'wishlist', label: 'Wishlist & Collections', icon: Heart },
  { id: 'custom-boxes', label: 'Saved Custom Boxes', icon: Gift },
];

/**
 * Customer Dashboard & Order Tracking Portal (/dashboard & /orders).
 */
export default function CustomerDashboardPage({ defaultTab = 'overview' }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const {
    products,
    orders,
    customerProfile,
    isCustomerAuthenticated,
    savedAddresses,
    wishlistIds,
    recentlyViewedIds,
    toggleWishlist,
    savedCustomBoxes,
    giftCollections,
    addToCart,
    moveSavedBoxToCart,
    removeSavedBox,
    deleteCollection,
    removeProductFromCollection,
    updateCustomerProfile,
    logoutCustomer,
    addSavedAddress,
    deleteSavedAddress,
  } = useShop();

  const { loadCustomBoxForEdit } = useGiftBuilder();

  const activeTab = searchParams.get('tab') || defaultTab;

  const [orderStatusFilter, setOrderStatusFilter] = useState('all');
  const [orderSearch, setOrderSearch] = useState('');

  const [profileDraft, setProfileDraft] = useState(null);
  const profileForm = profileDraft ?? {
    name: customerProfile?.name || '',
    email: customerProfile?.email || '',
    phone: customerProfile?.phone || '',
  };

  const [addressForm, setAddressForm] = useState({
    label: '',
    fullName: customerProfile?.name || '',
    phone: customerProfile?.phone || '',
    street: '',
    city: '',
    state: '',
    pincode: '',
  });

  const handleSelectTab = (tabId) => {
    const next = new URLSearchParams(searchParams);
    if (tabId === 'overview') {
      next.delete('tab');
    } else {
      next.set('tab', tabId);
    }
    setSearchParams(next, { replace: true });
  };

  const customerOrders = useMemo(
    () => filterOrdersForCustomer(orders, customerProfile),
    [orders, customerProfile]
  );

  const customerAddresses = useMemo(
    () => filterAddressesForCustomer(savedAddresses, customerProfile),
    [savedAddresses, customerProfile]
  );

  const activeDeliveriesCount = useMemo(
    () => customerOrders.filter((o) => o.status !== 'Delivered').length,
    [customerOrders]
  );

  const filteredOrders = useMemo(() => {
    const query = orderSearch.trim().toLowerCase();
    return customerOrders.filter((order) => {
      if (orderStatusFilter !== 'all' && order.status !== orderStatusFilter) {
        return false;
      }
      if (query) {
        const text = [
          order.id,
          order.customer?.name,
          ...(order.items || []).map((i) => i.name),
        ]
          .join(' ')
          .toLowerCase();
        if (!text.includes(query)) return false;
      }
      return true;
    });
  }, [customerOrders, orderStatusFilter, orderSearch]);

  const latestOrder = customerOrders[0] || null;

  const handleSaveProfile = (event) => {
    event.preventDefault();
    if (!profileForm.name.trim() || !profileForm.email.trim()) return;
    updateCustomerProfile(profileForm);
    setProfileDraft(null);
  };

  const handleAddAddress = (event) => {
    event.preventDefault();
    if (!addressForm.label.trim() || !addressForm.street.trim() || !addressForm.pincode.trim()) {
      return;
    }
    addSavedAddress(addressForm);
    setAddressForm({
      label: '',
      fullName: customerProfile?.name || '',
      phone: customerProfile?.phone || '',
      street: '',
      city: '',
      state: '',
      pincode: '',
    });
  };

  const handleEditSavedBox = (savedBox) => {
    loadCustomBoxForEdit({ ...savedBox, id: null });
    navigate('/build-box');
  };

  return (
    <div>
      <section className="dashboard-header">
        <div className="container">
          <div className="customer-welcome-heading">
            <div><span className="customer-welcome-eyebrow">YOUR PERSONAL GIFTORY SPACE</span>
              <h1>Hello, {customerProfile?.name?.split(' ')[0] || 'there'}! <span>♡</span></h1>
              <p>Welcome to Your GIFTORY Space</p>
              <small>Every thoughtful detail, beautifully gathered in one place.</small>
            </div>
            <div className="customer-welcome-seal"><Gift size={30}/><span>Made with<br/>thoughtfulness</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="dashboard-layout">
            {/* Sidebar Navigation */}
            <aside className="dashboard-sidebar" aria-label="Customer dashboard sections">
              <div className="dashboard-user-badge">
                <div className="dashboard-profile-avatar"><User size={22}/></div>
                <Badge variant={isCustomerAuthenticated ? 'success' : 'gold'}>
                  {isCustomerAuthenticated
                    ? `Signed In · ${customerProfile?.tier || 'Atelier Member'}`
                    : 'Guest Preview'}
                </Badge>
                <div style={{ fontWeight: 600, marginTop: '0.45rem' }}>
                  {customerProfile?.name}
                </div>
                <div className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                  Member since {customerProfile?.memberSince}
                </div>
                <div style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {isCustomerAuthenticated ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      fullWidth
                      leftIcon={<LogOut size={14} />}
                      onClick={logoutCustomer}
                    >
                      Sign Out
                    </Button>
                  ) : (
                    <Link to="/login">
                      <Button variant="primary" size="sm" fullWidth leftIcon={<LogIn size={14} />}>
                        Sign In / Register
                      </Button>
                    </Link>
                  )}
                </div>
              </div>

              {DASHBOARD_TABS.map((tab) => {
                const Icon = tab.icon;
                const countBadge =
                  tab.id === 'orders'
                    ? customerOrders.length
                    : tab.id === 'wishlist'
                    ? wishlistIds.length
                    : tab.id === 'custom-boxes'
                    ? savedCustomBoxes.length
                    : null;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    className={`dashboard-nav-btn ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => handleSelectTab(tab.id)}
                  >
                    <span className="dashboard-nav-left">
                      <Icon size={16} />
                      <span>{tab.label}</span>
                    </span>
                    {countBadge !== null && (
                      <span style={{ fontSize: 'var(--text-xs)', opacity: 0.85 }}>
                        {countBadge}
                      </span>
                    )}
                  </button>
                );
              })}
            </aside>

            {/* Main Panel */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* 1. OVERVIEW */}
              {activeTab === 'overview' && (
                <div className="ds-stack">
                  <div className="dashboard-stats-grid">
                    <div className="dashboard-stat-card">
                      <div className="dashboard-stat-label">Total Orders</div>
                      <div className="dashboard-stat-value">{customerOrders.length}</div>
                    </div>
                    <div className="dashboard-stat-card">
                      <div className="dashboard-stat-label">In Transit</div>
                      <div className="dashboard-stat-value">{activeDeliveriesCount}</div>
                    </div>
                    <div className="dashboard-stat-card">
                      <div className="dashboard-stat-label">Saved Gifts</div>
                      <div className="dashboard-stat-value">{wishlistIds.length}</div>
                    </div>
                    <div className="dashboard-stat-card">
                      <div className="dashboard-stat-label">Custom Boxes</div>
                      <div className="dashboard-stat-value">{savedCustomBoxes.length}</div>
                    </div>
                  </div>

                  {latestOrder ? (
                    <Card
                      variant="ivory"
                      header={
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                          <div>
                            <Badge variant="rosewood">Latest Order · {latestOrder.id}</Badge>
                            <h3 style={{ marginTop: '0.4rem' }}>
                              Current Status: {latestOrder.status}
                            </h3>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleSelectTab('orders')}
                          >
                            View Full Order Details
                          </Button>
                        </div>
                      }
                    >
                      <OrderTimeline currentStatus={latestOrder.status} />
                      <p className="text-muted" style={{ fontSize: 'var(--text-xs)', marginTop: '0.85rem' }}>
                        Estimated Delivery: <strong>{latestOrder.estimatedDelivery}</strong> · Total:{' '}
                        <strong>{formatCurrency(latestOrder.pricing?.finalTotal)}</strong>
                      </p>
                    </Card>
                  ) : (
                    <Card
                      variant="ivory"
                      header={<h3>Your Order Activity</h3>}
                    >
                      <p className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                        No orders placed under <strong>{customerProfile?.name}</strong> yet.
                        Any gifts ordered while signed in to this account will appear here.
                      </p>
                      <div style={{ marginTop: '0.85rem' }}>
                        <Link to="/shop">
                          <Button variant="outline" size="sm">
                            Explore Gift Catalogue
                          </Button>
                        </Link>
                      </div>
                    </Card>
                  )}

                  <Card
                    variant="beige"
                    header={<h3>Quick Actions</h3>}
                  >
                    <div className="customer-quick-actions-grid">
                      <Link to="/orders" className="customer-quick-action"><span><PackageCheck size={18}/></span><strong>Track Order</strong><small>Follow your delivery</small></Link>
                      <Link to="/wishlist" className="customer-quick-action"><span><Heart size={18}/></span><strong>My Wishlist</strong><small>Your saved favourites</small></Link>
                      <Link to="/orders" className="customer-quick-action"><span><ShoppingBag size={18}/></span><strong>My Orders</strong><small>View order history</small></Link>
                      <Link to="/dashboard?tab=profile" className="customer-quick-action"><span><User size={18}/></span><strong>My Profile</strong><small>Update your details</small></Link>
                    </div>
                  </Card>

                  <section className="customer-recent-section">
                    <div className="customer-recent-heading"><div><span className="customer-welcome-eyebrow">A FEW LOVELY FINDS</span><h3>Recently Viewed Gifts</h3></div><Link to="/shop">View Catalogue <span>→</span></Link></div>
                    <div className="customer-recent-grid">
                      {(recentlyViewedIds?.length ? recentlyViewedIds.map((id) => products.find((item) => item.id === id)).filter(Boolean) : products.slice(0, 4)).slice(0, 4).map((product) => (
                        <ProductCard key={product.id} product={product} isWishlisted={wishlistIds.includes(product.id)} onToggleWishlist={toggleWishlist} onQuickAdd={addToCart}/>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {/* 2. ORDERS & LIVE TRACKING */}
              {activeTab === 'orders' && (
                <div className="ds-stack">
                  <div className="orders-filter-toolbar">
                    <div style={{ flex: 1, minWidth: '220px', maxWidth: '340px' }}>
                      <Input
                        placeholder="Search by Order ID or gift name..."
                        leftIcon={<Search size={15} />}
                        value={orderSearch}
                        onChange={(e) => setOrderSearch(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="orders-status-pills" aria-label="Filter orders by status">
                    <button
                      type="button"
                      className={`cat-pill ${orderStatusFilter === 'all' ? 'active' : ''}`}
                      onClick={() => setOrderStatusFilter('all')}
                    >
                      All ({customerOrders.length})
                    </button>
                    {ORDER_STATUS_STEPS.map((status) => (
                      <button
                        key={status}
                        type="button"
                        className={`cat-pill ${orderStatusFilter === status ? 'active' : ''}`}
                        onClick={() => setOrderStatusFilter(status)}
                      >
                        {status}
                      </button>
                    ))}
                  </div>

                  {filteredOrders.length === 0 ? (
                    <EmptyState
                      icon={<PackageCheck size={26} />}
                      title={
                        customerOrders.length === 0
                          ? `No orders in ${customerProfile?.name}'s account yet`
                          : 'No orders match this status filter'
                      }
                      description={
                        customerOrders.length === 0
                          ? 'Orders placed while signed in to this customer account will appear exclusively here.'
                          : 'Clear the status filter or place a new simulated order from Checkout.'
                      }
                      action={
                        customerOrders.length === 0 ? (
                          <Link to="/shop">
                            <Button variant="primary">Browse Gifts</Button>
                          </Link>
                        ) : (
                          <Button variant="outline" onClick={() => setOrderStatusFilter('all')}>
                            Show All Orders
                          </Button>
                        )
                      }
                    />
                  ) : (
                    filteredOrders.map((order) => (
                      <OrderDetailsCard key={order.id} order={order} />
                    ))
                  )}
                </div>
              )}

              {/* 3. MY PROFILE */}
              {activeTab === 'profile' && (
                <Card variant="ivory" header={<h3>Profile Details</h3>}>
                  <form className="ds-stack" onSubmit={handleSaveProfile} style={{ maxWidth: '520px' }}>
                    <Input
                      label="Full Name"
                      required
                      value={profileForm.name}
                      onChange={(e) => setProfileDraft({ ...profileForm, name: e.target.value })}
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      required
                      value={profileForm.email}
                      onChange={(e) => setProfileDraft({ ...profileForm, email: e.target.value })}
                    />
                    <Input
                      label="Phone Number"
                      value={profileForm.phone}
                      onChange={(e) => setProfileDraft({ ...profileForm, phone: e.target.value })}
                    />
                    <div>
                      <Button type="submit" variant="primary">
                        Save Profile Changes
                      </Button>
                    </div>
                  </form>
                </Card>
              )}

              {/* 4. SAVED ADDRESSES */}
              {activeTab === 'addresses' && (
                <div className="ds-stack">
                  <div className="address-cards-grid">
                    {customerAddresses.length === 0 ? (
                      <p className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                        No saved delivery addresses for {customerProfile?.name} yet. Add one below.
                      </p>
                    ) : (
                      customerAddresses.map((addr) => (
                      <Card
                        key={addr.id}
                        variant="ivory"
                        header={
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Badge variant="rosewood">{addr.label}</Badge>
                            <button
                              type="button"
                              aria-label={`Delete address ${addr.label}`}
                              onClick={() => deleteSavedAddress(addr.id)}
                              style={{ color: 'var(--color-danger)' }}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        }
                      >
                        <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                          {addr.fullName}
                        </div>
                        <p className="text-muted" style={{ fontSize: 'var(--text-xs)', marginTop: '0.25rem' }}>
                          {addr.street}, {addr.city}, {addr.state} — {addr.pincode}
                        </p>
                        <p className="text-muted" style={{ fontSize: 'var(--text-xs)', marginTop: '0.25rem' }}>
                          {addr.phone}
                        </p>
                      </Card>
                      ))
                    )}
                  </div>

                  <Card variant="ivory" header={<h3>Add New Delivery Address</h3>}>
                    <form className="ds-stack" onSubmit={handleAddAddress}>
                      <div className="ds-grid-two">
                        <Input
                          label="Address Label"
                          placeholder="e.g., Parents' Home"
                          required
                          value={addressForm.label}
                          onChange={(e) => setAddressForm({ ...addressForm, label: e.target.value })}
                        />
                        <Input
                          label="Recipient Full Name"
                          required
                          value={addressForm.fullName}
                          onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                        />
                      </div>
                      <Input
                        label="Street Address"
                        required
                        value={addressForm.street}
                        onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                      />
                      <div className="ds-grid-two">
                        <Input
                          label="City"
                          required
                          value={addressForm.city}
                          onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                        />
                        <Input
                          label="State"
                          required
                          value={addressForm.state}
                          onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                        />
                      </div>
                      <div className="ds-grid-two">
                        <Input
                          label="PIN Code"
                          required
                          value={addressForm.pincode}
                          onChange={(e) => setAddressForm({ ...addressForm, pincode: e.target.value })}
                        />
                        <Input
                          label="Phone"
                          value={addressForm.phone}
                          onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                        />
                      </div>
                      <div>
                        <Button type="submit" variant="primary" leftIcon={<Plus size={15} />}>
                          Save Address
                        </Button>
                      </div>
                    </form>
                  </Card>
                </div>
              )}

              {/* 5. WISHLIST & GIFT COLLECTIONS */}
              {activeTab === 'wishlist' && (
                <div className="ds-stack">
                  <Card
                    variant="ivory"
                    header={
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <h3>My Gift Collections ({giftCollections.length})</h3>
                        <Link to="/wishlist">
                          <Button variant="outline" size="sm">
                            Manage Full Wishlist &amp; Compare
                          </Button>
                        </Link>
                      </div>
                    }
                  >
                    {giftCollections.length === 0 ? (
                      <p className="text-muted">No named collections created yet.</p>
                    ) : (
                      <div className="collections-cards-grid">
                        {giftCollections.map((col) => (
                          <CollectionCard
                            key={col.id}
                            collection={col}
                            products={products}
                            onAddAllToCart={(items) => items.forEach((i) => addToCart(i, 1))}
                            onRemoveProduct={removeProductFromCollection}
                            onDeleteCollection={deleteCollection}
                          />
                        ))}
                      </div>
                    )}
                  </Card>
                </div>
              )}

              {/* 6. SAVED CUSTOMIZED GIFT BOXES */}
              {activeTab === 'custom-boxes' && (
                <div>
                  {savedCustomBoxes.length === 0 ? (
                    <EmptyState
                      icon={<Gift size={26} />}
                      title="No saved custom gift boxes yet"
                      description="Build a customized gift box and save it in Step 6 to access it right from your dashboard."
                      action={
                        <Link to="/build-box">
                          <Button variant="primary" leftIcon={<ShoppingBag size={15} />}>
                            Open Gift Box Builder
                          </Button>
                        </Link>
                      }
                    />
                  ) : (
                    <div className="collections-cards-grid">
                      {savedCustomBoxes.map((box) => (
                        <SavedCustomBoxCard
                          key={box.id}
                          savedBox={box}
                          onMoveToCart={moveSavedBoxToCart}
                          onEditInBuilder={handleEditSavedBox}
                          onRemove={removeSavedBox}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
