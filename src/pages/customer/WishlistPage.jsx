import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  Check,
  Eye,
  FolderPlus,
  Gift,
  GitCompare,
  Heart,
  Layers,
  Share2,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import { Badge, Button, EmptyState, Input, Modal } from '../../components/common';
import CollectionCard from '../../components/wishlist/CollectionCard';
import ProductCompareModal from '../../components/wishlist/ProductCompareModal';
import SavedCustomBoxCard from '../../components/wishlist/SavedCustomBoxCard';
import { OCCASIONS } from '../../data/mockCatalog';
import { useGiftBuilder } from '../../hooks/useGiftBuilder';
import { useShop } from '../../hooks/useShop';
import { formatCurrency } from '../../utils/formatCurrency';
import heroGiftboxEditorialImg from '../../assets/hero-giftbox-editorial.jpg';
import occCakeChocolateImg from '../../assets/occ-cake-chocolate.jpg';
import prodPinkRosesImg from '../../assets/prod-pink-roses.jpg';
import collectionCelebrationImg from '../../assets/collection-celebration.jpg';
import occRosesBoxImg from '../../assets/occ-roses-box.jpg';
import './WishlistPage.css';

const COLLECTION_THUMB_BY_NAME = {
  'birthday ideas': occCakeChocolateImg,
  'anniversary dreams': prodPinkRosesImg,
  'gifts for mom': collectionCelebrationImg,
  'my favorites': occRosesBoxImg,
};

function RibbonBowIcon() {
  return (
    <svg
      width="26"
      height="16"
      viewBox="0 0 26 16"
      fill="none"
      aria-hidden="true"
      className="wishlist-bow-svg"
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
 * Editorial Luxury GIFTORY Wishlist Page (/wishlist).
 * Features floral gift-box hero banner, collection filter pills, 4-column saved gifts grid,
 * Quick View modal, Add to Bag integration, Share Wishlist, and named collections management.
 */
export default function WishlistPage() {
  const navigate = useNavigate();
  const {
    products,
    customerProfile,
    wishlistIds,
    savedCustomBoxes,
    giftCollections,
    toggleWishlist,
    addToCart,
    removeSavedBox,
    moveSavedBoxToCart,
    createCollection,
    deleteCollection,
    assignProductToCollection,
    removeProductFromCollection,
    showToast,
  } = useShop();

  const { loadCustomBoxForEdit } = useGiftBuilder();

  const [sortBy, setSortBy] = useState('recent');
  const [selectedCollectionId, setSelectedCollectionId] = useState('all');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const [compareIds, setCompareIds] = useState([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  const [newColName, setNewColName] = useState('');
  const [newColOccasion, setNewColOccasion] = useState(OCCASIONS[0].name);
  const [collectionFilter, setCollectionFilter] = useState('all');

  const wishlistProducts = useMemo(
    () =>
      wishlistIds
        .map((id) => products.find((p) => p.id === id))
        .filter(Boolean),
    [wishlistIds, products]
  );

  const displayedWishlistProducts = useMemo(() => {
    let baseList = [...wishlistProducts];

    if (selectedCollectionId !== 'all') {
      const targetCollection = giftCollections.find((c) => c.id === selectedCollectionId);
      if (targetCollection) {
        const colItems = targetCollection.productIds
          .map((id) => products.find((p) => p.id === id))
          .filter(Boolean);
        baseList = colItems;
      }
    }

    switch (sortBy) {
      case 'price-asc':
        baseList.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        baseList.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        baseList.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'recent':
      default:
        break;
    }

    return baseList;
  }, [wishlistProducts, giftCollections, products, selectedCollectionId, sortBy]);

  const comparedProducts = useMemo(
    () =>
      compareIds
        .map((id) => products.find((p) => p.id === id))
        .filter(Boolean),
    [compareIds, products]
  );

  const filteredCollections = useMemo(() => {
    if (collectionFilter === 'all') return giftCollections;
    return giftCollections.filter((c) => c.occasion === collectionFilter);
  }, [giftCollections, collectionFilter]);

  const getCollectionThumbnail = (col) => {
    const mappedThumb = COLLECTION_THUMB_BY_NAME[col.name.trim().toLowerCase()];
    if (mappedThumb) return mappedThumb;
    const firstProd = products.find((p) => col.productIds?.includes(p.id));
    return firstProd?.image || collectionCelebrationImg;
  };

  const handleShareWishlist = async () => {
    const shareUrl = window.location.href;
    const summaryText = `My GIFTORY Wishlist (${wishlistProducts.length} saved gifts): ${wishlistProducts
      .map((p) => p.name)
      .join(', ')}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${customerProfile?.name || 'My'} GIFTORY Wishlist`,
          text: summaryText,
          url: shareUrl,
        });
        showToast('Shared your GIFTORY wishlist.', 'success');
        return;
      } catch {
        // Fallback cleanly to clipboard copy when share sheet is dismissed
      }
    }

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(`${summaryText}\n${shareUrl}`);
        showToast('Wishlist link & gift summary copied to clipboard.', 'success');
        return;
      } catch {
        // Ignore clipboard errors in headless environments
      }
    }

    showToast(`Wishlist ready to share (${wishlistProducts.length} saved gifts).`, 'success');
  };

  const handleToggleCompare = (productId) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) {
        showToast('You can compare up to 3 gifts side-by-side at once.', 'warning');
        return prev;
      }
      return [...prev, productId];
    });
  };

  const handleCreateCollection = (event) => {
    event.preventDefault();
    const createdId = createCollection({
      name: newColName,
      occasion: newColOccasion,
    });
    if (createdId) {
      setNewColName('');
    }
  };

  const handleAddCollectionToCart = (items) => {
    items.forEach((item) => addToCart(item, 1));
  };

  const handleEditSavedBox = (savedBox) => {
    loadCustomBoxForEdit({ ...savedBox, id: null });
    navigate('/build-box');
  };

  const quickViewHasDiscount =
    Boolean(quickViewProduct?.originalPrice) &&
    quickViewProduct.originalPrice > quickViewProduct.price;
  const quickViewDiscountPercent =
    quickViewProduct?.discountPercent ||
    (quickViewHasDiscount
      ? Math.round(
          ((quickViewProduct.originalPrice - quickViewProduct.price) /
            quickViewProduct.originalPrice) *
            100
        )
      : 0);

  return (
    <div className="wishlist-editorial-page">
      {/* 1. WISHLIST HERO BANNER */}
      <section className="wishlist-hero-banner">
        <div className="wishlist-hero-media-left" aria-hidden="true">
          <img
            src={heroGiftboxEditorialImg}
            alt=""
            className="wishlist-hero-photo"
          />
          <div className="wishlist-hero-vignette" />
        </div>

        <div className="container wishlist-hero-inner">
          <div className="wishlist-hero-spacer" aria-hidden="true" />

          <motion.div
            className="wishlist-hero-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="wishlist-hero-title">
              <span>My Wishlist</span>
              <Heart size={30} strokeWidth={1.75} className="wishlist-hero-heart" aria-hidden="true" />
            </h1>
            <p className="wishlist-hero-subtitle">
              Little things I love, moments I dream of.
            </p>

            <div className="wishlist-hero-divider" aria-hidden="true">
              <span className="wishlist-divider-line" />
              <RibbonBowIcon />
              <span className="wishlist-divider-line" />
            </div>

            <p className="wishlist-hero-kicker">
              YOUR PERSONAL COLLECTION OF LOVELY GIFTS
            </p>
          </motion.div>

          <motion.div
            className="wishlist-hero-script-col"
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="wishlist-hero-script">
              Keep dreaming,
              <br />
              <span>
                keep gifting <Heart size={14} strokeWidth={1.9} className="wishlist-script-heart" aria-hidden="true" />
              </span>
            </div>
            <span className="wishlist-script-flourish" aria-hidden="true" />
          </motion.div>
        </div>
      </section>

      {/* 2. SAVED GIFTS + COLLECTION FILTER PILLS + 4-COLUMN GRID */}
      <section className="wishlist-saved-section">
        <div className="container">
          {/* Header & Toolbar Row */}
          <div className="wishlist-toolbar-row">
            <div className="wishlist-saved-heading-wrap">
              <Heart size={20} strokeWidth={1.75} className="wishlist-heading-heart" aria-hidden="true" />
              <h2 className="wishlist-saved-heading">
                Saved Gifts ({displayedWishlistProducts.length})
              </h2>
              {selectedCollectionId !== 'all' && (
                <button
                  type="button"
                  className="wishlist-reset-filter-link"
                  onClick={() => setSelectedCollectionId('all')}
                >
                  Show All Saved ({wishlistProducts.length})
                </button>
              )}
            </div>

            <div className="wishlist-toolbar-actions">
              {compareIds.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<GitCompare size={14} />}
                  onClick={() => setIsCompareOpen(true)}
                  disabled={compareIds.length < 2}
                >
                  Compare ({compareIds.length}/3)
                </Button>
              )}

              <button
                type="button"
                className="wishlist-share-btn"
                onClick={handleShareWishlist}
              >
                <Share2 size={14} aria-hidden="true" />
                <span>Share Wishlist</span>
              </button>

              <div className="wishlist-sort-wrap">
                <select
                  aria-label="Sort saved gifts"
                  className="wishlist-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="recent">Sort by: Most Recent</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>
            </div>
          </div>

          {/* Gift Collection Filter Strip */}
          <div className="wishlist-collections-strip" aria-label="Filter saved gifts by collection">
            <span className="wishlist-collections-label">My Gift Collections:</span>

            <div className="wishlist-collection-pills">
              {giftCollections.map((col) => {
                const isActive = selectedCollectionId === col.id;
                return (
                  <button
                    key={col.id}
                    type="button"
                    className={`wishlist-collection-pill ${isActive ? 'active' : ''}`}
                    onClick={() =>
                      setSelectedCollectionId((prev) => (prev === col.id ? 'all' : col.id))
                    }
                  >
                    <img
                      src={getCollectionThumbnail(col)}
                      alt=""
                      className="wishlist-collection-thumb"
                    />
                    <span>{col.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4-Column Editorial Wishlist Product Cards */}
          {displayedWishlistProducts.length === 0 ? (
            <EmptyState
              icon={<Heart size={26} />}
              title={
                selectedCollectionId !== 'all'
                  ? 'No gifts in this collection yet'
                  : 'Your wishlist is waiting for inspiration'
              }
              description={
                selectedCollectionId !== 'all'
                  ? 'Assign gifts to this collection using Quick View, or view all saved wishlist gifts.'
                  : 'Tap the heart icon on any product in our Catalogue or Occasion Boutiques to save it here.'
              }
              action={
                selectedCollectionId !== 'all' ? (
                  <Button variant="primary" onClick={() => setSelectedCollectionId('all')}>
                    View All Saved Gifts
                  </Button>
                ) : (
                  <Link to="/shop">
                    <Button variant="primary">Explore Gift Catalogue</Button>
                  </Link>
                )
              }
            />
          ) : (
            <motion.div layout className="wishlist-grid-four">
              <AnimatePresence mode="popLayout">
                {displayedWishlistProducts.map((product, index) => {
                  const isSaved = wishlistIds.includes(product.id);
                  const hasDiscount =
                    Boolean(product.originalPrice) && product.originalPrice > product.price;
                  const discountPercent =
                    product.discountPercent ||
                    (hasDiscount
                      ? Math.round(
                          ((product.originalPrice - product.price) / product.originalPrice) * 100
                        )
                      : 0);

                  const isOutOfStock = product.stock <= 0;
                  const isPriceDrop = !isOutOfStock && (index === 1 || discountPercent >= 23);

                  return (
                    <motion.article
                      layout
                      key={product.id}
                      className="wishlist-editorial-card"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="wishlist-card-photo-wrap">
                        <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
                          <img
                            src={product.image}
                            alt={product.name}
                            className="wishlist-card-photo"
                            loading="lazy"
                          />
                        </Link>

                        {/* Top-left Stock / Price Drop Pill */}
                        {isOutOfStock ? (
                          <span className="wishlist-status-pill status-out">
                            Out of Stock
                          </span>
                        ) : isPriceDrop ? (
                          <span className="wishlist-status-pill status-drop">
                            <Sparkles size={11} aria-hidden="true" />
                            <span>Price Drop</span>
                          </span>
                        ) : (
                          <span className="wishlist-status-pill status-instock">
                            <span className="wishlist-status-dot" aria-hidden="true" />
                            <span>In Stock</span>
                          </span>
                        )}

                        {/* Top-right Animated Heart Toggle */}
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.12 }}
                          whileTap={{ scale: 0.82 }}
                          className={`wishlist-heart-btn ${isSaved ? 'saved' : ''}`}
                          aria-label={
                            isSaved
                              ? `Remove ${product.name} from wishlist`
                              : `Save ${product.name} to wishlist`
                          }
                          onClick={() => toggleWishlist(product)}
                        >
                          <Heart
                            size={17}
                            fill={isSaved ? 'currentColor' : 'none'}
                            strokeWidth={1.85}
                          />
                        </motion.button>
                      </div>

                      <div className="wishlist-card-content">
                        <h3 className="wishlist-card-name">
                          <Link to={`/product/${product.id}`}>{product.name}</Link>
                        </h3>

                        <div className="wishlist-card-pricing">
                          <span className="wishlist-card-price">
                            {formatCurrency(product.price)}
                          </span>
                          {hasDiscount && (
                            <>
                              <span className="wishlist-card-mrp">
                                {formatCurrency(product.originalPrice)}
                              </span>
                              {discountPercent > 0 && (
                                <span className="wishlist-card-discount">
                                  {discountPercent}% OFF
                                </span>
                              )}
                            </>
                          )}
                        </div>

                        <div className="wishlist-card-btn-row">
                          <button
                            type="button"
                            className="wishlist-btn-quickview"
                            onClick={() => setQuickViewProduct(product)}
                          >
                            <Eye size={14} aria-hidden="true" />
                            <span>Quick View</span>
                          </button>

                          <button
                            type="button"
                            className="wishlist-btn-addbag"
                            disabled={isOutOfStock}
                            onClick={() => addToCart(product, 1)}
                          >
                            <ShoppingBag size={14} aria-hidden="true" />
                            <span>{isOutOfStock ? 'Sold Out' : 'Add to Bag'}</span>
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* 3. BOTTOM EDITORIAL BOW DIVIDER + FLORAL CORNERS */}
      <section className="wishlist-closing-strip">
        <div className="wishlist-corner-floral wishlist-corner-left" aria-hidden="true" />
        <div className="wishlist-corner-floral wishlist-corner-right" aria-hidden="true" />

        <div className="container wishlist-closing-inner">
          <div className="wishlist-closing-divider" aria-hidden="true">
            <span className="wishlist-closing-line" />
            <RibbonBowIcon />
            <span className="wishlist-closing-line" />
          </div>

          <p className="wishlist-closing-quote">
            <span>Keep your favourite gifts close</span>
            <Heart size={15} strokeWidth={1.85} aria-hidden="true" />
          </p>
        </div>

        <button
          type="button"
          className="wishlist-scroll-top-btn"
          aria-label="Scroll back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={16} />
        </button>
      </section>

      {/* 4. COLLECTION MANAGER & SAVED CUSTOM BOXES (PRESERVED FUNCTIONALITY) */}
      <section className="section wishlist-collections-section">
        <div className="container">
          <div className="section-top-row">
            <div>
              <span className="wishlist-manager-eyebrow">OCCASION PLANNING</span>
              <h2 className="wishlist-manager-heading">
                Manage Gift Collections ({filteredCollections.length})
              </h2>
              <p className="wishlist-manager-sub">
                Create bespoke lists for birthdays, weddings, and milestones, or bundle an entire collection into your bag.
              </p>
            </div>

            <select
              aria-label="Filter collections by occasion"
              className="occasion-select"
              style={{ width: 'auto', minWidth: '200px' }}
              value={collectionFilter}
              onChange={(e) => setCollectionFilter(e.target.value)}
            >
              <option value="all">All Occasions</option>
              {OCCASIONS.map((occ) => (
                <option key={occ.id} value={occ.name}>
                  {occ.name}
                </option>
              ))}
            </select>
          </div>

          <form className="create-collection-bar" onSubmit={handleCreateCollection}>
            <Input
              label="New Collection Name"
              placeholder="e.g., Diwali Family Edit"
              value={newColName}
              onChange={(e) => setNewColName(e.target.value)}
            />

            <div className="input-group">
              <label htmlFor="collection-occasion-select" className="input-label">
                Occasion Tag
              </label>
              <select
                id="collection-occasion-select"
                className="occasion-select"
                value={newColOccasion}
                onChange={(e) => setNewColOccasion(e.target.value)}
              >
                {OCCASIONS.map((occ) => (
                  <option key={occ.id} value={occ.name}>
                    {occ.name}
                  </option>
                ))}
              </select>
            </div>

            <Button type="submit" variant="primary" leftIcon={<FolderPlus size={16} />}>
              Create Collection
            </Button>
          </form>

          {filteredCollections.length === 0 ? (
            <EmptyState
              icon={<Layers size={26} />}
              title="No collections found for this occasion"
              description="Create a new named collection above or switch the occasion filter to All Occasions."
            />
          ) : (
            <div className="collections-cards-grid">
              {filteredCollections.map((col) => (
                <CollectionCard
                  key={col.id}
                  collection={col}
                  products={products}
                  onAddAllToCart={handleAddCollectionToCart}
                  onRemoveProduct={removeProductFromCollection}
                  onDeleteCollection={deleteCollection}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. SAVED CUSTOMIZED GIFT BOXES */}
      <section className="section">
        <div className="container">
          <div className="section-top-row">
            <div>
              <span className="wishlist-manager-eyebrow">BESPOKE DESIGNS</span>
              <h2 className="wishlist-manager-heading">
                Saved Customized Gift Boxes ({savedCustomBoxes.length})
              </h2>
              <p className="wishlist-manager-sub">
                Custom boxes saved from the Interactive Gift Box Builder—reopen to edit or move straight to your bag.
              </p>
            </div>
          </div>

          {savedCustomBoxes.length === 0 ? (
            <EmptyState
              icon={<Gift size={26} />}
              title="No customized gift boxes saved yet"
              description="Design a bespoke gift box in our Builder and click Save Box to Wishlist in the final step to keep it here."
              action={
                <Link to="/build-box">
                  <Button variant="primary">Open Gift Box Builder</Button>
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
      </section>

      {/* QUICK VIEW MODAL */}
      <Modal
        isOpen={Boolean(quickViewProduct)}
        onClose={() => setQuickViewProduct(null)}
        title={quickViewProduct?.name || ''}
        subtitle={
          quickViewProduct
            ? `${quickViewProduct.category}${
                quickViewProduct.occasions?.length
                  ? ` · ${quickViewProduct.occasions.join(', ')}`
                  : ''
              }`
            : ''
        }
        footer={
          quickViewProduct && (
            <div className="wishlist-qv-footer">
              <Link
                to={`/product/${quickViewProduct.id}`}
                onClick={() => setQuickViewProduct(null)}
              >
                <Button variant="ghost" size="sm">
                  View Full Details
                </Button>
              </Link>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<GitCompare size={14} />}
                  onClick={() => handleToggleCompare(quickViewProduct.id)}
                >
                  {compareIds.includes(quickViewProduct.id) ? 'Selected to Compare' : 'Compare'}
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<ShoppingBag size={14} />}
                  disabled={quickViewProduct.stock <= 0}
                  onClick={() => {
                    addToCart(quickViewProduct, 1);
                    setQuickViewProduct(null);
                  }}
                >
                  Add to Bag
                </Button>
              </div>
            </div>
          )
        }
      >
        {quickViewProduct && (
          <div className="wishlist-qv-grid">
            <div className="wishlist-qv-photo-wrap">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="wishlist-qv-photo"
              />
            </div>

            <div className="wishlist-qv-details">
              <div className="wishlist-qv-meta">
                <Badge variant={quickViewProduct.stock > 0 ? 'success' : 'danger'}>
                  {quickViewProduct.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </Badge>
                <span className="wishlist-qv-rating">
                  <Star size={14} fill="#C49A63" color="#C49A63" />
                  {quickViewProduct.rating?.toFixed(1)} ({quickViewProduct.reviewsCount || 0})
                </span>
              </div>

              <div className="wishlist-qv-pricing">
                <span className="wishlist-card-price">
                  {formatCurrency(quickViewProduct.price)}
                </span>
                {quickViewHasDiscount && (
                  <>
                    <span className="wishlist-card-mrp">
                      {formatCurrency(quickViewProduct.originalPrice)}
                    </span>
                    {quickViewDiscountPercent > 0 && (
                      <span className="wishlist-card-discount">
                        {quickViewDiscountPercent}% OFF
                      </span>
                    )}
                  </>
                )}
              </div>

              <p className="wishlist-qv-desc">
                {quickViewProduct.description || quickViewProduct.shortDescription}
              </p>

              {quickViewProduct.highlights?.length > 0 && (
                <ul className="wishlist-qv-highlights">
                  {quickViewProduct.highlights.slice(0, 3).map((item) => (
                    <li key={item}>
                      <Check size={14} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {giftCollections.length > 0 && (
                <div className="wishlist-assign-row">
                  <select
                    aria-label={`Assign ${quickViewProduct.name} to a collection`}
                    className="wishlist-assign-select"
                    defaultValue=""
                    onChange={(e) => {
                      if (e.target.value) {
                        assignProductToCollection(e.target.value, quickViewProduct.id);
                        e.target.value = '';
                      }
                    }}
                  >
                    <option value="">+ Add to Gift Collection...</option>
                    {giftCollections.map((col) => (
                      <option key={col.id} value={col.id}>
                        {col.name} ({col.occasion})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>

      <ProductCompareModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        products={comparedProducts}
        onAddToCart={(item) => addToCart(item, 1)}
      />
    </div>
  );
}
