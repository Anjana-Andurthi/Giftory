import { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, Search, Sparkles, CheckCircle2 } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Modal,
  SectionHeader,
} from '../../components/common';
import './DesignSystemPage.css';

const BRAND_SWATCHES = [
  { name: 'Rosewood', hex: '#713F4A', variable: '--color-primary', usage: 'Primary CTAs & brand identity' },
  { name: 'Warm Ivory', hex: '#FAF6F0', variable: '--color-background', usage: 'Dominant page background' },
  { name: 'Muted Blush', hex: '#D8C4B8', variable: '--color-blush', usage: 'Secondary accents & selected states' },
  { name: 'Antique Gold', hex: '#B69A70', variable: '--color-gold', usage: 'Premium highlights & details' },
  { name: 'Deep Charcoal', hex: '#33272A', variable: '--color-text', usage: 'Main editorial typography' },
  { name: 'Soft Beige', hex: '#EAE1D8', variable: '--color-beige', usage: 'Cards, panels & soft sections' },
];

/**
 * Phase 1 Foundation Showcase verifying the Rosewood & Ivory design system,
 * typography hierarchy, Framer Motion transitions, and reusable UI primitives.
 */
export default function DesignSystemPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [recipientName, setRecipientName] = useState('');
  const [inputError, setInputError] = useState('');

  const handleValidateSample = () => {
    if (!recipientName.trim()) {
      setInputError('Please enter a recipient name to test validation.');
      return;
    }
    setInputError('');
    setIsModalOpen(true);
  };

  return (
    <div>
      {/* Editorial Hero Preview */}
      <section className="ds-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Badge variant="gold" icon={<Sparkles size={13} />}>
              Phase 1 · Architecture &amp; Design System
            </Badge>
            <h1 className="ds-hero-title">
              The Art of Thoughtful Gifting.
            </h1>
            <p className="ds-hero-lead">
              Personalized gifts. Beautifully curated. Thoughtfully delivered. This
              foundational workspace verifies our Rosewood &amp; Ivory editorial design tokens,
              typography scale, routing, and reusable component library.
            </p>
            <div className="ds-actions-row">
              <Button
                variant="primary"
                size="lg"
                leftIcon={<Gift size={18} />}
                onClick={() => setIsModalOpen(true)}
              >
                Preview Editorial Modal
              </Button>
              <Button variant="outline" size="lg" onClick={handleValidateSample}>
                Test Form Validation
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Color Palette */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Brand Palette"
            title="Rosewood & Ivory Color System"
            subtitle="Every surface, action button, and border across Customer and Admin dashboards derives from these six editorial tones."
          />

          <div className="ds-grid-swatches">
            {BRAND_SWATCHES.map((swatch) => (
              <Card key={swatch.variable} variant="ivory" elevated interactive>
                <div
                  className="swatch-preview"
                  style={{ backgroundColor: swatch.hex }}
                  aria-label={`${swatch.name} swatch ${swatch.hex}`}
                />
                <div className="swatch-name">{swatch.name}</div>
                <div className="swatch-meta">
                  {swatch.hex} · <code>{swatch.variable}</code>
                </div>
                <div className="swatch-meta">{swatch.usage}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Typography & Reusable Components */}
      <section className="section section-beige">
        <div className="container">
          <SectionHeader
            eyebrow="UI Foundation"
            title="Typography & Reusable Components"
            subtitle="Modular React primitives built without Bootstrap or external UI templates."
          />

          <div className="ds-grid-two">
            <Card
              variant="ivory"
              elevated
              header={<h3>Editorial Typography Hierarchy</h3>}
            >
              <div className="ds-type-sample">
                <div>
                  <Badge variant="neutral">Heading · Cormorant Garamond</Badge>
                  <h1 style={{ fontSize: '2.2rem', marginTop: '0.5rem' }}>
                    Bespoke Keepsake Collections
                  </h1>
                </div>
                <div>
                  <Badge variant="neutral">Subheading · Playfair Display</Badge>
                  <h2 style={{ fontSize: '1.45rem', marginTop: '0.5rem' }}>
                    Hand-wrapped in signature linen &amp; silk ribbon
                  </h2>
                </div>
                <div>
                  <Badge variant="neutral">Body &amp; UI · DM Sans</Badge>
                  <p className="text-muted" style={{ marginTop: '0.5rem' }}>
                    Clean geometric readability for product pricing, cart summaries,
                    interactive gift-box steps, and admin analytics tables.
                  </p>
                </div>
              </div>
            </Card>

            <Card
              variant="ivory"
              elevated
              header={<h3>Interactive Controls &amp; States</h3>}
            >
              <div className="ds-stack">
                <div className="ds-component-row">
                  <Button variant="primary" size="sm">Primary</Button>
                  <Button variant="secondary" size="sm">Secondary</Button>
                  <Button variant="outline" size="sm">Outline</Button>
                  <Button variant="gold" size="sm">Gold</Button>
                  <Button variant="ghost" size="sm">Ghost</Button>
                </div>

                <div className="ds-component-row">
                  <Badge variant="rosewood">Best Seller</Badge>
                  <Badge variant="gold">Limited Edition</Badge>
                  <Badge variant="blush">Anniversary</Badge>
                  <Badge variant="success" icon={<CheckCircle2 size={12} />}>
                    In Stock
                  </Badge>
                </div>

                <Input
                  label="Sample Recipient Name"
                  placeholder="e.g., Ananya Sharma"
                  leftIcon={<Search size={16} />}
                  value={recipientName}
                  error={inputError}
                  helperText="Try clicking 'Test Form Validation' while empty or filled."
                  onChange={(e) => {
                    setRecipientName(e.target.value);
                    if (inputError) setInputError('');
                  }}
                />
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Empty State Preview */}
      <section className="section">
        <div className="container">
          <EmptyState
            icon={<Gift size={26} />}
            title="Ready for Phase 2 — Homepage & Navigation"
            description="Once you confirm Phase 1 is working properly, we will replace this foundation preview with the full GIFTORY Homepage, Navbar, Hero, Featured Collections, and Footer."
            action={
              <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                Inspect Modal Component
              </Button>
            }
          />
        </div>
      </section>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="GIFTORY Editorial Dialog"
        subtitle="Accessible modal with Escape key support, backdrop blur, and Framer Motion."
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Close
            </Button>
            <Button variant="primary" onClick={() => setIsModalOpen(false)}>
              Confirm
            </Button>
          </>
        }
      >
        <p className="text-muted">
          {recipientName.trim()
            ? `Personalized preview ready for ${recipientName.trim()}.`
            : 'This reusable Modal component will power quick product previews, gift-box confirmations, and admin dialogs across the platform.'}
        </p>
      </Modal>
    </div>
  );
}
