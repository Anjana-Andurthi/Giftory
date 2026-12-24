import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { useShop } from '../../hooks/useShop';
import { Badge, Button, ToastContainer } from '../common';
import { ADMIN_TABS } from './adminNavigation';
import './AdminLayout.css';

/**
 * Dedicated Admin Portal layout separate from the Customer Storefront Navbar/Footer.
 */
export default function AdminLayout({ children }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { setAdminAuthenticated, toasts, dismissToast, products, orders } = useShop();

  const activeTab = searchParams.get('tab') || 'overview';
  const lowStockCount = products.filter((p) => p.stock <= 10).length;
  const pendingOrdersCount = orders.filter((o) => o.status !== 'Delivered').length;

  const handleTabChange = (tabId) => {
    const next = new URLSearchParams(searchParams);
    if (tabId === 'overview') {
      next.delete('tab');
    } else {
      next.set('tab', tabId);
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar" aria-label="Admin sidebar navigation">
        <div>
          <div className="admin-brand-block">
            <div className="admin-wordmark">GIFTORY</div>
            <div className="admin-sub-label">Admin Atelier Console</div>
          </div>

          <nav className="admin-nav-stack">
            {ADMIN_TABS.map((tab) => {
              const Icon = tab.icon;
              const badge =
                tab.id === 'inventory' && lowStockCount > 0
                  ? lowStockCount
                  : tab.id === 'orders' && pendingOrdersCount > 0
                  ? pendingOrdersCount
                  : null;

              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`admin-nav-item ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => handleTabChange(tab.id)}
                >
                  <span className="admin-nav-left">
                    <Icon size={16} />
                    <span>{tab.label}</span>
                  </span>
                  {badge !== null && (
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        padding: '1px 6px',
                        borderRadius: '999px',
                        backgroundColor:
                          activeTab === tab.id
                            ? 'rgba(250,246,240,0.2)'
                            : 'var(--color-primary-tint)',
                      }}
                    >
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="admin-sidebar-footer">
          <Link to="/">
            <Button variant="outline" size="sm" fullWidth leftIcon={<ArrowLeft size={14} />}>
              Customer Storefront
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="sm"
            fullWidth
            leftIcon={<Lock size={14} />}
            onClick={() => setAdminAuthenticated(false)}
          >
            Logout
          </Button>
        </div>
      </aside>

      <div className="admin-main-col">
        <header className="admin-topbar">
          <div className="admin-topbar-brandline">
            <Badge variant="gold">ADMIN ATELIER</Badge>
            <span>Thoughtfully managing every detail.</span>
          </div>

          <details className="admin-profile-menu">
            <summary><span className="admin-profile-avatar">A</span><span>Administrator</span><span>⌄</span></summary>
            <div className="admin-profile-dropdown">
              <Link to="/login?role=admin">Account Access</Link>
              <button type="button" onClick={() => setAdminAuthenticated(false)}>Logout</button>
            </div>
          </details>
        </header>

        {/* Mobile Tab Strip */}
        <div className="admin-mobile-tabs" role="tablist" aria-label="Admin sections">
          {ADMIN_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`cat-pill ${activeTab === tab.id ? 'active' : ''}`}
              style={{ whiteSpace: 'nowrap' }}
              onClick={() => handleTabChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <main className="admin-workspace">{children}</main>
      </div>

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
