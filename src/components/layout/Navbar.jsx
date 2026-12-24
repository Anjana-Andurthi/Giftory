import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Gift,
  Heart,
  LogIn,
  LogOut,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { Button } from '../common';
import './Navbar.css';

const MOBILE_NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Catalogue', to: '/shop' },
  { label: 'Occasions', to: '/occasions' },
  { label: 'Gift Box Builder', to: '/build-box' },
  { label: 'Packaging Studio', to: '/packaging' },
  { label: 'Wishlist', to: '/wishlist' },
  { label: 'Shopping Bag', to: '/cart' },
];

/**
 * Responsive Editorial Luxury Navbar with category/occasion dropdowns,
 * Wishlist active indicator, Cart link, inline quick search, and mobile drawer.
 */
export default function Navbar({
  wishlistCount = 0,
  cartCount = 0,
  isCustomerAuthenticated = false,
  customerName = '',
  onLogoutCustomer,
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const customerFirstName = (customerName || '').trim().split(/\s+/)[0] || 'Account';

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    setIsSearchOpen(false);
    setIsMobileMenuOpen(false);
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="site-header">
      <div className="announcement-bar">
        Complimentary express delivery on orders above ₹999 · Extra 10% off with code GIFT10
      </div>

      <div className="navbar-wrapper">
        <div className="container navbar-inner">
          <Link to="/" className="navbar-brand" onClick={closeMobileMenu}>
            <Gift size={22} className="navbar-brand-icon" aria-hidden="true" />
            <div className="navbar-brand-text">
              <span className="navbar-wordmark">GIFTORY</span>
              <span className="navbar-submark">Editorial Gifting</span>
            </div>
          </Link>

          <nav className="navbar-links" aria-label="Main navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `navbar-link ${isActive ? 'active' : ''}`.trim()
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/shop"
              className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`.trim()}
            >
              Catalogue
            </NavLink>

            <NavLink
              to="/occasions"
              className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`.trim()}
            >
              Occasions
            </NavLink>

            <NavLink
              to="/build-box"
              className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`.trim()}
            >
              Gift Builder
            </NavLink>

            <NavLink
              to="/wishlist"
              className={({ isActive }) =>
                `navbar-link navbar-link-icon ${isActive ? 'active' : ''}`.trim()
              }
            >
              <span>Wishlist</span>
              <Heart size={14} className="navbar-inline-icon" aria-hidden="true" />
              {wishlistCount > 0 && (
                <span className="navbar-inline-count">{wishlistCount}</span>
              )}
            </NavLink>

            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `navbar-link navbar-link-icon ${isActive ? 'active' : ''}`.trim()
              }
            >
              <span>{cartCount > 0 ? `Cart (${cartCount})` : 'Cart'}</span>
              <ShoppingBag size={14} className="navbar-inline-icon" aria-hidden="true" />
            </NavLink>
          </nav>

          <div className="navbar-actions">
            <form className="navbar-inline-search" onSubmit={handleSearchSubmit}>
              <input
                type="search"
                className="navbar-inline-search-input"
                placeholder="Search perfect gifts..."
                aria-label="Search gifts"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="submit"
                className="navbar-inline-search-btn"
                aria-label="Submit gift search"
              >
                <Search size={15} />
              </button>
            </form>

            <button
              type="button"
              className="navbar-icon-btn navbar-compact-search-toggle"
              aria-label="Toggle gift search"
              aria-expanded={isSearchOpen}
              onClick={() => setIsSearchOpen((prev) => !prev)}
            >
              {isSearchOpen ? <X size={19} /> : <Search size={19} />}
            </button>

            <Link
              to="/wishlist"
              className="navbar-icon-btn navbar-mobile-quick-icon"
              aria-label={`Wishlist (${wishlistCount} items)`}
            >
              <Heart size={19} />
              {wishlistCount > 0 && (
                <span className="navbar-count-badge">{wishlistCount}</span>
              )}
            </Link>

            <Link
              to="/cart"
              className="navbar-icon-btn navbar-mobile-quick-icon"
              aria-label={`Shopping bag (${cartCount} items)`}
            >
              <ShoppingBag size={19} />
              {cartCount > 0 && (
                <span className="navbar-count-badge">{cartCount}</span>
              )}
            </Link>

            <Link
              to="/dashboard"
              className="navbar-icon-btn"
              aria-label="Customer account dashboard"
              title="Customer Dashboard"
            >
              <User size={19} />
            </Link>

            {isCustomerAuthenticated ? (
              <div className="navbar-auth-group">
                <Link
                  to="/dashboard"
                  className="navbar-account-pill"
                  title="Open Customer Dashboard"
                >
                  <span>Hi, {customerFirstName}</span>
                </Link>
                {onLogoutCustomer && (
                  <button
                    type="button"
                    className="navbar-icon-btn"
                    aria-label="Sign out of customer account"
                    title="Sign Out"
                    onClick={onLogoutCustomer}
                  >
                    <LogOut size={17} />
                  </button>
                )}
              </div>
            ) : (
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `navbar-login-pill ${isActive ? 'active' : ''}`.trim()
                }
              >
                <LogIn size={14} />
                <span>Sign In</span>
              </NavLink>
            )}

            <button
              type="button"
              className="navbar-mobile-toggle"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Expandable Quick Search Bar (tablet/mobile) */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              className="navbar-search-bar"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="container">
                <form className="navbar-search-form" onSubmit={handleSearchSubmit}>
                  <input
                    type="search"
                    className="navbar-search-input"
                    placeholder="Search candles, keepsake journals, anniversary boxes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                  />
                  <Button type="submit" variant="primary" size="sm">
                    Search Gifts
                  </Button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Responsive Mobile Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.nav
              className="mobile-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
            >
              <div className="mobile-drawer-links">
                {MOBILE_NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `mobile-drawer-link ${isActive ? 'active' : ''}`.trim()
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <div className="mobile-drawer-divider" />
                <NavLink
                  to="/dashboard"
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `mobile-drawer-link ${isActive ? 'active' : ''}`.trim()
                  }
                >
                  Customer Dashboard
                </NavLink>
                {isCustomerAuthenticated ? (
                  <button
                    type="button"
                    className="mobile-drawer-link mobile-drawer-btn"
                    onClick={() => {
                      closeMobileMenu();
                      if (onLogoutCustomer) onLogoutCustomer();
                    }}
                  >
                    Sign Out ({customerFirstName})
                  </button>
                ) : (
                  <NavLink
                    to="/login"
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `mobile-drawer-link ${isActive ? 'active' : ''}`.trim()
                    }
                  >
                    Sign In / Create Account
                  </NavLink>
                )}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
