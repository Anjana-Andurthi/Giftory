import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Cake,
  CheckCircle2,
  Flower2,
  Gift,
  GraduationCap,
  Heart,
  Home as HomeIcon,
  Package,
  Palette,
  PenTool,
  RefreshCw,
  ShieldCheck,
  Smile,
  Sparkles,
  Watch,
} from 'lucide-react';
import { Badge, Button, SectionHeader } from '../../components/common';
import ProductCard from '../../components/products/ProductCard';
import { useShop } from '../../hooks/useShop';
import {
  FEATURED_COLLECTIONS,
  OCCASIONS,
} from '../../data/mockCatalog';
import { setStorageItem } from '../../utils/storage';
import occMugImg from '../../assets/occ-mug.jpg';
import occLampVaseImg from '../../assets/occ-lamp-vase.jpg';
import kidsTeddyBookImg from '../../assets/kids-teddy-book.jpg';
import occLeatherBagImg from '../../assets/occ-leather-bag.jpg';
import heroGiftboxImg from '../../assets/hero-giftbox.jpg';
import productJournalImg from '../../assets/product-journal.jpg';
import './HomePage.css';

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

const QUICK_CATEGORIES = [
  {
    title: 'Personalized Gifts',
    subtitle: 'Make it truly theirs',
    image: occMugImg,
    to: '/shop?category=Frames%20%26%20Keepsakes',
  },
  {
    title: 'Home Decor',
    subtitle: 'Beautify your happy space',
    image: occLampVaseImg,
    to: '/shop?category=Home%20%26%20Kitchen%20Decor',
  },
  {
    title: 'Soft Toys & Kids',
    subtitle: 'Hugs that last forever',
    image: kidsTeddyBookImg,
    to: '/shop?category=Kids%20%26%20Little%20Treasures',
  },
  {
    title: 'Luxury Accessories',
    subtitle: 'Style in every detail',
    image: occLeatherBagImg,
    to: '/shop?category=Watches%20%26%20Jewellery',
  },
  {
    title: 'Gift Hampers',
    subtitle: 'Curated with love',
    image: heroGiftboxImg,
    to: '/shop?category=Curated%20Gift%20Boxes',
  },
  {
    title: 'Stationery Essentials',
    subtitle: 'For work & creative play',
    image: productJournalImg,
    to: '/shop?category=Stationery%20%26%20Desk',
  },
];

const PERFECT_FOR_LINKS = [
  { label: 'Birthdays', to: '/occasions?type=birthday', Icon: Cake },
  { label: 'Anniversaries', to: '/occasions?type=anniversary', Icon: Heart },
  { label: 'Weddings', to: '/occasions?type=wedding', Icon: Sparkles },
  { label: "Mother's Day", to: '/occasions?type=mothers-day', Icon: Flower2 },
  { label: 'Housewarming', to: '/occasions?type=housewarming', Icon: HomeIcon },
  { label: '& More', to: '/occasions', Icon: Gift },
];

const TRUST_PILLARS = [
  { label: 'Premium Quality Products', Icon: Award },
  { label: 'Carefully Handpicked', Icon: Heart },
  { label: 'Safe & Secure Payments', Icon: ShieldCheck },
  { label: 'Easy Returns & Care', Icon: RefreshCw },
  { label: '100% Customer Satisfaction', Icon: Smile },
];

const sectionAnimation = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: {
    duration: 0.65,
    ease: [0.22, 1, 0.36, 1],
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardAnimation = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HomePage() {
  const { products, wishlistIds, toggleWishlist, addToCart } = useShop();
  const [email, setEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState({ type: '', message: '' });

  const bestSellerProducts = products.filter((item) => item.isBestSeller).slice(0, 4);

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValidEmail) {
      setNewsletterStatus({
        type: 'error',
        message: 'Please enter a valid email address to receive our seasonal edit.',
      });
      return;
    }

    setStorageItem('newsletter_subscriber', trimmed);
    setNewsletterStatus({
      type: 'success',
      message: `Thank you. ${trimmed} has been added to the GIFTORY Editorial Dispatch (demo).`,
    });
    setEmail('');
  };

  return (
    <div className="home-page">
      {/* 1. Reference-Inspired Airy Blush Hero Banner + Category Strip + Trust Ribbon */}
      <section className="hero-showcase-band">
        <div className="hero-section hero-blush-banner">
          <img
            src="/images/giftory-luxury-bg.png"
            alt="Deep rosewood GIFTORY keepsake gift box tied with satin ribbon on warm champagne silk with baby's breath and rose petals"
            className="hero-background-image"
            fetchPriority="high"
          />
          <div className="hero-background-overlay" aria-hidden="true" />

          <div className="container hero-stage-grid">
            {/* Left Copy & CTA */}
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <Badge variant="gold" icon={<Sparkles size={12} />}>
                The GIFTORY Signature Collection
              </Badge>

              <h1 className="hero-title hero-blush-title">
                Special
                <span className="hero-script-accent">with Gifts</span>
              </h1>

              <p className="hero-subtitle hero-blush-subtitle">
                Discover unique, thoughtful &amp; premium gifts for every occasion.
                Because every gift tells a beautiful story.
              </p>

              <div className="hero-cta-row">
                <Link to="/shop">
                  <Button
                    variant="primary"
                    size="lg"
                    className="hero-rose-cta"
                    rightIcon={<ArrowRight size={17} />}
                  >
                    Shop Collection
                  </Button>
                </Link>
                <Link to="/build-box">
                  <Button
                    variant="outline"
                    size="lg"
                    className="hero-ivory-cta"
                    leftIcon={<Gift size={17} />}
                  >
                    Build Your Gift Box
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Middle Floating Accents: New Arrivals Seal + "I'm Here For" Card */}
            <div className="hero-middle-floating">
              <motion.div
                className="hero-seal-wrap"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.2 }}
              >
                <Link to="/shop?sort=newest" className="hero-new-arrivals-seal">
                  <span className="hero-seal-title">
                    NEW
                    <br />
                    ARRIVALS
                  </span>
                  <span className="hero-seal-sub">EXPLORE NOW</span>
                  <Heart size={12} className="hero-seal-heart" fill="currentColor" />
                </Link>
              </motion.div>

              <motion.aside
                className="hero-perfect-for-card"
                aria-label="Quick occasion links"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
              >
                <div className="perfect-for-head">
                  <span className="perfect-for-heart">
                    <Heart size={12} fill="currentColor" />
                  </span>
                  <span>I&apos;M HERE FOR:</span>
                </div>
                <ul className="perfect-for-list">
                  {PERFECT_FOR_LINKS.map(({ label, to, Icon }) => (
                    <li key={label}>
                      <Link to={to} className="perfect-for-link">
                        <Icon size={14} className="perfect-for-icon" />
                        <span>{label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.aside>
            </div>

            {/* Open Right Spacer so the GIFTORY gift box photography stays unobstructed */}
            <div className="hero-giftbox-showcase-space" aria-hidden="true" />
          </div>
        </div>

        {/* 6-Card Category Strip Directly Under Hero */}
        <div className="home-category-strip-wrap">
          <div className="container">
            <motion.div
              className="home-category-strip"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {QUICK_CATEGORIES.map((cat) => (
                <motion.div key={cat.title} variants={cardAnimation}>
                  <Link to={cat.to} className="home-cat-tile">
                    <div className="home-cat-thumb">
                      <img src={cat.image} alt={cat.title} loading="lazy" />
                    </div>
                    <div className="home-cat-text">
                      <strong>{cat.title}</strong>
                      <span>{cat.subtitle}</span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            {/* 5-Item Trust Strip */}
            <div className="home-trust-strip">
              {TRUST_PILLARS.map(({ label, Icon }) => (
                <div key={label} className="home-trust-pill">
                  <span className="home-trust-icon">
                    <Icon size={17} strokeWidth={1.7} />
                  </span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vibrant Rose-Pink Ribbon Bar */}
        <div className="home-pink-ribbon">
          <div className="container home-pink-ribbon-inner">
            <span>
              <Gift size={14} /> GIFT MORE, WORRY LESS <Heart size={13} />
            </span>
            <strong>GIFTORY · EDITORIAL GIFTING</strong>
            <span>
              <Heart size={13} /> BECAUSE MEMORIES DESERVE THE BEST <Heart size={13} />
            </span>
          </div>
        </div>
      </section>

      {/* 2. Occasion-Based Categories */}
      <motion.section className="section section-beige home-section" {...sectionAnimation}>
        <div className="container">
          <SectionHeader
            eyebrow="Occasion Discovery"
            title="Curated for Every Meaningful Moment"
            subtitle="Explore gifts tailored to life’s quiet milestones and grand celebrations."
            align="center"
          />

          <motion.div
            className="occasions-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {OCCASIONS.map((occasion) => {
              const IconComponent = OCCASION_ICONS[occasion.id] || Gift;
              return (
                <motion.div
                  key={occasion.id}
                  variants={cardAnimation}
                  whileHover={{ y: -6, scale: 1.015 }}
                  transition={{ duration: 0.25 }}
                >
                  <Link
                    to={`/occasions?type=${occasion.id}`}
                    className="occasion-card"
                  >
                    <img
                      src={occasion.bannerImage}
                      alt=""
                      aria-hidden="true"
                      className="occasion-card-bg"
                      loading="lazy"
                    />
                    <div className="occasion-card-overlay" aria-hidden="true" />
                    <div className="occasion-card-body">
                      <div>
                        <div className="occasion-icon-wrap">
                          <IconComponent size={20} />
                        </div>
                        <h3 className="occasion-name" style={{ marginTop: '0.9rem' }}>
                          {occasion.name}
                        </h3>
                        <p className="occasion-desc" style={{ marginTop: '0.35rem' }}>
                          {occasion.description}
                        </p>
                      </div>
                      <div className="occasion-meta">
                        <span>{occasion.count}</span>
                        <span>Explore →</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* 3. Personalized Gifting Promotion */}
      <motion.section className="section section-beige home-section" {...sectionAnimation}>
        <div className="container">
          <div className="promo-banner">
            <div>
              <span className="promo-eyebrow">The GIFTORY Signature Experience</span>
              <h2 className="promo-title">
                Design a One-of-a-Kind Gift Box in Minutes
              </h2>
              <p className="promo-text">
                Select your keepsake box size, handpick artisan objects, customize
                linen wrap and rosewood ribbons, and preview your personalized greeting
                card with instant live pricing.
              </p>

              <div className="promo-steps">
                <div className="promo-step-item">
                  <Package size={16} />
                  <span>Bespoke Linen &amp; Velvet Boxes</span>
                </div>
                <div className="promo-step-item">
                  <Palette size={16} />
                  <span>Custom Paper &amp; Ribbon Studio</span>
                </div>
                <div className="promo-step-item">
                  <PenTool size={16} />
                  <span>Live Greeting Card Typography</span>
                </div>
                <div className="promo-step-item">
                  <Award size={16} />
                  <span>Instant Price Breakdown</span>
                </div>
              </div>

              <div className="promo-actions">
                <Link to="/build-box">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="promo-btn-ivory"
                    leftIcon={<Gift size={18} />}
                  >
                    Launch Gift Box Builder
                  </Button>
                </Link>
                <Link to="/packaging">
                  <Button
                    variant="outline"
                    size="lg"
                    className="promo-btn-ghost-light"
                  >
                    Open Packaging Studio
                  </Button>
                </Link>
              </div>
            </div>

            <div className="promo-media">
              <img
                src={FEATURED_COLLECTIONS[2].image}
                alt="Grand celebration gift box wrapped in rosewood satin ribbon"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* 4. Best-Selling Products */}
      <motion.section
        className="section home-section best-sellers-section"
        {...sectionAnimation}
      >
        <div className="container">
          <div className="section-top-row">
            <SectionHeader
              eyebrow="Editorial Favorites"
              title="Best-Selling Keepsakes"
              subtitle="Timeless pieces consistently chosen for anniversaries, weddings, and executive milestones."
            />
            <Link to="/shop?sort=best-selling">
              <Button variant="ghost" rightIcon={<ArrowRight size={16} />}>
                Shop Best Sellers
              </Button>
            </Link>
          </div>

          <motion.div
            className="products-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
          >
            {bestSellerProducts.map((product) => (
              <motion.div
                key={product.id}
                variants={cardAnimation}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25 }}
              >
                <ProductCard
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={toggleWishlist}
                  onQuickAdd={(item) => addToCart(item, 1)}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* 5. Newsletter Section */}
      <motion.section className="section section-beige home-section" {...sectionAnimation}>
        <div className="container">
          <div className="newsletter-card">
            <span className="newsletter-eyebrow">THE EDITORIAL DISPATCH</span>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.9rem, 3vw, 2.5rem)',
                marginTop: '0.85rem',
              }}
            >
              Receive Seasonal Gifting Notes
            </h2>
            <p
              className="text-muted"
              style={{ maxWidth: '500px', marginInline: 'auto', marginTop: '0.5rem' }}
            >
              Early access to limited keepsake boxes, festive occasion lookbooks, and
              private concierge offers.
            </p>

            <form className="newsletter-form" onSubmit={handleNewsletterSubmit} noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                className="newsletter-input"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (newsletterStatus.message) {
                    setNewsletterStatus({ type: '', message: '' });
                  }
                }}
              />
              <Button type="submit" variant="primary" size="md">
                Subscribe
              </Button>
            </form>

            {newsletterStatus.message && (
              <p
                className={`newsletter-feedback ${
                  newsletterStatus.type === 'success'
                    ? 'newsletter-feedback-success'
                    : 'newsletter-feedback-error'
                }`}
                role="status"
              >
                {newsletterStatus.type === 'success' && <CheckCircle2 size={16} />}
                <span>{newsletterStatus.message}</span>
              </p>
            )}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
