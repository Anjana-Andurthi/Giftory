import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AdminAnalyticsPanel,
  AdminCategoriesPanel,
  AdminCustomersPanel,
  AdminInventoryPanel,
  AdminOrdersPanel,
  AdminOverviewPanel,
  AdminProductsPanel,
} from '../../components/admin/AdminManagementPanels';
import { ADMIN_TABS } from '../../components/admin/adminNavigation';
import { SectionHeader } from '../../components/common';
import { useShop } from '../../hooks/useShop';

/**
 * Full GIFTORY Admin Dashboard (/admin).
 * Includes Overview KPIs, Recharts Analytics, Product CRUD, Category CRUD,
 * Inventory alerts & updates, Live Order Management, and Customer History.
 */
export default function AdminDashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    products,
    categories,
    orders,
    customerAccounts,
    customerProfile,
    addProduct,
    updateProduct,
    deleteProduct,
    updateProductStock,
    updateProductOccasions,
    addCategory,
    renameCategory,
    deleteCategory,
    updateOrderStatus,
  } = useShop();

  const activeTab = searchParams.get('tab') || 'overview';
  const activeTabInfo = ADMIN_TABS.find((t) => t.id === activeTab) || ADMIN_TABS[0];

  const handleSelectTab = (tabId) => {
    const next = new URLSearchParams(searchParams);
    if (tabId === 'overview') {
      next.delete('tab');
    } else {
      next.set('tab', tabId);
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <motion.div
      key={activeTab}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {activeTab === 'overview' && (
        <div className="admin-reference-heading">
          <div><span className="admin-heading-kicker">GIFTORY BUSINESS CONTROL CENTRE</span><h1>Admin Dashboard</h1><p>Overview of your gifting business.</p></div>
          <div className="admin-reference-date">Business overview <span>✦</span> Live workspace</div>
        </div>
      )}
      {activeTab !== 'overview' && (
  <div className="admin-page-heading">
    <SectionHeader
      eyebrow="GIFTORY ADMINISTRATION"
      title={activeTabInfo.label}
      subtitle="Manage your gift collections, customers, orders and store performance."
    />
    <span className="admin-heading-accent" />
  </div>
)}
      {activeTab === 'overview' && (
        <AdminOverviewPanel
          products={products}
          orders={orders}
          categories={categories}
          customerAccounts={customerAccounts}
          onSelectTab={handleSelectTab}
        />
      )}

      {activeTab === 'analytics' && (
        <AdminAnalyticsPanel
          products={products}
          orders={orders}
          categories={categories}
        />
      )}

      {activeTab === 'products' && (
        <AdminProductsPanel
          products={products}
          categories={categories}
          onAddProduct={addProduct}
          onUpdateProduct={updateProduct}
          onDeleteProduct={deleteProduct}
          onUpdateProductOccasions={updateProductOccasions}
        />
      )}

      {activeTab === 'categories' && (
        <AdminCategoriesPanel
          categories={categories}
          products={products}
          onAddCategory={addCategory}
          onRenameCategory={renameCategory}
          onDeleteCategory={deleteCategory}
        />
      )}

      {activeTab === 'inventory' && (
        <AdminInventoryPanel
          products={products}
          onUpdateStock={updateProductStock}
        />
      )}

      {activeTab === 'orders' && (
        <AdminOrdersPanel
          orders={orders}
          onUpdateOrderStatus={updateOrderStatus}
        />
      )}

      {activeTab === 'customers' && (
        <AdminCustomersPanel
          orders={orders}
          customerAccounts={customerAccounts}
          customerProfile={customerProfile}
        />
      )}
    </motion.div>
  );
}
