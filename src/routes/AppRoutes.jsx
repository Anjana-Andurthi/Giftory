import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AdminLayout from '../components/admin/AdminLayout';
import AdminRouteGuard from '../components/admin/AdminRouteGuard';
import { Loader } from '../components/common';
import MainLayout from '../components/layout/MainLayout';
import HomePage from '../pages/customer/HomePage';
import NotFoundPage from '../pages/NotFoundPage';

// Route-level code splitting keeps initial storefront bundle lean
const LoginPage = lazy(() => import('../pages/auth/LoginPage'));
const CataloguePage = lazy(() => import('../pages/customer/CataloguePage'));
const ProductDetailsPage = lazy(() => import('../pages/customer/ProductDetailsPage'));
const GiftBoxBuilderPage = lazy(() => import('../pages/customer/GiftBoxBuilderPage'));
const PackagingStudioPage = lazy(() => import('../pages/customer/PackagingStudioPage'));
const OccasionsPage = lazy(() => import('../pages/customer/OccasionsPage'));
const WishlistPage = lazy(() => import('../pages/customer/WishlistPage'));
const CartPage = lazy(() => import('../pages/customer/CartPage'));
const CheckoutPage = lazy(() => import('../pages/customer/CheckoutPage'));
const OrderConfirmationPage = lazy(() => import('../pages/customer/OrderConfirmationPage'));
const CustomerDashboardPage = lazy(() => import('../pages/customer/CustomerDashboardPage'));
const AdminDashboardPage = lazy(() => import('../pages/admin/AdminDashboardPage'));

/**
 * Central application router with route-level code splitting separating
 * Customer Storefront (MainLayout) and Role-Protected Admin Console (AdminLayout).
 */
export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader label="Preparing GIFTORY experience..." />}>
        <Routes>
          {/* Full-screen role selection and authentication portal */}
          <Route path="/login" element={<LoginPage />} />

          {/* Customer Storefront Routes */}
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="shop" element={<CataloguePage />} />
            <Route path="product/:id" element={<ProductDetailsPage />} />
            <Route path="build-box" element={<GiftBoxBuilderPage />} />
            <Route path="packaging" element={<PackagingStudioPage />} />
            <Route path="occasions" element={<OccasionsPage />} />
            <Route path="occasions/:occasionId" element={<OccasionsPage />} />
            <Route path="wishlist" element={<WishlistPage />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="order-confirmation/:orderId" element={<OrderConfirmationPage />} />
            <Route path="dashboard" element={<CustomerDashboardPage />} />
            <Route path="orders" element={<CustomerDashboardPage defaultTab="orders" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* Separate Admin Console Route Tree (lazy-loaded with Recharts) */}
          <Route
            path="/admin"
            element={
              <AdminRouteGuard>
                <AdminLayout>
                  <AdminDashboardPage />
                </AdminLayout>
              </AdminRouteGuard>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
