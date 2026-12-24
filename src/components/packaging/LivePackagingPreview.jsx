import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Leaf, Rotate3d, Sparkles } from 'lucide-react';
import { WRAPPING_PAPERS } from '../../data/giftBuilderData';
import { formatCurrency } from '../../utils/formatCurrency';
import { Badge } from '../common';
import './LivePackagingPreview.css';

/**
 * Interactive layered visual preview of selected wrapping paper, ribbon finish,
 * packaging theme, and premium finishing touches.
 */
export default function LivePackagingPreview({
  selectedBox,
  selectedSize,
  packaging,
}) {
  const [viewMode, setViewMode] = useState('tilted');

  const paperObj =
    WRAPPING_PAPERS.find((p) => p.id === packaging.wrappingPaperId) ||
    WRAPPING_PAPERS[0];

  const packagingTotal =
    (packaging.wrappingPaperCharge || 0) + (packaging.premiumCharge || 0);

  const showWaxSeal =
    packaging.premiumOptionId === 'prem-wax-seal' ||
    packaging.premiumOptionId === 'prem-botanicals';
  const showBotanicals = packaging.premiumOptionId === 'prem-botanicals';
  const showBrassTag = packaging.premiumOptionId === 'prem-brass-tag';

  return (
    <div className="packaging-preview-card">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <Badge variant="gold" icon={<Sparkles size={12} />}>
            Live Packaging Mockup
          </Badge>
          <h3
            style={{
              fontFamily: 'var(--font-subheading)',
              fontSize: 'var(--text-lg)',
              marginTop: '0.35rem',
            }}
          >
            {selectedBox?.name} ({selectedSize?.name})
          </h3>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.35rem' }}>
          <strong style={{ color: 'var(--color-primary)' }}>
            +{formatCurrency(packagingTotal)} wrap &amp; finish
          </strong>
          <div className="packaging-view-toggle" role="group" aria-label="Box preview angle">
            <button
              type="button"
              className={`packaging-view-btn ${viewMode === 'tilted' ? 'active' : ''}`}
              onClick={() => setViewMode('tilted')}
            >
              <Rotate3d size={12} />
              <span>Atelier 3D</span>
            </button>
            <button
              type="button"
              className={`packaging-view-btn ${viewMode === 'flat' ? 'active' : ''}`}
              onClick={() => setViewMode('flat')}
            >
              <Eye size={12} />
              <span>Top View</span>
            </button>
          </div>
        </div>
      </div>

      {/* Layered Gift Box Canvas with Framer Motion 3D Perspective & Animations */}
      <div className="packaging-stage">
        <div className="packaging-stage-glow" aria-hidden="true" />
        <motion.div
          key={`${paperObj.id}-${packaging.ribbonColorId}-${viewMode}`}
          initial={{ scale: 0.92, opacity: 0.75 }}
          animate={{
            scale: 1,
            opacity: 1,
            rotateX: viewMode === 'tilted' ? 14 : 0,
            rotateZ: viewMode === 'tilted' ? -6 : 0,
          }}
          whileHover={{ scale: 1.04, rotateZ: 0, rotateX: 4 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          className={`giftbox-mockup giftbox-mockup-pattern-${paperObj.patternType}`}
          style={{ backgroundColor: paperObj.swatchBg }}
          aria-label={`Gift box wrapped in ${packaging.wrappingPaperName} with ${packaging.ribbonColorName} ribbon`}
        >
          {/* Cross Ribbons */}
          <motion.div
            className="giftbox-ribbon-v"
            initial={{ scaleY: 0.4 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.35 }}
            style={{ backgroundColor: packaging.ribbonHex }}
          />
          <motion.div
            className="giftbox-ribbon-h"
            initial={{ scaleX: 0.4 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.35 }}
            style={{ backgroundColor: packaging.ribbonHex }}
          />

          {/* Center Bow */}
          <motion.div
            className="giftbox-bow-center"
            initial={{ scale: 0.6, rotate: -15 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 16 }}
            style={{ color: packaging.ribbonHex }}
          >
            <span className="giftbox-bow-loop giftbox-bow-loop-left" />
            <span className="giftbox-bow-loop giftbox-bow-loop-right" />
          </motion.div>

          {/* Premium Finishing Badges */}
          <AnimatePresence>
            {showWaxSeal && (
              <motion.div
                key="wax-seal"
                className="giftbox-seal-badge"
                title="Antique Gold Wax Seal"
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              >
                G
              </motion.div>
            )}

            {showBotanicals && (
              <motion.div
                key="botanicals"
                className="giftbox-botanical-sprig"
                title="Pressed Botanicals"
                initial={{ scale: 0, y: -10 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0 }}
                transition={{ type: 'spring', stiffness: 280, damping: 18 }}
              >
                <Leaf size={16} />
              </motion.div>
            )}

            {showBrassTag && (
              <motion.div
                key="brass-tag"
                className="giftbox-brass-tag"
                initial={{ scale: 0, x: 10 }}
                animate={{ scale: 1, x: 0 }}
                exit={{ scale: 0 }}
                transition={{ type: 'spring', stiffness: 280, damping: 18 }}
              >
                GIFTORY
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Active Configuration Summary */}
      <div className="packaging-meta-list">
        <div className="packaging-meta-item">
          <div className="packaging-meta-label">Wrapping Paper</div>
          <div className="packaging-meta-value">{packaging.wrappingPaperName}</div>
        </div>
        <div className="packaging-meta-item">
          <div className="packaging-meta-label">Ribbon Finish</div>
          <div className="packaging-meta-value">{packaging.ribbonColorName}</div>
        </div>
        <div className="packaging-meta-item">
          <div className="packaging-meta-label">Styling Theme</div>
          <div className="packaging-meta-value">{packaging.themeName}</div>
        </div>
        <div className="packaging-meta-item">
          <div className="packaging-meta-label">Finishing Touch</div>
          <div className="packaging-meta-value">{packaging.premiumOptionName}</div>
        </div>
      </div>
    </div>
  );
}
