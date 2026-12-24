import { useMemo, useState } from 'react';
import {
  CalendarDays,
  Clock3,
  AlertTriangle,
  Check,
  Edit3,
  Eye,
  IndianRupee,
  Minus,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  Users,
} from 'lucide-react';
import { OCCASIONS } from '../../data/mockCatalog';
import { ORDER_STATUS_STEPS } from '../../data/mockOrders';
import { formatCurrency } from '../../utils/formatCurrency';
import { normalizeCustomerEmail } from '../../utils/customerAccount';
import { Badge, Button, Card, Input, Modal } from '../common';
import OrderDetailsCard from '../tracking/OrderDetailsCard';
import AdminAnalyticsCharts from './AdminAnalyticsCharts';
import AdminProductModal from './AdminProductModal';
import './AdminPanels.css';


/* ============================================================================
   1. GIFTORY EXECUTIVE OVERVIEW
   ============================================================================ */


export function AdminOverviewPanel({
  products,
  orders,
  categories,
  customerAccounts = [],
  onSelectTab,
}) {
  const [recentOrderSearch, setRecentOrderSearch] = useState('');
  const [recentOrderDate, setRecentOrderDate] = useState('');
  const recentOrders = useMemo(() => {
    const query = recentOrderSearch.trim().toLowerCase();
    return [...orders].sort((a,b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)).filter((order) => { const matchesQuery = !query || `${order.id} ${order.customer?.name || ''} ${order.customer?.email || ''}`.toLowerCase().includes(query); const matchesDate = !recentOrderDate || (order.createdAt && new Date(order.createdAt).toISOString().slice(0, 10) === recentOrderDate); return matchesQuery && matchesDate; }).slice(0,5);
  }, [orders, recentOrderSearch, recentOrderDate]);

  const totalRevenue = useMemo(
    () =>
      orders.reduce(
        (sum, order) => sum + (order.pricing?.finalTotal || 0),
        0
      ),
    [orders]
  );

  const uniqueCustomers = useMemo(() => {
    const emails = new Set(
      orders.map((order) => order.customer?.email).filter(Boolean)
    );
    return emails.size;
  }, [orders]);

  const pendingOrders = orders.filter(
    (order) => order.status !== 'Delivered'
  );

  const deliveredOrders = orders.filter(
    (order) => order.status === 'Delivered'
  );

  const lowStockProducts = products.filter(
    (product) => product.stock <= 10
  );

  const stats = [
    {
      label: 'Total Revenue',
      value: formatCurrency(totalRevenue),
      note: 'Across all recorded orders',
      icon: IndianRupee,
      tone: 'burgundy',
    },
    {
      label: 'Total Orders',
      value: orders.length,
      note: 'All customer orders',
      icon: ShoppingBag,
      tone: 'gold',
    },
    {
      label: 'Total Customers',
      value: customerAccounts.length || uniqueCustomers,
      note: 'Registered customer accounts',
      icon: Users,
      tone: 'rose',
    },
    {
      label: 'Total Products',
      value: products.length,
      note: `${categories.length} active categories`,
      icon: Package,
      tone: 'burgundy',
    },
    {
      label: 'Pending Orders',
      value: pendingOrders.length,
      note: 'Require order processing',
      icon: Clock3,
      tone: 'gold',
    },
    {
      label: 'Low Stock Items',
      value: lowStockProducts.length,
      note: '10 or fewer units remaining',
      icon: AlertTriangle,
      tone: 'warning',
    },
  ];

  return (
    <div className="admin-overview">

      {/* STORE OPERATIONS STATUS */}
      <section className="admin-operation-strip">
        <div className="admin-operation-left">
          <span className="admin-live-indicator" />
          <span>Store Operations</span>
          <strong>Active</strong>
        </div>

        <div className="admin-operation-right">
          <span>{orders.length} recorded orders</span>
          <span className="admin-operation-divider" />
          <span>{deliveredOrders.length} delivered</span>
        </div>
      </section>

      {/* KEY BUSINESS METRICS */}
      <section className="admin-overview-section">
        <div className="admin-section-heading">
          <div>
            <span className="admin-eyebrow">
              PERFORMANCE SNAPSHOT
            </span>
            <h2>Key Business Metrics</h2>
          </div>

          <span className="admin-section-caption">
            Current store data
          </span>
        </div>

        <div className="admin-kpi-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <article
                className="admin-kpi-card"
                key={stat.label}
              >
                <div className="admin-kpi-top">
                  <span className="admin-kpi-label">
                    {stat.label}
                  </span>

                  <span className={`admin-kpi-icon ${stat.tone}`}>
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                </div>

                <div className="admin-kpi-value">
                  {stat.value}
                </div>

                <div className="admin-kpi-note">
                  {stat.note}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="admin-overview-section admin-overview-charts">
        <div className="admin-section-heading"><div><span className="admin-eyebrow">BUSINESS PERFORMANCE</span><h2>Revenue & Order Activity</h2></div></div>
        <AdminAnalyticsCharts products={products} orders={orders} categories={categories} />
      </section>

      <section className="admin-overview-bottom-grid">
        <div className="admin-table-card">
          <div className="admin-overview-table-heading"><div><span className="admin-eyebrow">LATEST ACTIVITY</span><h2>Recent Orders</h2></div><div className="admin-overview-table-actions"><Input placeholder="Search orders or customers" value={recentOrderSearch} onChange={(event) => setRecentOrderSearch(event.target.value)} /><input aria-label="Filter orders by date" type="date" value={recentOrderDate} onChange={(event) => setRecentOrderDate(event.target.value)} /><button type="button" onClick={() => onSelectTab?.('orders')}>View all →</button></div></div>
          <div className="admin-table-scroll"><table className="admin-table"><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead><tbody>
            {recentOrders.map((order) => <tr key={order.id}><td><strong>{order.id}</strong></td><td>{order.customer?.name || 'Customer'}</td><td>{order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-IN') : '—'}</td><td>{formatCurrency(order.pricing?.finalTotal || 0)}</td><td><Badge variant={order.status === 'Delivered' ? 'success' : 'gold'}>{order.status}</Badge></td></tr>)}
            {recentOrders.length === 0 && <tr><td colSpan="5">{orders.length === 0 ? 'No recorded orders yet.' : 'No orders match your search.'}</td></tr>}
          </tbody></table></div>
        </div>
        <div className="admin-quick-actions-panel"><span className="admin-eyebrow">SHORTCUTS</span><h2>Quick Actions</h2>
          <button type="button" onClick={() => onSelectTab?.('products')}><Package size={17}/> Add Product <span>→</span></button>
          <button type="button" onClick={() => onSelectTab?.('orders')}><ShoppingBag size={17}/> Manage Orders <span>→</span></button>
          <button type="button" onClick={() => onSelectTab?.('inventory')}><AlertTriangle size={17}/> Update Stock <span>→</span></button>
          <button type="button" onClick={() => onSelectTab?.('analytics')}><CalendarDays size={17}/> View Reports <span>→</span></button>
        </div>
      </section>

    </div>
  );
}


/* ============================================================================
   2. ANALYTICS PANEL
   ============================================================================ */
export function AdminAnalyticsPanel({ products, orders, categories }) {
  const topProducts = useMemo(() => {
    const soldUnits = new Map();
    orders.forEach((order) => (order.items || []).forEach((item) => {
      const productId = item.id;
      if (!productId) return;
      soldUnits.set(productId, (soldUnits.get(productId) || 0) + (item.quantity || 1));
    }));
    return products
      .filter((product) => soldUnits.has(product.id))
      .map((product) => ({ ...product, recordedUnits: soldUnits.get(product.id) }))
      .sort((a, b) => b.recordedUnits - a.recordedUnits)
      .slice(0, 8);
  }, [products, orders]);

  return (
    <div className="ds-stack">
      <AdminAnalyticsCharts products={products} orders={orders} categories={categories} />

      <div className="admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Top Performing Product</th>
              <th>Category</th>
              <th>Unit Price</th>
              <th>Units Ordered</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {topProducts.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className="admin-row-product">
                    <img src={p.image} alt={p.name} className="admin-row-thumb" />
                    <strong>{p.name}</strong>
                  </div>
                </td>
                <td>{p.category}</td>
                <td>{formatCurrency(p.price)}</td>
                <td>{p.recordedUnits || 0}</td>
                <td>
                  <Badge variant={p.stock <= 10 ? 'warning' : 'success'}>
                    {p.stock} units
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ============================================================================
   3. PRODUCT & OCCASION COLLECTION MANAGEMENT PANEL
   ============================================================================ */
export function AdminProductsPanel({
  products,
  categories,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onUpdateProductOccasions,
}) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const imagePresets = useMemo(
    () =>
      products.slice(0, 12).map((p) => ({
        label: p.name.slice(0, 34),
        image: p.image,
      })),
    [products]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (q && !`${p.name} ${p.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [products, search, categoryFilter]);

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleSave = (payload) => {
    if (editingProduct) {
      onUpdateProduct(payload);
    } else {
      onAddProduct(payload);
    }
  };

  const handleToggleOccasion = (product, occasionName) => {
    const current = product.occasions || [];
    const next = current.includes(occasionName)
      ? current.filter((o) => o !== occasionName)
      : [...current, occasionName];
    onUpdateProductOccasions(product.id, next);
  };

  return (
    <div>
      <div className="admin-toolbar">
        <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', flex: 1 }}>
          <div style={{ minWidth: '220px', flex: 1, maxWidth: '340px' }}>
            <Input
              placeholder="Search products..."
              leftIcon={<Search size={15} />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            aria-label="Filter admin products by category"
            className="occasion-select"
            style={{ width: 'auto', minWidth: '190px' }}
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">All Categories ({products.length})</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <Button variant="primary" leftIcon={<Plus size={16} />} onClick={handleOpenAdd}>
          Add Product
        </Button>
      </div>

      <div className="admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Assigned Occasions</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((product) => (
              <tr key={product.id}>
                <td>
                  <div className="admin-row-product">
                    <img src={product.image} alt={product.name} className="admin-row-thumb" />
                    <div>
                      <div style={{ fontWeight: 600 }}>{product.name}</div>
                      <div className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                        {product.category}
                      </div>
                    </div>
                  </div>
                </td>
                <td><strong>{formatCurrency(product.price)}</strong></td>
                <td>{product.stock}</td>
                <td>
                  <div className="admin-occasion-toggle-grid">
                    {OCCASIONS.map((occ) => {
                      const active = (product.occasions || []).includes(occ.name);
                      return (
                        <button
                          key={occ.id}
                          type="button"
                          className={`admin-occ-toggle ${active ? 'active' : ''}`}
                          onClick={() => handleToggleOccasion(product, occ.name)}
                        >
                          {occ.name}
                        </button>
                      );
                    })}
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <button
                      type="button"
                      className="mini-qty-btn"
                      aria-label={`Edit ${product.name}`}
                      onClick={() => handleOpenEdit(product)}
                    >
                      <Edit3 size={14} />
                    </button>
                    <button
                      type="button"
                      className="mini-qty-btn"
                      aria-label={`Delete ${product.name}`}
                      style={{ color: 'var(--color-danger)' }}
                      onClick={() => onDeleteProduct(product.id, product.name)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AdminProductModal
        key={editingProduct?.id || (modalOpen ? 'new' : 'closed')}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialProduct={editingProduct}
        categories={categories}
        imagePresets={imagePresets}
        onSave={handleSave}
      />
    </div>
  );
}

/* ============================================================================
   4. CATEGORY MANAGEMENT PANEL
   ============================================================================ */
export function AdminCategoriesPanel({
  categories,
  products,
  onAddCategory,
  onRenameCategory,
  onDeleteCategory,
}) {
  const [newCategory, setNewCategory] = useState('');
  const [editingCat, setEditingCat] = useState(null);
  const [editDraft, setEditDraft] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newCategory.trim()) return;
    onAddCategory(newCategory);
    setNewCategory('');
  };

  return (
    <div className="ds-stack">
      <Card variant="ivory" header={<h3>Add New Gift Category</h3>}>
        <form
          onSubmit={handleAdd}
          style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'end' }}
        >
          <div style={{ flex: 1, minWidth: '240px' }}>
            <Input
              label="Category Name"
              placeholder="e.g., Bespoke Hampers"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            />
          </div>
          <Button type="submit" variant="primary" leftIcon={<Plus size={15} />}>
            Add Category
          </Button>
        </form>
      </Card>

      <div className="admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Category Name</th>
              <th>Assigned Products</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => {
              const count = products.filter((p) => p.category === cat).length;
              const isEditing = editingCat === cat;

              return (
                <tr key={cat}>
                  <td>
                    {isEditing ? (
                      <input
                        type="text"
                        className="input-field"
                        value={editDraft}
                        onChange={(e) => setEditDraft(e.target.value)}
                      />
                    ) : (
                      <strong>{cat}</strong>
                    )}
                  </td>
                  <td>{count} gift(s)</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      {isEditing ? (
                        <Button
                          variant="primary"
                          size="sm"
                          leftIcon={<Check size={13} />}
                          onClick={() => {
                            onRenameCategory(cat, editDraft);
                            setEditingCat(null);
                          }}
                        >
                          Save
                        </Button>
                      ) : (
                        <button
                          type="button"
                          className="mini-qty-btn"
                          aria-label={`Edit category ${cat}`}
                          onClick={() => {
                            setEditingCat(cat);
                            setEditDraft(cat);
                          }}
                        >
                          <Edit3 size={14} />
                        </button>
                      )}
                      <button
                        type="button"
                        className="mini-qty-btn"
                        aria-label={`Delete category ${cat}`}
                        style={{ color: 'var(--color-danger)' }}
                        onClick={() => onDeleteCategory(cat)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ============================================================================
   5. INVENTORY MANAGEMENT PANEL
   ============================================================================ */
export function AdminInventoryPanel({ products, onUpdateStock }) {
  const [onlyLowStock, setOnlyLowStock] = useState(false);

  const visibleProducts = useMemo(
    () => (onlyLowStock ? products.filter((p) => p.stock <= 10) : products),
    [products, onlyLowStock]
  );

  return (
    <div className="ds-stack">
      <div className="admin-toolbar">
        <div className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>
          Showing <strong>{visibleProducts.length}</strong> items · Low-stock threshold ≤ 10 units
        </div>
        <Button
          variant={onlyLowStock ? 'primary' : 'outline'}
          size="sm"
          leftIcon={<AlertTriangle size={14} />}
          onClick={() => setOnlyLowStock((prev) => !prev)}
        >
          {onlyLowStock ? 'Showing Low-Stock Only' : 'Filter Low-Stock Alerts'}
        </Button>
      </div>

      <div className="admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Availability</th>
              <th>Stock Units</th>
              <th>Quick Adjust</th>
            </tr>
          </thead>
          <tbody>
            {visibleProducts.map((p) => {
              const badge =
                p.stock === 0
                  ? { variant: 'danger', label: 'Out of Stock' }
                  : p.stock <= 10
                  ? { variant: 'warning', label: 'Low Stock' }
                  : { variant: 'success', label: 'In Stock' };

              return (
                <tr key={p.id}>
                  <td>
                    <div className="admin-row-product">
                      <img src={p.image} alt={p.name} className="admin-row-thumb" />
                      <div>
                        <strong>{p.name}</strong>
                        <div className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                          {p.category}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <Badge variant={badge.variant}>{badge.label}</Badge>
                  </td>
                  <td>
                    <strong>{p.stock}</strong> units
                  </td>
                  <td>
                    <div className="mini-qty-controls">
                      <button
                        type="button"
                        className="mini-qty-btn"
                        aria-label={`Decrease stock for ${p.name}`}
                        onClick={() => onUpdateStock(p.id, p.stock - 1)}
                      >
                        <Minus size={13} />
                      </button>
                      <button
                        type="button"
                        className="mini-qty-btn"
                        aria-label={`Increase stock for ${p.name}`}
                        onClick={() => onUpdateStock(p.id, p.stock + 1)}
                      >
                        <Plus size={13} />
                      </button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onUpdateStock(p.id, p.stock + 10)}
                      >
                        +10 Restock
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ============================================================================
   6. ORDER MANAGEMENT PANEL (Syncs live with Customer Order Tracker!)
   ============================================================================ */
export function AdminOrdersPanel({ orders, onUpdateOrderStatus }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((ord) => {
      if (statusFilter !== 'all' && ord.status !== statusFilter) return false;
      if (q && !`${ord.id} ${ord.customer?.name} ${ord.customer?.email}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [orders, search, statusFilter]);

  return (
    <div>
      <div className="admin-toolbar">
        <div style={{ minWidth: '220px', flex: 1, maxWidth: '340px' }}>
          <Input
            placeholder="Search order ID or customer..."
            leftIcon={<Search size={15} />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          aria-label="Filter orders by status"
          className="occasion-select"
          style={{ width: 'auto', minWidth: '190px' }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Statuses ({orders.length})</option>
          {ORDER_STATUS_STEPS.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      <div className="admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Update Status</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((ord) => (
              <tr key={ord.id}>
                <td><strong>{ord.id}</strong></td>
                <td>
                  <div>{ord.customer?.name}</div>
                  <div className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                    {ord.shippingAddress?.city}
                  </div>
                </td>
                <td>{ord.items?.length || 0} item(s)</td>
                <td><strong>{formatCurrency(ord.pricing?.finalTotal)}</strong></td>
                <td>
                  <select
                    aria-label={`Update status for order ${ord.id}`}
                    className="occasion-select"
                    style={{ minWidth: '175px' }}
                    value={ord.status}
                    onChange={(e) => onUpdateOrderStatus(ord.id, e.target.value)}
                  >
                    {ORDER_STATUS_STEPS.map((step) => (
                      <option key={step} value={step}>
                        {step}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<Eye size={14} />}
                    onClick={() => setSelectedOrder(ord)}
                  >
                    Inspect
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        title={`Order Details · ${selectedOrder?.id || ''}`}
        subtitle="Full itemized products, custom gift box, and live timeline"
      >
        {selectedOrder && <OrderDetailsCard order={selectedOrder} />}
      </Modal>
    </div>
  );
}

/* ============================================================================
   7. CUSTOMER MANAGEMENT PANEL
   ============================================================================ */
export function AdminCustomersPanel({ orders, customerProfile, customerAccounts = [] }) {
  const [search, setSearch] = useState('');
  const [activeCustomer, setActiveCustomer] = useState(null);

  const customers = useMemo(() => {
    const map = new Map();
    const seedAccounts =
      customerAccounts.length > 0
        ? customerAccounts
        : customerProfile?.email
        ? [customerProfile]
        : [];

    seedAccounts.forEach((acc) => {
      const emailKey = normalizeCustomerEmail(acc?.email);
      if (!emailKey) return;
      map.set(emailKey, {
        id: acc.id,
        name: acc.name || acc.email,
        email: acc.email,
        phone: acc.phone || '',
        orders: [],
        totalSpent: 0,
      });
    });

    orders.forEach((ord) => {
      const emailRaw = ord.accountEmail || ord.customer?.email;
      const emailKey = normalizeCustomerEmail(emailRaw);
      if (!emailKey) return;
      const existing = map.get(emailKey) || {
        name: ord.customer?.name || emailRaw,
        email: emailRaw,
        phone: ord.customer?.phone || '',
        orders: [],
        totalSpent: 0,
      };
      existing.orders.push(ord);
      existing.totalSpent += ord.pricing?.finalTotal || 0;
      map.set(emailKey, existing);
    });

    return Array.from(map.values());
  }, [orders, customerProfile, customerAccounts]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter((c) =>
      `${c.name} ${c.email} ${c.phone}`.toLowerCase().includes(q)
    );
  }, [customers, search]);

  return (
    <div>
      <div className="admin-toolbar">
        <div style={{ minWidth: '240px', flex: 1, maxWidth: '380px' }}>
          <Input
            placeholder="Search customers by name, email, or phone..."
            leftIcon={<Search size={15} />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Contact</th>
              <th>Orders</th>
              <th>Total Spend</th>
              <th>History</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((cust) => (
              <tr key={cust.email}>
                <td><strong>{cust.name}</strong></td>
                <td>
                  <div>{cust.email}</div>
                  <div className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                    {cust.phone}
                  </div>
                </td>
                <td>{cust.orders.length} order(s)</td>
                <td><strong>{formatCurrency(cust.totalSpent)}</strong></td>
                <td>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveCustomer(cust)}
                  >
                    View Orders
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={Boolean(activeCustomer)}
        onClose={() => setActiveCustomer(null)}
        title={`Order History · ${activeCustomer?.name || ''}`}
        subtitle={activeCustomer?.email}
      >
        {activeCustomer && activeCustomer.orders.length === 0 ? (
          <p className="text-muted">No orders recorded yet for this customer.</p>
        ) : (
          <div className="ds-stack">
            {(activeCustomer?.orders || []).map((ord) => (
              <div
                key={ord.id}
                style={{
                  padding: '0.85rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--color-beige)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <strong>{ord.id}</strong>
                  <div className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                    {ord.items?.length} item(s) · {ord.estimatedDelivery}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <Badge variant="rosewood">{ord.status}</Badge>
                  <div style={{ fontWeight: 700, marginTop: '0.25rem' }}>
                    {formatCurrency(ord.pricing?.finalTotal)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}
