
import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Cake,
  Clock,
  Flower2,
  Gift,
  GraduationCap,
  Heart,
  Home as HomeIcon,
  Search,
  Sparkles,
  Trash2,
  Watch,
} from 'lucide-react';

import {
  Badge,
  Button,
  EmptyState,
  Input,
  SectionHeader,
} from '../../components/common';

import ProductCard from '../../components/products/ProductCard';
import { HERO_MEDIA, OCCASIONS } from '../../data/mockCatalog';
import { useShop } from '../../hooks/useShop';
import { filterAndSortProducts } from '../../utils/catalogFilters';

import './OccasionsPage.css';

const OCCASION_ICONS = {
  birthday: Cake,
  anniversary: Heart,
  wedding: Sparkles,
  graduation: GraduationCap,
  'mothers-day': Flower2,
  'valentines-day': Heart,
  'fathers-day': Watch,
  housewarming: HomeIcon,
};

const BOUTIQUE_CARD_VARIANTS = {
  birthday: 'boutique-card--cinema boutique-span-7',
  anniversary: 'boutique-card--velvet boutique-span-5',
  wedding: 'boutique-card--arch boutique-span-4',
  graduation: 'boutique-card--espresso boutique-span-4',
  'mothers-day': 'boutique-card--peony boutique-span-4',
  'valentines-day': 'boutique-card--crimson boutique-span-5',
  'fathers-day': 'boutique-card--tailored boutique-span-7',
  housewarming: 'boutique-card--botanical boutique-span-12',
};

const HERO_LAYOUT_VARIANTS = {
  birthday: 'occasion-layout-split',
  anniversary: 'occasion-layout-reversed',
  wedding: 'occasion-layout-spotlight',
  graduation: 'occasion-layout-split',
  'mothers-day': 'occasion-layout-reversed',
  'valentines-day': 'occasion-layout-spotlight',
  'fathers-day': 'occasion-layout-split',
  housewarming: 'occasion-layout-reversed',
};

export default function OccasionsPage() {
  const { occasionId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    products,
    categories,
    wishlistIds,
    recentlyViewedIds,
    toggleWishlist,
    addToCart,
    clearRecentlyViewed,
  } = useShop();

  const activeOccasionId =
    occasionId || searchParams.get('type') || 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [popularity, setPopularity] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const activeOccasion = useMemo(
    () =>
      OCCASIONS.find((occ) => occ.id === activeOccasionId) || null,
    [activeOccasionId]
  );

  const handleSelectOccasion = (id) => {
    setSearchQuery('');
    setCategory('all');
    setPriceRange('all');
    setPopularity('all');
    setSortBy('featured');

    const next = new URLSearchParams(searchParams);

    if (id === 'all') {
      next.delete('type');
    } else {
      next.set('type', id);
    }

    setSearchParams(next, { replace: true });

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const occasionProducts = useMemo(() => {
    if (!activeOccasion) return [];

    return filterAndSortProducts(products, {
      searchQuery,
      category,
      occasion: activeOccasion.id,
      priceRange,
      popularity,
      maxPrice: 10000,
      sortBy,
    });
  }, [
    products,
    activeOccasion,
    searchQuery,
    category,
    priceRange,
    popularity,
    sortBy,
  ]);

  const occasionDirectories = useMemo(
    () =>
      OCCASIONS.map((occ) => {
        const items = filterAndSortProducts(products, {
          occasion: occ.id,
          maxPrice: 10000,
        });

        return { ...occ, items };
      }),
    [products]
  );

  const recentlyViewedProducts = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => products.find((item) => item.id === id))
        .filter(Boolean),
    [recentlyViewedIds, products]
  );

  const handleResetFilters = () => {
    setSearchQuery('');
    setCategory('all');
    setPriceRange('all');
    setPopularity('all');
    setSortBy('featured');
  };

  return (
    <main className="occasions-page">
      {/* OCCASION HEADER */}
      <section className="occasions-header">
        <div
          className="occasions-header-bg"
          style={{
            backgroundImage: `url("${activeOccasion ? activeOccasion.bannerImage : '/images/giftory-luxury-bg.png'}")`,
          }}
          aria-hidden="true"
        />
        <div className="container">
          <div className="occasion-heading-intro">
            <span className="occasion-overline">
              <Sparkles size={14} />
              THE ART OF THOUGHTFUL GIFTING
            </span>

            <SectionHeader
              eyebrow="Occasion-Based Gift Collections"
              title={
                activeOccasion
                  ? activeOccasion.collectionTitle
                  : 'Eight Curated Occasion Boutiques'
              }
              subtitle={
                activeOccasion
                  ? activeOccasion.description
                  : 'Every occasion deserves something extraordinary. Discover thoughtfully curated gifts for the moments that matter most.'
              }
            />
          </div>

          <div
            className="occasion-pills-strip"
            role="tablist"
            aria-label="Select occasion boutique"
          >
            <button
              type="button"
              className={`occasion-pill-btn ${
                activeOccasionId === 'all' ? 'active' : ''
              }`}
              onClick={() => handleSelectOccasion('all')}
            >
              All Collections
            </button>

            {OCCASIONS.map((occ) => {
              const IconComp = OCCASION_ICONS[occ.id] || Gift;
              return (
                <button
                  key={occ.id}
                  type="button"
                  className={`occasion-pill-btn ${
                    activeOccasionId === occ.id ? 'active' : ''
                  }`}
                  onClick={() => handleSelectOccasion(occ.id)}
                >
                  <IconComp size={14} />
                  <span>{occ.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* INDIVIDUAL OCCASION */}
      {activeOccasion ? (
        <motion.div
          key={activeOccasion.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <section className="section occasion-hero-section">
            <div className="container">
              <div
                className={`occasion-banner-card ${
                  activeOccasion.accentClass || ''
                } ${HERO_LAYOUT_VARIANTS[activeOccasion.id] || ''}`.trim()}
              >
                <img
                  src={activeOccasion.bannerImage}
                  alt=""
                  aria-hidden="true"
                  className="occasion-banner-backdrop"
                />

                <div className="occasion-banner-content">
                  <Badge
                    variant="rosewood"
                    icon={<Sparkles size={12} />}
                  >
                    {activeOccasion.name} Exclusive Collection
                  </Badge>

                  <div className="occasion-banner-tagline">
                    {activeOccasion.tagline}
                  </div>

                  <h2 className="occasion-banner-title">
                    {activeOccasion.bannerTitle}
                  </h2>

                  <p className="occasion-banner-text">
                    {activeOccasion.bannerText}
                  </p>

                  <div className="occasion-tip-box">
                    <strong>Our Curator's Note</strong>
                    <p>{activeOccasion.curatedTip}</p>
                  </div>

                  <div className="occasion-banner-actions">
                    <Link to="/build-box">
                      <Button
                        variant="primary"
                        leftIcon={<Gift size={16} />}
                      >
                        Customize Your Gift Box
                      </Button>
                    </Link>

                    <Link to="/packaging">
                      <Button
                        variant="outline"
                        rightIcon={<ArrowRight size={15} />}
                      >
                        Greeting Card Studio
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="occasion-banner-media">
                  <img
                    src={activeOccasion.bannerImage}
                    alt={`${activeOccasion.name} curated collection`}
                  />

                  <div className="occasion-image-caption">
                    <Sparkles size={14} />
                    Thoughtfully chosen, beautifully gifted
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* PRODUCT COLLECTION */}
          <section className="section section-beige occasion-products-section">
            <div className="container">
              <div className="occasion-products-heading">
                <div>
                  <span className="occasion-overline">
                    THE COLLECTION
                  </span>

                  <SectionHeader
                    eyebrow={`${activeOccasion.name} Gifts`}
                    title={`Made for ${activeOccasion.name}`}
                    subtitle={`Explore ${occasionProducts.length} thoughtfully selected gifts for your celebration.`}
                  />
                </div>

                <div className="occasion-count">
                  <Gift size={17} />
                  <span>
                    {occasionProducts.length} Gifts
                  </span>
                </div>
              </div>

              {/* FILTER TOOLBAR */}
              <div className="occasion-filter-bar">
                <div className="occasion-search">
                  <Input
                    placeholder={`Search ${activeOccasion.name} gifts...`}
                    leftIcon={<Search size={15} />}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label={`Search ${activeOccasion.name} gifts`}
                  />
                </div>

                <select
                  aria-label="Filter by category"
                  className="occasion-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="all">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by price range"
                  className="occasion-select"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                >
                  <option value="all">All Prices</option>
                  <option value="under-1000">
                    Under ₹1,000
                  </option>
                  <option value="under-1500">
                    Under ₹1,500
                  </option>
                  <option value="1500-3000">
                    ₹1,500 – ₹3,000
                  </option>
                  <option value="above-3000">
                    Above ₹3,000
                  </option>
                </select>

                <select
                  aria-label="Filter by popularity"
                  className="occasion-select"
                  value={popularity}
                  onChange={(e) => setPopularity(e.target.value)}
                >
                  <option value="all">All Popularity</option>
                  <option value="popular">
                    Top Rated
                  </option>
                  <option value="best-seller">
                    Best Sellers
                  </option>
                  <option value="trending">
                    Trending Now
                  </option>
                </select>

                <select
                  aria-label="Sort occasion gifts"
                  className="occasion-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">
                    Price: Low to High
                  </option>
                  <option value="price-desc">
                    Price: High to Low
                  </option>
                  <option value="newest">
                    Newest Arrivals
                  </option>
                  <option value="popular">
                    Most Popular
                  </option>
                </select>
              </div>

              <div className="occasion-results-line">
                <span>
                  Showing <strong>{occasionProducts.length}</strong>{' '}
                  gifts
                </span>

                {(searchQuery ||
                  category !== 'all' ||
                  priceRange !== 'all' ||
                  popularity !== 'all' ||
                  sortBy !== 'featured') && (
                  <button
                    type="button"
                    className="occasion-reset-btn"
                    onClick={handleResetFilters}
                  >
                    Reset filters
                  </button>
                )}
              </div>

              {occasionProducts.length === 0 ? (
                <EmptyState
                  icon={<Gift size={26} />}
                  title={`No ${activeOccasion.name} gifts found`}
                  description="Try changing your filters or reset them to explore the complete collection."
                  action={
                    <Button
                      variant="primary"
                      onClick={handleResetFilters}
                    >
                      Reset Filters
                    </Button>
                  }
                />
              ) : (
                <div className="occasion-collection-grid">
                  {occasionProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={wishlistIds.includes(product.id)}
                      onToggleWishlist={toggleWishlist}
                      onQuickAdd={(item) => addToCart(item, 1)}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* OTHER OCCASIONS */}
          <section className="section other-occasions-section">
            <div className="container">
              <div className="occasion-section-heading">
                <span className="occasion-overline">
                  MORE MOMENTS TO CELEBRATE
                </span>

                <SectionHeader
                  eyebrow="Continue Exploring"
                  title="Discover Other Occasions"
                  subtitle="Find the perfect gift for every special moment."
                />
              </div>

              <div className="occasions-grid">
                {occasionDirectories
                  .filter((occ) => occ.id !== activeOccasion.id)
                  .slice(0, 4)
                  .map((occ) => (
                    <button
                      key={occ.id}
                      type="button"
                      className="occasion-card"
                      onClick={() => handleSelectOccasion(occ.id)}
                    >
                      <img
                        src={occ.bannerImage}
                        alt={`${occ.name} gifts`}
                        className="occasion-card-bg"
                        loading="lazy"
                      />

                      <div
                        className="occasion-card-overlay"
                        aria-hidden="true"
                      />

                      <div className="occasion-card-body">
                        <div>
                          <Badge variant="blush">
                            {occ.items.length} unique gifts
                          </Badge>

                          <h3 className="occasion-name">
                            {occ.name} Gifts
                          </h3>

                          <p className="occasion-desc">
                            {occ.description}
                          </p>
                        </div>

                        <div className="occasion-meta">
                          <span>{occ.tagline}</span>
                          <span className="occasion-card-arrow">
                            Explore <ArrowRight size={15} />
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
              </div>

              <div className="occasion-view-all">
                <Button
                  variant="outline"
                  onClick={() => handleSelectOccasion('all')}
                  rightIcon={<ArrowRight size={15} />}
                >
                  View All Occasions
                </Button>
              </div>
            </div>
          </section>
        </motion.div>
      ) : (
        /* ALL OCCASIONS OVERVIEW */
        <>
          <section className="occasion-overview-hero">
            <div className="container">
              <div className="occasion-overview-banner">
                <img
                  src={HERO_MEDIA.image}
                  alt=""
                  aria-hidden="true"
                  className="occasion-overview-background"
                />

                <div className="occasion-overview-overlay" />

                <div className="occasion-overview-content">
                  <span className="occasion-overline">
                    <Sparkles size={14} />
                    CELEBRATE EVERY LITTLE THING
                  </span>

                  <Badge
                    variant="gold"
                    icon={<Gift size={12} />}
                  >
                    8 Curated Occasion Collections
                  </Badge>

                  <h2>
                    Every Milestone Deserves Something Beautiful.
                  </h2>

                  <p>
                    From birthdays and anniversaries to weddings and
                    housewarmings, discover thoughtful gifts that turn
                    meaningful moments into lasting memories.
                  </p>

                  <div className="occasion-banner-actions">
                    <Link to="/build-box">
                      <Button
                        variant="primary"
                        leftIcon={<Gift size={16} />}
                      >
                        Create Your Gift Box
                      </Button>
                    </Link>

                    <Link to="/shop?generation=kids">
                      <Button
                        variant="outline"
                        rightIcon={<ArrowRight size={15} />}
                      >
                        Kids &amp; Family Gifts
                      </Button>
                    </Link>
                  </div>

                  <div className="occasion-hero-note">
                    Thoughtful gifts. Meaningful moments. Beautiful memories.
                  </div>
                </div>

                <div className="occasion-overview-image">
                  <img
                    src={HERO_MEDIA.image}
                    alt={HERO_MEDIA.alt}
                  />
                  <div className="occasion-image-caption">
                    <Sparkles size={14} />
                    A little joy in every box
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* OCCASION DIRECTORY */}
          <section className="section section-beige occasion-directory-section">
            <div className="container">
              <div className="occasion-section-heading">
                <span className="occasion-overline">
                  FIND YOUR PERFECT GIFT
                </span>

                <SectionHeader
                  eyebrow="Browse by Celebration"
                  title="Shop by Occasion"
                  subtitle="Choose a celebration and explore a dedicated collection of gifts curated for that special moment."
                />
              </div>

              <div className="boutiques-grid boutiques-mosaic-grid">
                {occasionDirectories.map((occ, index) => {
                  const IconComp = OCCASION_ICONS[occ.id] || Sparkles;
                  const variantClass = BOUTIQUE_CARD_VARIANTS[occ.id] || 'boutique-span-6';
                  return (
                    <motion.article
                      key={occ.id}
                      className={`boutique-card ${variantClass}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
                    >
                      <button
                        type="button"
                        className="boutique-media"
                        onClick={() => handleSelectOccasion(occ.id)}
                        aria-label={`Explore ${occ.name} gifts`}
                      >
                        <img
                          src={occ.bannerImage}
                          alt={occ.collectionTitle}
                          loading="lazy"
                        />

                        <span className="boutique-image-label">
                          COLLECTION 0{index + 1} · {occ.name.toUpperCase()}
                        </span>
                      </button>

                      <div className="boutique-body">
                        <div className="boutique-body-top">
                          <Badge variant="rosewood">
                            {occ.items.length} unique gifts
                          </Badge>

                          <span className="boutique-sparkle">
                            <IconComp size={16} />
                          </span>
                        </div>

                        <div>
                          <div className="boutique-kicker">{occ.tagline}</div>
                          <h3 className="boutique-title">
                            {occ.collectionTitle}
                          </h3>

                          <p className="boutique-description">
                            {occ.description}
                          </p>
                        </div>

                        <div className="boutique-preview-tags">
                          {occ.items.slice(0, 3).map((item) => (
                            <span
                              key={item.id}
                              className="boutique-item-chip"
                            >
                              {item.name}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          className="boutique-explore-btn"
                          onClick={() => handleSelectOccasion(occ.id)}
                        >
                          Explore {occ.name} Edit
                          <ArrowRight size={16} />
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </section>
        </>
      )}

      {/* RECENTLY VIEWED */}
      <section className="section recently-viewed-section">
        <div className="container">
          <div className="section-top-row">
            <div>
              <span className="occasion-overline">
                YOUR BROWSING TRAIL
              </span>

              <SectionHeader
                eyebrow="Picked by You"
                title="Recently Viewed Gifts"
                subtitle="Revisit the gifts that caught your eye."
              />
            </div>

            {recentlyViewedProducts.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<Trash2 size={14} />}
                onClick={clearRecentlyViewed}
              >
                Clear History
              </Button>
            )}
          </div>

          {recentlyViewedProducts.length === 0 ? (
            <EmptyState
              icon={<Clock size={26} />}
              title="Your browsing story starts here"
              description="Explore our collections and the gifts you view will appear here."
              action={
                <Link to="/shop">
                  <Button variant="outline">
                    Browse Full Catalogue
                  </Button>
                </Link>
              }
            />
          ) : (
            <div className="products-grid">
              {recentlyViewedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={toggleWishlist}
                  onQuickAdd={(item) => addToCart(item, 1)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
