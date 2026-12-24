
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">

          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-wordmark">
              GIFTORY<span>.</span>
            </Link>

            <p className="footer-tagline">
              The Art of Thoughtful Gifting.
            </p>

            <p className="footer-description">
              Thoughtfully curated gifts for life's meaningful moments.
            </p>
          </div>

          {/* Shop */}
          <div className="footer-column">
            <h3 className="footer-heading">Explore</h3>
            <ul className="footer-list">
              <li><Link to="/shop" className="footer-link">All Gift Objects</Link></li>
              <li><Link to="/occasions" className="footer-link">Shop by Occasion</Link></li>
              <li><Link to="/build-box" className="footer-link">Build Your Gift Box</Link></li>
              <li><Link to="/packaging" className="footer-link">Packaging Studio</Link></li>
            </ul>
          </div>

          {/* Customer */}
          <div className="footer-column">
            <h3 className="footer-heading">Your GIFTORY</h3>
            <ul className="footer-list">
              <li><Link to="/wishlist" className="footer-link">Wishlist</Link></li>
              <li><Link to="/cart" className="footer-link">Shopping Bag</Link></li>
              <li><Link to="/dashboard" className="footer-link">My Account</Link></li>
              <li><Link to="/dashboard" className="footer-link">Track Your Order</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-column">
            <h3 className="footer-heading">Concierge</h3>
            <ul className="footer-list">
              <li>
                <a href="mailto:concierge@giftory.studio" className="footer-link footer-contact">
                  <Mail size={14} />
                  Get in Touch
                </a>
              </li>
              <li>
                <span className="footer-hours">Mon–Sat · 10 AM – 7 PM</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <span>© {CURRENT_YEAR} GIFTORY. Crafted with care.</span>
          <span className="footer-demo-note">
            Rosewood & Ivory · Editorial Gifting
          </span>
          <Link to="/shop" className="footer-back-to-shop">
            Discover Gifts <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
