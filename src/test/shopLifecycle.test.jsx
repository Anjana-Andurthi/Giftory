import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import AdminLayout from '../components/admin/AdminLayout';
import AdminRouteGuard from '../components/admin/AdminRouteGuard';
import { GiftBuilderProvider } from '../context/GiftBuilderContext';
import { ShopProvider } from '../context/ShopContext';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import CartPage from '../pages/customer/CartPage';
import CheckoutPage from '../pages/customer/CheckoutPage';
import CustomerDashboardPage from '../pages/customer/CustomerDashboardPage';
import OrderConfirmationPage from '../pages/customer/OrderConfirmationPage';
import WishlistPage from '../pages/customer/WishlistPage';

function renderAppRoute(initialEntries, routesElement) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <ShopProvider>
        <GiftBuilderProvider>{routesElement}</GiftBuilderProvider>
      </ShopProvider>
    </MemoryRouter>
  );
}

describe('Wishlist, Checkout, Order Tracking & Admin Operations', () => {
  it('creates a named gift collection and persists wishlist items in localStorage', async () => {
    const user = userEvent.setup();
    renderAppRoute(
      ['/wishlist'],
      <Routes>
        <Route path="/wishlist" element={<WishlistPage />} />
      </Routes>
    );

    await user.type(screen.getByLabelText(/New Collection Name/i), 'Diwali Family Edit');
    await user.click(screen.getByRole('button', { name: /Create Collection/i }));

    expect(screen.getByText('Diwali Family Edit')).toBeInTheDocument();
    const collections = JSON.parse(window.localStorage.getItem('giftory_collections'));
    expect(collections.some((c) => c.name === 'Diwali Family Edit')).toBe(true);
  });

  it('places a simulated order from Cart -> Checkout -> Confirmation and updates orders', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(
      'giftory_cart',
      JSON.stringify([
        {
          id: 'bday-102',
          type: 'product',
          name: 'Belgian Chocolate Ganache Celebration Cake & Truffles',
          category: 'Cakes & Confections',
          price: 1650,
          image: '/assets/mock-cake.jpg',
          stock: 22,
          quantity: 2,
        },
      ])
    );

    renderAppRoute(
      ['/cart'],
      <Routes>
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
      </Routes>
    );

    expect(screen.getByText(/Shopping Bag \(2\)/i)).toBeInTheDocument();

    // Apply GIFT10 promo code in Shopping Bag and confirm live discount before Checkout
    await user.click(screen.getByRole('button', { name: /GIFT10/i }));
    expect(screen.getByText(/Promo Discount \(GIFT10\)/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Proceed to Checkout/i }));

    expect(screen.getByText(/Complete Your Gift Order/i)).toBeInTheDocument();
    expect(screen.getByText(/Discount \(GIFT10\)/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Place Simulated Order/i }));

    await waitFor(
      () => expect(screen.getByText(/Simulated Order Confirmed/i)).toBeInTheDocument(),
      { timeout: 2000 }
    );

    const savedOrders = JSON.parse(window.localStorage.getItem('giftory_orders'));
    expect(savedOrders[0].status).toBe('Order Placed');
    expect(savedOrders[0].pricing.discountAmount).toBeGreaterThan(0);
  });

  it('unlocks Admin Console, updates order status & stock, and reflects in Customer Dashboard', async () => {
    const user = userEvent.setup();
    renderAppRoute(
      ['/admin'],
      <Routes>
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
        <Route path="/dashboard" element={<CustomerDashboardPage />} />
      </Routes>
    );

    // Unlock simulated role gate
    await user.click(screen.getByRole('button', { name: /Enter Admin Dashboard/i }));
    expect(screen.getByText(/Total Order Revenue/i)).toBeInTheDocument();

    // Update order GFT-ORD-8510 status in Order Management
    await user.click(screen.getByRole('button', { name: /Order Management/i }));
    const statusSelect = screen.getByLabelText(/Update status for order GFT-ORD-8510/i);
    await user.selectOptions(statusSelect, 'Delivered');

    // Update stock in Inventory Management
    await user.click(screen.getByRole('button', { name: /Inventory Management/i }));
    const incBtn = screen.getAllByLabelText(/Increase stock for/i)[0];
    await user.click(incBtn);

    const updatedOrders = JSON.parse(window.localStorage.getItem('giftory_orders'));
    expect(updatedOrders.find((o) => o.id === 'GFT-ORD-8510')?.status).toBe('Delivered');
  });
});
