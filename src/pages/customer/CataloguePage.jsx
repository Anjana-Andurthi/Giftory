
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Package,
  Baby,
  Cake,
  Flower2,
  Camera,
  Gem,
  Sparkles,
  BookOpen,
  Home,
  Gift,
  SlidersHorizontal,
  X,
} from 'lucide-react';

import { Button, EmptyState, Input } from '../../components/common';
import ProductCard from '../../components/products/ProductCard';
import ProductFilters from '../../components/products/ProductFilters';
import { useShop } from '../../hooks/useShop';
import { filterAndSortProducts } from '../../utils/catalogFilters';

import './CataloguePage.css';

const DEFAULT_LOCAL_FILTERS = {
  category: 'all',
  occasion: 'all',
  generation: 'all',
  priceRange: 'all',
  maxPrice: 6500,
  inStockOnly: false,
};

const CATEGORY_DETAILS = [
  {
    keywords: ['box', 'hamper'],
    description: 'Beautifully assembled gifts, ready to delight.',
    Icon: Package,
  },
  {
    keywords: ['kid', 'baby', 'toy'],
    description: 'Playful little treasures for little ones.',
    Icon: Baby,
  },
  {
    keywords: ['cake', 'confection', 'chocolate', 'sweet'],
    description: 'Sweet treats to make every celebration special.',
    Icon: Cake,
  },
  {
    keywords: ['flower', 'plant'],
    description: 'Fresh blooms and thoughtful botanical surprises.',
    Icon: Flower2,
  },
  {
    keywords: ['frame', 'keepsake', 'photo'],
    description: 'Beautiful memories made into lasting gifts.',
    Icon: Camera,
  },
  {
    keywords: ['watch', 'jewel', 'accessor'],
    description: 'Elegant accessories and timeless keepsakes.',
    Icon: Gem,
  },
  {
    keywords: ['beauty', 'fragrance', 'perfume'],
    description: 'Little luxuries for someone truly special.',
    Icon: Sparkles,
  },
  {
    keywords: ['stationery', 'desk', 'book'],
    description: 'Thoughtful essentials for creative minds.',
    Icon: BookOpen,
  },
  {
    keywords: ['home', 'kitchen', 'decor'],
    description: 'Lovely touches to make every space special.',
    Icon: Home,
  },
];

function getCategoryDetails(category, index) {
  const name = category.toLowerCase();

  const matched = CATEGORY_DETAILS.find((item) =>
    item.keywords.some((keyword) => name.includes(keyword))
  );

  if (matched) return matched;

  const fallbackIcons = [Gift, Sparkles, Package, Gem];
  return {
    description: 'Discover thoughtful gifts for every special moment.',
    Icon: fallbackIcons[index % fallbackIcons.length],
  };
}

export default function CataloguePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    products,
    categories,
    wishlistIds,
    toggleWishlist,
    addToCart,
  } = useShop();

  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [localFilters, setLocalFilters] = useState({
    ...DEFAULT_LOCAL_FILTERS,
  });

  const filters = useMemo(
    () => ({
      ...localFilters,
      category: searchParams.get('category') || 'all',
      searchQuery: searchParams.get('q') || '',
      collection: searchParams.get('collection') || 'all',
      sortBy: searchParams.get('sort') || 'featured',

      occasion:
        localFilters.occasion !== 'all'
          ? localFilters.occasion
          : searchParams.get('occasion') || 'all',

      generation:
        localFilters.generation !== 'all'
          ? localFilters.generation
          : searchParams.get('generation') || 'all',
    }),
    [localFilters, searchParams]
  );

  const handleFilterChange = (key, value) => {
    if (
      key === 'category' ||
      key === 'searchQuery' ||
      key === 'collection' ||
      key === 'sortBy'
    ) {
      const paramKey =
        key === 'searchQuery'
          ? 'q'
          : key === 'sortBy'
            ? 'sort'
            : key;

      const next = new URLSearchParams(searchParams);

      if (
        !value ||
        value === 'all' ||
        (key === 'sortBy' && value === 'featured')
      ) {
        next.delete(paramKey);
      } else {
        next.set(paramKey, value);
      }

      setSearchParams(next, { replace: true });
      return;
    }

    if (
      (key === 'occasion' || key === 'generation') &&
      value === 'all'
    ) {
      const next = new URLSearchParams(searchParams);
      next.delete(key);
      setSearchParams(next, { replace: true });
    }

    setLocalFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleResetFilters = () => {
    setLocalFilters(DEFAULT_LOCAL_FILTERS);
    setSearchParams({});
    setShowMobileFilters(false);
  };

  const handleCategorySelect = (category) => {
    const next = new URLSearchParams(searchParams);
    if (!category || category === 'all') {
      next.delete('category');
    } else {
      next.set('category', category);
    }
    setSearchParams(next, { replace: true });
    setShowMobileFilters(false);

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleBackToCategories = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('category');
    setSearchParams(next, { replace: true });
    setShowMobileFilters(false);
  };

  const filteredProducts = useMemo(
    () => filterAndSortProducts(products, filters),
    [products, filters]
  );

  const activeChips = useMemo(() => {
    const chips = [];

    if (filters.searchQuery) {
      chips.push({
        key: 'searchQuery',
        label: `Search: "${filters.searchQuery}"`,
        resetValue: '',
      });
    }

    if (filters.category !== 'all') {
      chips.push({
        key: 'category',
        label: filters.category,
        resetValue: 'all',
      });
    }

    if (filters.collection !== 'all') {
      chips.push({
        key: 'collection',
        label: `Collection: ${filters.collection}`,
        resetValue: 'all',
      });
    }

    if (filters.occasion !== 'all') {
      chips.push({
        key: 'occasion',
        label: `Occasion: ${filters.occasion}`,
        resetValue: 'all',
      });
    }

    if (filters.generation !== 'all') {
      chips.push({
        key: 'generation',
        label: `For: ${filters.generation}`,
        resetValue: 'all',
      });
    }

    if (filters.priceRange !== 'all') {
      chips.push({
        key: 'priceRange',
        label: `Tier: ${filters.priceRange}`,
        resetValue: 'all',
      });
    }

    if (filters.maxPrice < 6500) {
      chips.push({
        key: 'maxPrice',
        label: `Max ₹${filters.maxPrice}`,
        resetValue: 6500,
      });
    }

    if (filters.inStockOnly) {
      chips.push({
        key: 'inStockOnly',
        label: 'In Stock Only',
        resetValue: false,
      });
    }

    return chips;
  }, [filters]);

  // Display category selection until a customer chooses a category.
  const selectedCategory = filters.category !== 'all';

  return (
    <main className="catalogue-page">

      {!selectedCategory ? (

        /* ================= CATEGORY SELECTION ================= */

        <section className="catalogue-category-section">
          <div className="catalogue-category-container">

            <div className="catalogue-category-heading">
              <span className="catalogue-section-eyebrow">
                THE GIFTORY COLLECTION
              </span>

              <h1>
                Explore Gifts by <em>Category</em>
              </h1>

              <p>
                Every gift tells a story. Choose a collection and discover
                something meaningful for someone special.
              </p>

              <div className="catalogue-category-heading-line" />
            </div>

            <div className="catalogue-category-grid">

              {categories.map((category, index) => {
                const { description, Icon } =
                  getCategoryDetails(category, index);

                const categoryProducts = products.filter(
                  (product) => product.category === category
                );

                return (
                  <button
                    type="button"
                    key={category}
                    className="catalogue-category-card"
                    onClick={() => handleCategorySelect(category)}
                  >
                    <span className="catalogue-category-icon">
                      <Icon size={25} strokeWidth={1.5} />
                    </span>

                    <span className="catalogue-category-info">
                      <strong>{category}</strong>
                      <span className="catalogue-category-description">
                        {description}
                      </span>
                      <span className="catalogue-category-count">
                        {categoryProducts.length} GIFTS
                      </span>
                    </span>

                    <span className="catalogue-category-arrow">
                      <ArrowRight size={18} />
                    </span>
                  </button>
                );
              })}

            </div>

            {categories.length === 0 && (
              <EmptyState
                icon={<Gift size={26} />}
                title="No gift categories available"
                description="Please check back soon for our curated gift collections."
              />
            )}

            <div className="catalogue-category-footer">
              <Sparkles size={15} />
              <span>THOUGHTFULLY CURATED · BEAUTIFULLY GIFTED</span>
            </div>

          </div>
        </section>

      ) : (

        /* ================= SELECTED CATEGORY PRODUCTS ================= */

        <section className="catalogue-main-section">
          <div className="catalogue-main-container">

            <button
              type="button"
              className="catalogue-back-button"
              onClick={handleBackToCategories}
            >
              <ArrowLeft size={16} />
              Back to Categories
            </button>

            <div className="catalogue-collection-heading">
              <div>
                <span className="catalogue-section-eyebrow">
                  THE GIFTORY COLLECTION
                </span>

                <h1>
                  {filters.category} <em>Gifts</em>
                </h1>

                <p className="catalogue-selected-description">
                  Discover thoughtfully selected gifts from this collection.
                </p>
              </div>

              <div className="catalogue-heading-decoration">
                <Sparkles size={16} />
                <span>Thoughtful finds for every occasion</span>
              </div>
            </div>

            {/* SEARCH AND SORT */}
            <div className="catalogue-controls-bar">

              <div className="catalogue-search-box">
                <Input
                  placeholder="Search gifts in this category..."
                  leftIcon={<SearchIcon />}
                  value={filters.searchQuery}
                  onChange={(e) =>
                    handleFilterChange('searchQuery', e.target.value)
                  }
                  aria-label="Search gifts"
                />
              </div>

              <div className="catalogue-sort-row">

                <Button
                  variant="outline"
                  size="sm"
                  className="catalogue-mobile-filter-btn"
                  onClick={() =>
                    setShowMobileFilters((prev) => !prev)
                  }
                >
                  <SlidersHorizontal size={15} />
                  {showMobileFilters ? 'Hide Filters' : 'Refine Gifts'}
                </Button>

                <span className="catalogue-count">
                  <strong>{filteredProducts.length}</strong> beautiful finds
                  <span> / {products.filter(
                    (product) => product.category === filters.category
                  ).length} gifts</span>
                </span>

                <select
                  aria-label="Sort products"
                  className="catalogue-sort-select"
                  value={filters.sortBy}
                  onChange={(e) =>
                    handleFilterChange('sortBy', e.target.value)
                  }
                >
                  <option value="featured">Featured Selection</option>
                  <option value="best-selling">Best Selling</option>
                  <option value="popular">Most Popular</option>
                  <option value="newest">Newest Arrivals</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Highest Rated</option>
                </select>

              </div>
            </div>

            <div className="catalogue-layout">

              <aside
                className={`catalogue-sidebar ${
                  showMobileFilters ? 'mobile-open' : ''
                }`}
              >
                <ProductFilters
                  filters={filters}
                  onChangeFilter={handleFilterChange}
                  onResetFilters={handleResetFilters}
                />
              </aside>

              <div className="catalogue-results">

                {activeChips.length > 0 && (
                  <div className="catalogue-active-chips">
                    <span className="active-filter-label">
                      YOUR SELECTION:
                    </span>

                    {activeChips.map((chip) => (
                      <button
                        key={chip.key}
                        type="button"
                        className="filter-chip"
                        onClick={() =>
                          handleFilterChange(chip.key, chip.resetValue)
                        }
                      >
                        <span>{chip.label}</span>
                        <X size={13} />
                      </button>
                    ))}

                    <button
                      type="button"
                      className="catalogue-clear-all"
                      onClick={handleResetFilters}
                    >
                      Clear all
                    </button>
                  </div>
                )}

                <div className="catalogue-results-topline">
                  <span>EXPLORE {filters.category.toUpperCase()}</span>
                  <span>{filteredProducts.length} ITEMS</span>
                </div>

                {filteredProducts.length === 0 ? (

                  <EmptyState
                    icon={<Gift size={26} />}
                    title="No gifts found in this selection"
                    description="Try changing your filters or search for another gift."
                    action={
                      <Button
                        variant="primary"
                        onClick={handleResetFilters}
                      >
                        View All Categories
                      </Button>
                    }
                  />

                ) : (

                  <div className="catalogue-grid">
                    {filteredProducts.map((product, index) => (
                      <div
                        className="catalogue-product-reveal"
                        key={product.id}
                        style={{ '--card-index': index }}
                      >
                        <ProductCard
                          product={product}
                          isWishlisted={wishlistIds.includes(product.id)}
                          onToggleWishlist={toggleWishlist}
                          onQuickAdd={(item) => addToCart(item, 1)}
                        />
                      </div>
                    ))}
                  </div>

                )}

              </div>
            </div>

          </div>
        </section>

      )}

    </main>
  );
}

function SearchIcon() {
  return <Gift size={17} />;
}
