import {
  GIFT_BOX_DESIGNS,
  PACKAGING_THEMES,
  PREMIUM_PACKAGING_OPTIONS,
  RIBBON_COLORS,
  WRAPPING_PAPERS,
} from '../../data/giftBuilderData';
import { formatCurrency } from '../../utils/formatCurrency';
import './PackagingSelector.css';

/**
 * Reusable interactive Packaging Studio controls shared across
 * /packaging Studio and Gift Box Builder Step 3.
 */
export default function PackagingSelector({
  packaging,
  selectedBox,
  onUpdatePackaging,
  onSelectBox = null,
  showBoxSelector = false,
}) {
  return (
    <div className="packaging-selector">
      {showBoxSelector && onSelectBox && selectedBox && (
        <div>
          <h3 className="packaging-group-title">1. Base Keepsake Box</h3>
          <div className="paper-grid">
            {GIFT_BOX_DESIGNS.map((box) => {
              const selected = selectedBox.id === box.id;
              return (
                <button
                  key={box.id}
                  type="button"
                  className={`paper-card ${selected ? 'selected' : ''}`}
                  onClick={() => onSelectBox(box.id)}
                >
                  <img
                    src={box.image}
                    alt={box.name}
                    className="paper-swatch"
                    style={{ objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                      {box.name}
                    </div>
                    <div className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                      {formatCurrency(box.basePrice)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Wrapping Paper */}
      <div>
        <h3 className="packaging-group-title">Wrapping Paper Design</h3>
        <div className="paper-grid">
          {WRAPPING_PAPERS.map((paper) => {
            const selected = packaging.wrappingPaperId === paper.id;
            return (
              <button
                key={paper.id}
                type="button"
                className={`paper-card ${selected ? 'selected' : ''}`}
                onClick={() =>
                  onUpdatePackaging({
                    wrappingPaperId: paper.id,
                    wrappingPaperName: paper.name,
                    wrappingPaperCharge: paper.charge,
                  })
                }
              >
                <span
                  className={`paper-swatch giftbox-mockup-pattern-${paper.patternType}`}
                  style={{ backgroundColor: paper.swatchBg }}
                />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                    {paper.name}
                  </div>
                  <div className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                    +{formatCurrency(paper.charge)} · {paper.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Ribbon Colors */}
      <div>
        <h3 className="packaging-group-title">Silk &amp; Velvet Ribbon Color</h3>
        <div className="ribbon-grid">
          {RIBBON_COLORS.map((ribbon) => {
            const selected = packaging.ribbonColorId === ribbon.id;
            return (
              <button
                key={ribbon.id}
                type="button"
                className={`ribbon-chip ${selected ? 'selected' : ''}`}
                onClick={() =>
                  onUpdatePackaging({
                    ribbonColorId: ribbon.id,
                    ribbonColorName: ribbon.name,
                    ribbonHex: ribbon.hex,
                  })
                }
              >
                <span
                  className="ribbon-dot"
                  style={{ backgroundColor: ribbon.hex }}
                />
                <span>{ribbon.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Packaging Theme */}
      <div>
        <h3 className="packaging-group-title">Packaging Styling Theme</h3>
        <div className="themes-grid">
          {PACKAGING_THEMES.map((theme) => {
            const selected = packaging.themeId === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                className={`box-size-card ${selected ? 'selected' : ''}`}
                onClick={() =>
                  onUpdatePackaging({
                    themeId: theme.id,
                    themeName: theme.name,
                  })
                }
              >
                <div className="box-size-header">
                  <span className="box-size-name" style={{ fontSize: 'var(--text-base)' }}>
                    {theme.name}
                  </span>
                  <span
                    style={{
                      width: '14px',
                      height: '14px',
                      borderRadius: '999px',
                      backgroundColor: theme.accentHex,
                    }}
                  />
                </div>
                <p className="box-design-meta">{theme.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Premium Options */}
      <div>
        <h3 className="packaging-group-title">Premium Finishing Touches</h3>
        <div className="themes-grid">
          {PREMIUM_PACKAGING_OPTIONS.map((opt) => {
            const selected = packaging.premiumOptionId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                className={`box-size-card ${selected ? 'selected' : ''}`}
                onClick={() =>
                  onUpdatePackaging({
                    premiumOptionId: opt.id,
                    premiumOptionName: opt.name,
                    premiumCharge: opt.charge,
                  })
                }
              >
                <div className="box-size-header">
                  <span className="box-size-name" style={{ fontSize: 'var(--text-base)' }}>
                    {opt.name}
                  </span>
                  <span className="box-size-price">
                    {opt.charge === 0 ? 'Included' : `+${formatCurrency(opt.charge)}`}
                  </span>
                </div>
                <p className="box-design-meta">{opt.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
