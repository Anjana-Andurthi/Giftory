import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import AdminLayout from '../components/admin/AdminLayout';
import AdminRouteGuard from '../components/admin/AdminRouteGuard';
import MainLayout from '../components/layout/MainLayout';
import { GiftBuilderProvider } from '../context/GiftBuilderContext';
import { ShopProvider } from '../context/ShopContext';
import { PRODUCTS } from '../data/mockCatalog';
import { useShop } from '../hooks/useShop';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import LoginPage from '../pages/auth/LoginPage';
import CheckoutPage from '../pages/customer/CheckoutPage';
import CartPage from '../pages/customer/CartPage';
import CustomerDashboardPage from '../pages/customer/CustomerDashboardPage';
import HomePage from '../pages/customer/HomePage';
import OrderConfirmationPage from '../pages/customer/OrderConfirmationPage';
import WishlistPage from '../pages/customer/WishlistPage';

function TestOrderHelper({ product }) {
  const { addToCart } = useShop();
  return (
    <div>
      <button type="button" onClick={() => addToCart(product, 1)}>
        Seed Bag Item
      </button>
      <Link to="/checkout">Go Checkout</Link>
    </div>
  );
}

function renderWithRouter(initialEntries) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <ShopProvider>
        <GiftBuilderProvider>
          <TestOrderHelper product={PRODUCTS[0]} />
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<HomePage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="checkout" element={<CheckoutPage />} />
              <Route path="order-confirmation/:orderId" element={<OrderConfirmationPage />} />
              <Route path="wishlist" element={<WishlistPage />} />
              <Route path="cart" element={<CartPage />} />
              <Route path="dashboard" element={<CustomerDashboardPage />} />
            </Route>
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
        </GiftBuilderProvider>
      </ShopProvider>
    </MemoryRouter>
  );
}

describe('Customer & Admin Login, Home Redirect, and Dashboards', () => {
  it('redirects customer to the Home Page after signing in and shows signed-in state in Navbar & Customer Dashboard', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/login']);

    await user.click(screen.getByRole('button', { name: /Sign In & Open Home Page/i }));

    // Customer is redirected to the Home Page (/)
    await waitFor(() =>
      expect(screen.getByText(/The GIFTORY Signature Collection/i)).toBeInTheDocument()
    );
    expect(window.localStorage.getItem('giftory_customer_auth')).toBe('true');

    // Navbar updates to show customer greeting and allow opening Customer Dashboard
    expect(screen.getByText(/Hi, Ananya/i)).toBeInTheDocument();
    await user.click(screen.getByText(/Hi, Ananya/i));

    await waitFor(() =>
      expect(
        screen.getByRole('heading', { name: /Welcome back, Ananya Sharma/i })
      ).toBeInTheDocument()
    );
    expect(screen.getByText(/Signed In · Atelier Member/i)).toBeInTheDocument();

    // Sign out from Customer Dashboard
    await user.click(screen.getByRole('button', { name: 'Sign Out' }));
    expect(window.localStorage.getItem('giftory_customer_auth')).toBe('false');
    expect(screen.getByText(/Guest Preview/i)).toBeInTheDocument();
  });

  it('allows creating a new customer account, redirects to Home Page, and updates Customer Dashboard profile', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/login']);

    await user.click(screen.getByRole('button', { name: /Create Account/i }));

    const nameInput = screen.getByLabelText(/Full Name/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'Riya Kapoor');

    const emailInput = screen.getByLabelText(/Email Address/i);
    await user.clear(emailInput);
    await user.type(emailInput, 'riya.kapoor@example.com');

    await user.click(screen.getByRole('button', { name: /Create Account & Open Home Page/i }));

    await waitFor(() =>
      expect(screen.getByText(/The GIFTORY Signature Collection/i)).toBeInTheDocument()
    );
    expect(screen.getByText(/Hi, Riya/i)).toBeInTheDocument();

    await user.click(screen.getByText(/Hi, Riya/i));
    await waitFor(() =>
      expect(
        screen.getByRole('heading', { name: /Welcome back, Riya Kapoor/i })
      ).toBeInTheDocument()
    );
  });

  it('logs in as Admin via /login and opens the Admin Dashboard', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/login']);

    await user.click(screen.getByRole('tab', { name: /Admin Login/i }));
    await user.click(screen.getByRole('button', { name: /Sign In to Admin Dashboard/i }));

    await waitFor(() =>
      expect(screen.getByText(/Total Revenue/i)).toBeInTheDocument()
    );
    expect(window.localStorage.getItem('giftory_admin_auth')).toBe('true');
  });

  it('keeps each customer orders separate across accounts', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/login']);

    // 1. Amani creates a new account -> sees 0 existing orders in Amani's dashboard
    await user.click(screen.getByRole('button', { name: /Create Account/i }));
    await user.type(screen.getByLabelText(/Full Name/i), 'Amani Bathini');
    await user.type(screen.getByLabelText(/Email Address/i), 'amani@example.com');
    await user.type(screen.getByLabelText(/Phone Number/i), '+91 90001 12345');
    await user.click(screen.getByRole('button', { name: /Create Account & Open Home Page/i }));

    await waitFor(() =>
      expect(screen.getByText(/Hi, Amani/i)).toBeInTheDocument()
    );

    await user.click(screen.getByText(/Hi, Amani/i));
    await waitFor(() =>
      expect(
        screen.getByRole('heading', { name: /Welcome back, Amani Bathini/i })
      ).toBeInTheDocument()
    );

    expect(screen.getByText(/No orders placed under/i)).toBeInTheDocument();
    expect(screen.queryByText(/GFT-ORD-8421/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/GFT-ORD-7914/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/GFT-ORD-8510/i)).not.toBeInTheDocument();

    // 2. Amani adds an item to cart and places a simulated order at Checkout
    await user.click(screen.getByRole('button', { name: 'Seed Bag Item' }));
    await user.click(screen.getByRole('link', { name: 'Go Checkout' }));

    await waitFor(() =>
      expect(screen.getByLabelText(/Street Address/i)).toBeInTheDocument()
    );
    // Amani should NOT inherit Ananya's saved street address
    expect(screen.getByLabelText(/Street Address/i)).toHaveValue('');

    await user.type(screen.getByLabelText(/Street Address/i), '22 Jubilee Hills');
    await user.type(screen.getByLabelText(/^City/i), 'Hyderabad');
    await user.type(screen.getByLabelText(/^State/i), 'Telangana');
    await user.type(screen.getByLabelText(/PIN Code/i), '500033');
    await user.click(screen.getByRole('button', { name: /Place Simulated Order/i }));

    await waitFor(
      () => expect(screen.getByText(/Simulated Order Confirmed/i)).toBeInTheDocument(),
      { timeout: 3000 }
    );

    const amaniOrderId =
      screen.getAllByText(/GFT-ORD-\d+/i)[0].textContent?.match(/GFT-ORD-\d+/i)?.[0] || '';
    expect(amaniOrderId).toMatch(/^GFT-ORD-\d+$/);

    // Dismiss any confirmation toast before asserting customer-specific dashboard state
    screen
      .queryAllByRole('button', { name: /Dismiss notification/i })
      .forEach((btn) => btn.click());

    await user.click(screen.getByText(/Hi, Amani/i));
    await waitFor(() =>
      expect(
        screen.getByRole('heading', { name: /Welcome back, Amani Bathini/i })
      ).toBeInTheDocument()
    );
    expect(
      screen.getByText(new RegExp(`Latest Order · ${amaniOrderId}`))
    ).toBeInTheDocument();

    // 3. Switch to Kabir Mehta -> sees ONLY Kabir's order (GFT-ORD-7914), never Amani's
    await user.click(screen.getByRole('button', { name: 'Sign Out' }));
    await user.click(screen.getByRole('button', { name: /Sign In \/ Register/i }));
    await user.click(screen.getByRole('button', { name: 'Kabir Mehta' }));
    await user.click(screen.getByRole('button', { name: /Sign In & Open Home Page/i }));

    await waitFor(() =>
      expect(screen.getByText(/Hi, Kabir/i)).toBeInTheDocument()
    );

    await user.click(screen.getByText(/Hi, Kabir/i));
    await waitFor(() =>
      expect(
        screen.getByRole('heading', { name: /Welcome back, Kabir Mehta/i })
      ).toBeInTheDocument()
    );

    expect(screen.getByText(/Latest Order · GFT-ORD-7914/i)).toBeInTheDocument();
    expect(screen.queryByText(new RegExp(amaniOrderId))).not.toBeInTheDocument();
    expect(screen.queryByText(/GFT-ORD-8421/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/GFT-ORD-8510/i)).not.toBeInTheDocument();

    // 4. Switch back to Amani Bathini -> Amani's order is still there, and not Kabir's/Ananya's
    await user.click(screen.getByRole('button', { name: 'Sign Out' }));
    await user.click(screen.getByRole('button', { name: /Sign In \/ Register/i }));
    await user.click(screen.getByRole('button', { name: 'Amani Bathini' }));
    await user.click(screen.getByRole('button', { name: /Sign In & Open Home Page/i }));

    await waitFor(() =>
      expect(screen.getByText(/Hi, Amani/i)).toBeInTheDocument()
    );
    await user.click(screen.getByText(/Hi, Amani/i));
    await waitFor(() =>
      expect(
        screen.getByRole('heading', { name: /Welcome back, Amani Bathini/i })
      ).toBeInTheDocument()
    );
    expect(
      screen.getByText(new RegExp(`Latest Order · ${amaniOrderId}`))
    ).toBeInTheDocument();
    expect(screen.queryByText(/GFT-ORD-7914/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/GFT-ORD-8421/i)).not.toBeInTheDocument();
  });

  it('renders editorial Wishlist hero, 4 saved gifts, Quick View, Add to Bag, and isolates wishlists per customer', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/wishlist']);

    await waitFor(() =>
      expect(screen.getByRole('heading', { name: /My Wishlist/i })).toBeInTheDocument()
    );
    expect(screen.getByText(/Saved Gifts \(4\)/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Birthday Ideas$/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Anniversary Dreams$/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Gifts for Mom$/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^My Favorites$/i })).toBeInTheDocument();

    // Open Quick View modal on the first saved gift
    const quickViewButtons = screen.getAllByRole('button', { name: /Quick View/i });
    await user.click(quickViewButtons[0]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Close modal/i }));

    // Add first saved gift directly to bag
    const addToBagButtons = screen.getAllByRole('button', { name: /Add to Bag/i });
    await user.click(addToBagButtons[0]);
    expect(JSON.parse(window.localStorage.getItem('giftory_cart')).length).toBeGreaterThan(0);

    // Switch to Kabir Mehta via Sign In -> Kabir sees Kabir's 2 saved gifts, not Ananya's 4
    await user.click(screen.getByRole('link', { name: /Sign In/i }));
    await user.click(screen.getByRole('button', { name: 'Kabir Mehta' }));
    await user.click(screen.getByRole('button', { name: /Sign In & Open Home Page/i }));
    await waitFor(() => expect(screen.getByText(/Hi, Kabir/i)).toBeInTheDocument());

    await user.click(screen.getAllByRole('link', { name: /Wishlist/i })[0]);
    await waitFor(() =>
      expect(screen.getByText(/Saved Gifts \(2\)/i)).toBeInTheDocument()
    );
  });

  it('renders editorial Shopping Bag hero, quantity controls, coupons, Save for Later, Recommended gifts, and Move to Wishlist', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/cart']);

    // Starts empty with empty-bag message, trust strip, and Recommended for You cards
    await waitFor(() =>
      expect(screen.getByRole('heading', { level: 1, name: /Your Shopping Bag/i })).toBeInTheDocument()
    );
    expect(screen.getByText(/0 ITEMS IN YOUR BAG/i)).toBeInTheDocument();
    expect(screen.getByText(/Your shopping bag is currently empty/i)).toBeInTheDocument();
    expect(screen.getByText(/Recommended for You/i)).toBeInTheDocument();

    // Add a gift from Recommended for You
    const recAddBtns = screen.getAllByRole('button', { name: /Add to Bag/i });
    await user.click(recAddBtns[0]);

    await waitFor(() =>
      expect(screen.getByText(/1 ITEM IN YOUR BAG/i)).toBeInTheDocument()
    );
    expect(screen.getByText(/Add a little more love!/i)).toBeInTheDocument();

    // Quantity increment works and decrement prevents going below 1
    const decBtn = screen.getByRole('button', { name: /Decrease .* quantity/i });
    expect(decBtn).toBeDisabled();

    const incBtn = screen.getByRole('button', { name: /Increase .* quantity/i });
    await user.click(incBtn);
    await waitFor(() =>
      expect(screen.getByText(/2 ITEMS IN YOUR BAG/i)).toBeInTheDocument()
    );
    expect(decBtn).not.toBeDisabled();

    // Apply coupon code and confirm live discount row
    await user.click(screen.getByRole('button', { name: /GIFT10/i }));
    expect(screen.getByText(/Promo Discount \(GIFT10\)/i)).toBeInTheDocument();

    // Move all items from summary to wishlist
    await user.click(screen.getByRole('button', { name: /Move to Wishlist/i }));
    await waitFor(() =>
      expect(screen.getByText(/Your shopping bag is currently empty/i)).toBeInTheDocument()
    );
  });
});
