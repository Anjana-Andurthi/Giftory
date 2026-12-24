import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Gift,
  Headphones,
  Heart,
  Lock,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import CartItemRow from '../../components/cart/CartItemRow';
import CartSummaryCard from '../../components/cart/CartSummaryCard';
import { Button } from '../../components/common';
import { useGiftBuilder } from '../../hooks/useGiftBuilder';
import { useShop } from '../../hooks/useShop';
import { formatCurrency } from '../../utils/formatCurrency';
import heroGiftboxEditorialImg from '../../assets/hero-giftbox-editorial.jpg';
import prodPinkRosesImg from '../../assets/prod-pink-roses.jpg';
import './CartPage.css';

const TRUST_HIGHLIGHTS = [
  { icon: Gift, label: 'Premium Gift Wrapping' },
  { icon: Truck, label: 'Free Delivery on Orders Above ₹999' },
  { icon: Lock, label: 'Secure Payments' },
  { icon: Headphones, label: 'Dedicated Support' },
];

function RibbonBowDividerIcon() {
  return (
    <svg
      width="26"
      height="16"
      viewBox="0 0 26 16"
      fill="none"
      aria-hidden="true"
      className="cart-bow-svg"
    >
      <path
        d="M13 8C10 2.5 3.5 1.5 2.5 5.2C1.7 8.2 7 10 13 8ZM13 8C16 2.5 22.5 1.5 23.5 5.2C24.3 8.2 19 10 13 8Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.6 8.6L8.2 14.5M14.4 8.6L17.8 14.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle cx="13" cy="8" r="1.5" fill="currentColor" />
    </svg>
  );
}

/**
 * Editorial Rosewood & Ivory Shopping Bag Page (/cart).
 * Features floral gift-box hero banner, horizontal gift cards, sticky order summary,
 * "Add a little more love!" CTA strip, trust bar, and "Recommended for You" product shelf.
 */
export default function CartPage() {
  const navigate = useNavigate();
  const {
    products,
    cart,
    cartCount,
    cartCouponCode,
    cartTotals,
    wishlistIds,
    updateCartQty,
    removeFromCart,
    addToCart,
    toggleWishlist,
    saveCartItemForLater,
    moveAllCartToWishlist,
    moveWishlistItemToCart,
    applyCartCoupon,
    clearCartCoupon,
  } = useShop();

  const { loadCustomBoxForEdit } = useGiftBuilder();

  const handleEditCustomBox = (customBox) => {
    loadCustomBoxForEdit(customBox);
    navigate('/build-box');
  };

  const catalogById = useMemo(() => {
    const map = new Map();
    products.forEach((p) => map.set(p.id, p));
    return map;
  }, [products]);

  const savedWishlistProducts = useMemo(
    () =>
      wishlistIds
        .map((id) => catalogById.get(id))
        .filter((p) => p && !cart.some((c) => c.id === p.id))
        .slice(0, 4),
    [wishlistIds, catalogById, cart]
  );

  const recommendedProducts = useMemo(() => {
    const inCartIds = new Set(cart.map((item) => item.id));
    const candidates = products.filter((p) => !inCartIds.has(p.id) && p.stock > 0);
    const featured = candidates.filter((p) => p.isBestSeller || p.isNewArrival);
    const pool = featured.length >= 4 ? featured : candidates;
    return pool.slice(0, 4);
  }, [products, cart]);

  return (
    <div className="cart-editorial-page">
      {/* 1. FLORAL HERO BANNER */}
      <section className="cart-hero-banner">
        <div className="cart-hero-media-left" aria-hidden="true">
          <img
            src={heroGiftboxEditorialImg}
            alt=""
            className="cart-hero-photo"
          />
          <div className="cart-hero-vignette-left" />
        </div>

        <div className="cart-hero-media-right" aria-hidden="true">
          <img
            src={prodPinkRosesImg}
            alt=""
            className="cart-hero-photo-right"
          />
          <div className="cart-hero-vignette-right" />
        </div>

        <div className="container cart-hero-inner">
          <motion.div
            className="cart-hero-center"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="cart-hero-title">
              <span>Your Shopping Bag</span>
              <Heart size={28} strokeWidth={1.7} className="cart-hero-heart" aria-hidden="true" />
            </h1>
            <p className="cart-hero-subtitle">
              Beautiful gifts, waiting to make someone smile.
            </p>

            <div className="cart-hero-divider" aria-hidden="true">
              <span className="cart-divider-line" />
              <RibbonBowDividerIcon />
              <span className="cart-divider-line" />
            </div>

            <span className="cart-count-pill">
              {cartCount} {cartCount === 1 ? 'ITEM' : 'ITEMS'} IN YOUR BAG
            </span>
          </motion.div>
        </div>
      </section>

      {/* 2. MAIN TWO-COLUMN SHOPPING BAG OR EMPTY STATE */}
      <section className="cart-main-section">
        <div className="container">
          {cart.length === 0 ? (
            <motion.div
              className="cart-empty-card"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="cart-empty-icon">
                <ShoppingBag size={30} strokeWidth={1.65} />
              </div>
              <h2 className="cart-empty-title">Your shopping bag is currently empty</h2>
              <p className="cart-empty-desc">
                Explore our handcrafted hampers, fine fragrances, fresh blooms, or compose a bespoke gift box wrapped in rosewood silk.
              </p>

              <div className="cart-empty-actions">
                <Link to="/shop">
                  <Button variant="primary" size="lg" rightIcon={<ArrowRight size={16} />}>
                    Explore Catalogue
                  </Button>
                </Link>
                <Link to="/build-box">
                  <Button variant="outline" size="lg" leftIcon={<Gift size={16} />}>
                    Build Your Gift Box
                  </Button>
                </Link>
              </div>
            </motion.div>
          ) : (
            <div className="cart-editorial-layout">
              {/* LEFT COLUMN: PRODUCT LIST + ADD A LITTLE MORE LOVE */}
              <div className="cart-left-column">
                <div className="cart-bag-bar">
                  <span className="cart-bag-bar-title">
                    <Sparkles size={14} aria-hidden="true" />
                    <span>Shopping Bag ({cartCount})</span>
                  </span>
                  <div className="cart-bag-bar-links">
                    <Link to="/shop" className="cart-bag-bar-link">
                      + Browse Gifts
                    </Link>
                    <Link to="/build-box" className="cart-bag-bar-link">
                      + Build Custom Box
                    </Link>
                  </div>
                </div>

                <div className="cart-items-stack">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -24, scale: 0.97 }}
                        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <CartItemRow
                          item={item}
                          catalogProduct={catalogById.get(item.id) || null}
                          onUpdateQty={updateCartQty}
                          onRemove={removeFromCart}
                          onSaveForLater={saveCartItemForLater}
                          onEditCustomBox={handleEditCustomBox}
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* 3. ADD A LITTLE MORE LOVE PROMO STRIP */}
                <motion.div
                  className="cart-love-strip"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, delay: 0.08 }}
                >
                  <div className="cart-love-left">
                    <div className="cart-love-icon">
                      <Gift size={22} strokeWidth={1.7} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="cart-love-heading">Add a little more love!</h3>
                      <p className="cart-love-sub">Explore more premium gifts.</p>
                    </div>
                  </div>

                  <Link to="/shop" className="cart-continue-btn">
                    <span>Continue Shopping</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </motion.div>
              </div>

              {/* RIGHT COLUMN: STICKY ORDER SUMMARY */}
              <CartSummaryCard
                cartTotals={cartTotals}
                itemCount={cartCount}
                couponCode={cartCouponCode}
                onApplyCoupon={applyCartCoupon}
                onClearCoupon={clearCartCoupon}
                onMoveAllToWishlist={moveAllCartToWishlist}
                actionButton={
                  <Link to="/checkout">
                    <Button
                      variant="primary"
                      size="lg"
                      fullWidth
                      rightIcon={<ArrowRight size={17} />}
                    >
                      Proceed to Checkout
                    </Button>
                  </Link>
                }
              />
            </div>
          )}

          {/* QUICK MOVE FROM WISHLIST STRIP (when user has saved items not yet in bag) */}
          {savedWishlistProducts.length > 0 && (
            <div className="cart-wishlist-quick-strip">
              <div className="cart-wishlist-quick-head">
                <div className="cart-wishlist-quick-title">
                  <Heart size={16} aria-hidden="true" />
                  <span>From Your Wishlist — Ready to Move to Bag</span>
                </div>
                <Link to="/wishlist" className="cart-wishlist-view-link">
                  View Full Wishlist →
                </Link>
              </div>

              <div className="cart-wishlist-quick-grid">
                {savedWishlistProducts.map((wishItem) => (
                  <div key={wishItem.id} className="cart-wishlist-mini-card">
                    <img
                      src={wishItem.image}
                      alt={wishItem.name}
                      className="cart-wishlist-mini-photo"
                    />
                    <div className="cart-wishlist-mini-body">
                      <Link to={`/product/${wishItem.id}`} className="cart-wishlist-mini-name">
                        {wishItem.name}
                      </Link>
                      <span className="cart-wishlist-mini-price">
                        {formatCurrency(wishItem.price)}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="cart-wishlist-mini-move"
                      disabled={wishItem.stock <= 0}
                      onClick={() => moveWishlistItemToCart(wishItem)}
                    >
                      Move to Bag
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. CUSTOMER TRUST SECTION */}
      <section className="cart-trust-section" aria-label="Customer assurances">
        <div className="container">
          <div className="cart-trust-grid">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="cart-trust-item">
                  <Icon size={20} strokeWidth={1.65} className="cart-trust-icon" aria-hidden="true" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. RECOMMENDED FOR YOU */}
      <section className="cart-recommended-section">
        <div className="cart-corner-floral cart-corner-left" aria-hidden="true" />
        <div className="cart-corner-floral cart-corner-right" aria-hidden="true" />

        <div className="container">
          <div className="cart-rec-header">
            <div className="cart-rec-bow-row" aria-hidden="true">
              <span className="cart-divider-line" />
              <RibbonBowDividerIcon />
              <span className="cart-divider-line" />
            </div>
            <h2 className="cart-rec-title">Recommended for You</h2>
          </div>

          <div className="cart-rec-grid">
            {recommendedProducts.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              const hasDiscount =
                Boolean(product.originalPrice) && product.originalPrice > product.price;
              const discountPercent =
                product.discountPercent ||
                (hasDiscount
                  ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                  : 0);

              return (
                <article key={product.id} className="cart-rec-card">
                  <div className="cart-rec-photo-wrap">
                    <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="cart-rec-photo"
                        loading="lazy"
                      />
                    </Link>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.84 }}
                      className={`cart-rec-heart ${isWishlisted ? 'saved' : ''}`}
                      aria-label={
                        isWishlisted
                          ? `Remove ${product.name} from wishlist`
                          : `Save ${product.name} to wishlist`
                      }
                      onClick={() => toggleWishlist(product)}
                    >
                      <Heart
                        size={16}
                        fill={isWishlisted ? 'currentColor' : 'none'}
                        strokeWidth={1.85}
                      />
                    </motion.button>
                  </div>

                  <div className="cart-rec-body">
                    <h3 className="cart-rec-name">
                      <Link to={`/product/${product.id}`}>{product.name}</Link>
                    </h3>

                    <div className="cart-rec-pricing">
                      <span className="cart-rec-price">{formatCurrency(product.price)}</span>
                      {hasDiscount && (
                        <>
                          <span className="cart-rec-mrp">
                            {formatCurrency(product.originalPrice)}
                          </span>
                          {discountPercent > 0 && (
                            <span className="cart-rec-discount">{discountPercent}% OFF</span>
                          )}
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      className="cart-rec-add-btn"
                      disabled={product.stock <= 0}
                      onClick={() => addToCart(product, 1)}
                    >
                      <ShoppingBag size={14} aria-hidden="true" />
                      <span>{product.stock <= 0 ? 'Sold Out' : 'Add to Bag'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
