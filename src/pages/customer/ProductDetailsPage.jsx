import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  ChevronRight,
  Gift,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { Badge, Button, EmptyState, SectionHeader } from '../../components/common';
import ProductCard from '../../components/products/ProductCard';
import { useShop } from '../../hooks/useShop';
import { formatCurrency } from '../../utils/formatCurrency';
import './ProductDetailsPage.css';

function ProductDetailsContent({
  product,
  products,
  wishlistIds,
  toggleWishlist,
  addToCart,
  recordRecentlyViewed,
}) {
  const galleryImages = useMemo(
    () =>
      product.gallery && product.gallery.length > 0
        ? product.gallery
        : [product.image],
    [product]
  );

  const [selectedImage, setSelectedImage] = useState(galleryImages[0]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    recordRecentlyViewed(product.id);
  }, [product.id, recordRecentlyViewed]);

  const relatedProducts = useMemo(
    () =>
      products
        .filter(
          (item) =>
            item.id !== product.id &&
            (item.category === product.category ||
              item.occasions?.some((occ) => product.occasions?.includes(occ)))
        )
        .slice(0, 4),
    [products, product]
  );

  const isWishlisted = wishlistIds.includes(product.id);
  const stockBadge =
    product.stock <= 0
      ? { variant: 'danger', label: 'Currently Out of Stock' }
      : product.stock <= 5
      ? { variant: 'warning', label: `Low Stock · Only ${product.stock} left` }
      : { variant: 'success', label: `In Stock · ${product.stock} available` };

  return (
    <div>
      <section className="section">
        <div className="container">
          <nav className="product-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/shop">Catalogue</Link>
            <ChevronRight size={14} />
            <span>{product.name}</span>
          </nav>

          <div className="product-details-grid">
            <div className="product-gallery">
              <div className="product-main-image-wrap">
                <img
                  src={selectedImage || product.image}
                  alt={product.name}
                  className="product-main-image"
                />
              </div>

              {galleryImages.length > 1 && (
                <div
                  className="product-thumbnails"
                  role="list"
                  aria-label="Product gallery thumbnails"
                >
                  {galleryImages.map((imgSrc, index) => (
                    <button
                      key={`${product.id}-thumb-${index}`}
                      type="button"
                      className={`product-thumb-btn ${
                        (selectedImage || product.image) === imgSrc ? 'active' : ''
                      }`}
                      onClick={() => setSelectedImage(imgSrc)}
                      aria-label={`View image ${index + 1} of ${product.name}`}
                    >
                      <img src={imgSrc} alt={`${product.name} angle ${index + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="product-info-col">
              <div className="product-badges-row">
                <Badge variant="gold">{product.category}</Badge>
                {product.badge && <Badge variant="rosewood">{product.badge}</Badge>}
                <Badge variant={stockBadge.variant}>{stockBadge.label}</Badge>
              </div>

              <h1 className="product-details-title">{product.name}</h1>

              <div className="product-rating-row">
                <span className="product-rating-pill">
                  <Star size={15} fill="#B69A70" color="#B69A70" />
                  {product.rating.toFixed(1)}
                </span>
                <span>({product.reviewsCount || 25} verified gifting reviews)</span>
              </div>

              <div className="product-details-price">
                {formatCurrency(product.price)}
              </div>

              <p className="product-details-desc">{product.description}</p>

              {product.highlights && product.highlights.length > 0 && (
                <div className="product-highlights">
                  <div className="product-highlights-title">Craft &amp; Presentation</div>
                  <ul className="product-highlights-list">
                    {product.highlights.map((detail) => (
                      <li key={detail}>
                        <Check
                          size={15}
                          color="#713F4A"
                          style={{ flexShrink: 0, marginTop: '3px' }}
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {product.occasions && product.occasions.length > 0 && (
                <div className="product-occasions-wrap">
                  <span className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                    Ideal for:
                  </span>
                  {product.occasions.map((occ) => (
                    <Badge key={occ} variant="blush">
                      {occ}
                    </Badge>
                  ))}
                </div>
              )}

              <div className="product-purchase-row">
                <div className="qty-selector" aria-label="Select quantity">
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label="Decrease quantity"
                    disabled={quantity <= 1 || product.stock <= 0}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  >
                    <Minus size={15} />
                  </button>
                  <span className="qty-value">{quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label="Increase quantity"
                    disabled={quantity >= product.stock || product.stock <= 0}
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  >
                    <Plus size={15} />
                  </button>
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  disabled={product.stock <= 0}
                  leftIcon={<ShoppingBag size={17} />}
                  onClick={() => addToCart(product, quantity)}
                >
                  {product.stock <= 0 ? 'Out of Stock' : 'Add to Bag'}
                </Button>

                <Button
                  variant={isWishlisted ? 'secondary' : 'outline'}
                  size="lg"
                  leftIcon={
                    <Heart
                      size={17}
                      fill={isWishlisted ? '#713F4A' : 'none'}
                      color="#713F4A"
                    />
                  }
                  onClick={() => toggleWishlist(product)}
                >
                  {isWishlisted ? 'Saved' : 'Save to Wishlist'}
                </Button>
              </div>

              <div className="product-builder-callout">
                <div>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                    Want to pair this inside a custom keepsake box?
                  </div>
                  <div className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                    Combine multiple gifts with custom ribbon &amp; wax-sealed cards.
                  </div>
                </div>
                <Link to="/build-box">
                  <Button variant="gold" size="sm" leftIcon={<Gift size={14} />}>
                    Open Box Builder
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="section section-beige">
          <div className="container">
            <SectionHeader
              eyebrow="Thoughtful Pairings"
              title="Related Curated Gifts"
              subtitle="Keepsakes that complement your selection beautifully."
            />

            <div className="products-grid">
              {relatedProducts.map((related) => (
                <ProductCard
                  key={related.id}
                  product={related}
                  isWishlisted={wishlistIds.includes(related.id)}
                  onToggleWishlist={toggleWishlist}
                  onQuickAdd={(item) => addToCart(item, 1)}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

/**
 * Product Details Page wrapper keyed by product ID so local gallery and quantity
 * reset cleanly on route navigation without calling setState inside useEffect.
 */
export default function ProductDetailsPage() {
  const { id } = useParams();
  const {
    products,
    wishlistIds,
    toggleWishlist,
    addToCart,
    recordRecentlyViewed,
  } = useShop();

  const product = useMemo(
    () => products.find((item) => item.id === id),
    [products, id]
  );

  if (!product) {
    return (
      <section className="section">
        <div className="container">
          <EmptyState
            icon={<Gift size={26} />}
            title="Gift Not Found"
            description="We could not locate this curated object. Explore our full catalogue to discover available keepsakes."
            action={
              <Link to="/shop">
                <Button variant="primary">Return to Catalogue</Button>
              </Link>
            }
          />
        </div>
      </section>
    );
  }

  return (
    <ProductDetailsContent
      key={product.id}
      product={product}
      products={products}
      wishlistIds={wishlistIds}
      toggleWishlist={toggleWishlist}
      addToCart={addToCart}
      recordRecentlyViewed={recordRecentlyViewed}
    />
  );
}
