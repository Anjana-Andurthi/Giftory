import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ToastContainer } from '../common';
import { useShop } from '../../hooks/useShop';
import Navbar from './Navbar';
import Footer from './Footer';

/**
 * Primary application shell wrapping storefront routes with sticky Navbar,
 * live wishlist/cart badge counts, editorial Footer, and Toast notifications.
 */
export default function MainLayout() {
  const { pathname } = useLocation();
  const {
    wishlistCount,
    cartCount,
    isCustomerAuthenticated,
    customerProfile,
    logoutCustomer,
    toasts,
    dismissToast,
  } = useShop();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar
        wishlistCount={wishlistCount}
        cartCount={cartCount}
        isCustomerAuthenticated={isCustomerAuthenticated}
        customerName={customerProfile?.name}
        onLogoutCustomer={logoutCustomer}
      />
      <main id="main-content" className="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
