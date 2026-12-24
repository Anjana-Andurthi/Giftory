import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Gift, Layers, Palette, PenTool, Ribbon, Sparkles } from 'lucide-react';
import { Badge, Button } from '../../components/common';
import GreetingCardEditor from '../../components/greeting-card/GreetingCardEditor';
import GreetingCardPreview from '../../components/greeting-card/GreetingCardPreview';
import LivePackagingPreview from '../../components/packaging/LivePackagingPreview';
import PackagingSelector from '../../components/packaging/PackagingSelector';
import { useGiftBuilder } from '../../hooks/useGiftBuilder';
import { useShop } from '../../hooks/useShop';
import { formatCurrency } from '../../utils/formatCurrency';
import './PackagingStudioPage.css';

/**
 * Dedicated Custom Packaging Studio & Personalized Greeting Card Atelier (/packaging).
 * Shares GiftBuilderContext so every customization reflects directly inside /build-box and Live Pricing.
 */
export default function PackagingStudioPage() {
  const [activeTab, setActiveTab] = useState('packaging');
  const navigate = useNavigate();
  const { showToast } = useShop();
  const {
    selectedBox,
    selectedSize,
    packaging,
    greetingCard,
    priceBreakdown,
    selectBox,
    updatePackaging,
    updateGreetingCard,
    setStep,
  } = useGiftBuilder();

  const handleContinueInBuilder = () => {
    setStep(2);
    showToast('Your packaging & greeting card design is synced to the Gift Box Builder.', 'success');
    navigate('/build-box');
  };

  return (
    <div className="packaging-studio-page">
      {/* Editorial Studio Header */}
      <section className="studio-header">
        <div className="container">
          <motion.div
            className="studio-hero-grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="studio-hero-copy">
              <Badge variant="gold" icon={<Sparkles size={13} />}>
                Atelier Studio · Editorial Presentation
              </Badge>
              <h1 className="studio-hero-title">
                Custom Packaging &amp; <span>Greeting Card Atelier</span>
              </h1>
              <p className="studio-hero-subtitle">
                Experiment with archival wrapping papers, silk ribbons, styling themes,
                and live handwritten card typography—every choice syncs directly to your
                Gift Box Builder.
              </p>
            </div>

            <div className="studio-specs-strip">
              <div className="studio-spec-pill">
                <Gift size={15} className="studio-spec-icon" />
                <div>
                  <span className="studio-spec-label">Keepsake Box</span>
                  <strong className="studio-spec-val">{selectedBox?.name}</strong>
                </div>
              </div>
              <div className="studio-spec-pill">
                <Layers size={15} className="studio-spec-icon" />
                <div>
                  <span className="studio-spec-label">Wrap Paper</span>
                  <strong className="studio-spec-val">{packaging.wrappingPaperName}</strong>
                </div>
              </div>
              <div className="studio-spec-pill">
                <Ribbon size={15} className="studio-spec-icon" />
                <div>
                  <span className="studio-spec-label">Silk Ribbon</span>
                  <strong className="studio-spec-val">{packaging.ribbonColorName}</strong>
                </div>
              </div>
              <div className="studio-spec-pill">
                <PenTool size={15} className="studio-spec-icon" />
                <div>
                  <span className="studio-spec-label">Card Font</span>
                  <strong className="studio-spec-val">{greetingCard.fontStyle}</strong>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Studio Configurator */}
      <section className="studio-workspace section">
        <div className="container">
          <div className="studio-toolbar">
            <div className="studio-tabs" role="tablist" aria-label="Studio workspace tabs">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'packaging'}
                className={`studio-tab-btn ${activeTab === 'packaging' ? 'active' : ''}`}
                onClick={() => setActiveTab('packaging')}
              >
                <Palette size={16} />
                <span>Custom Packaging Studio</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'card'}
                className={`studio-tab-btn ${activeTab === 'card' ? 'active' : ''}`}
                onClick={() => setActiveTab('card')}
              >
                <PenTool size={16} />
                <span>Greeting Card Personalization</span>
              </button>
            </div>

            <div className="studio-price-chip">
              <span>Live Wrap &amp; Box Total</span>
              <strong>{formatCurrency(priceBreakdown.boxPrice + priceBreakdown.packagingTotal)}</strong>
            </div>
          </div>

          {activeTab === 'packaging' ? (
            <motion.div
              key="packaging-tab"
              className="studio-grid studio-showcase-grid"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Left Sticky Live Preview Stage */}
              <div className="studio-sticky-col">
                <LivePackagingPreview
                  selectedBox={selectedBox}
                  selectedSize={selectedSize}
                  packaging={packaging}
                />

                <motion.div
                  className="studio-sync-banner"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <Badge variant="rosewood" icon={<Sparkles size={12} />}>
                      Synced with Builder
                    </Badge>
                    <strong>Box + Wrap: {formatCurrency(priceBreakdown.boxPrice + priceBreakdown.packagingTotal)}</strong>
                  </div>
                  <p className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                    Ready to fill this custom-wrapped keepsake box with gifts? Jump straight to the Builder with your wrap preserved.
                  </p>
                  <Button
                    variant="primary"
                    size="md"
                    rightIcon={<ArrowRight size={16} />}
                    onClick={handleContinueInBuilder}
                  >
                    Use This Packaging in Box Builder
                  </Button>
                </motion.div>
              </div>

              {/* Right Material & Ribbon Workbench */}
              <div className="studio-workbench-card">
                <PackagingSelector
                  packaging={packaging}
                  selectedBox={selectedBox}
                  onUpdatePackaging={updatePackaging}
                  onSelectBox={selectBox}
                  showBoxSelector={true}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="card-tab"
              className="studio-grid studio-showcase-grid"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Left Sticky Greeting Card Preview */}
              <div className="studio-sticky-col">
                <GreetingCardPreview greetingCard={greetingCard} />

                <motion.div
                  className="studio-sync-banner"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <Badge variant="gold" icon={<Gift size={12} />}>
                      Complimentary Print
                    </Badge>
                    <span className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                      Font: {greetingCard.fontStyle}
                    </span>
                  </div>
                  <p className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                    Your personalized card message and typography are saved automatically for your Gift Box Builder order.
                  </p>
                  <Button
                    variant="primary"
                    size="md"
                    rightIcon={<ArrowRight size={16} />}
                    onClick={handleContinueInBuilder}
                  >
                    Attach Card &amp; Open Box Builder
                  </Button>
                </motion.div>
              </div>

              {/* Right Typography & Message Editor */}
              <div className="studio-workbench-card">
                <GreetingCardEditor
                  greetingCard={greetingCard}
                  onUpdateCard={updateGreetingCard}
                />
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
