import { Check, Package } from 'lucide-react';
import { GIFT_BOX_DESIGNS, GIFT_BOX_SIZES } from '../../data/giftBuilderData';
import { Badge } from '../common';
import { formatCurrency } from '../../utils/formatCurrency';
import './StepSelectBox.css';

/**
 * Step 1: Select Gift Box Design and Box Size.
 */
export default function StepSelectBox({
  selectedBox,
  selectedSize,
  onSelectBox,
  onSelectSize,
}) {
  return (
    <div className="step-block">
      {/* Box Design Grid */}
      <div>
        <h2 className="step-section-title">1. Choose Your Keepsake Box Design</h2>
        <p className="step-section-subtitle">
          Every GIFTORY box is crafted from heavyweight archival board for long-term keepsake storage.
        </p>

        <div className="box-designs-grid">
          {GIFT_BOX_DESIGNS.map((box) => {
            const isSelected = box.id === selectedBox.id;
            return (
              <button
                key={box.id}
                type="button"
                className={`box-design-card ${isSelected ? 'selected' : ''}`}
                onClick={() => onSelectBox(box.id)}
              >
                <div className="box-design-media">
                  <img src={box.image} alt={box.name} />
                  {isSelected && (
                    <span className="box-design-check" aria-label="Selected box">
                      <Check size={15} />
                    </span>
                  )}
                </div>
                <div className="box-design-body">
                  <div className="box-design-top">
                    <span className="box-design-name">{box.name}</span>
                    <span className="box-design-price">{formatCurrency(box.basePrice)}</span>
                  </div>
                  <p className="box-design-meta">{box.tagline}</p>
                  <div style={{ marginTop: '0.25rem' }}>
                    <Badge variant={isSelected ? 'rosewood' : 'neutral'}>
                      {box.material}
                    </Badge>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Box Size Selector */}
      <div>
        <h2 className="step-section-title">2. Select Box Proportions</h2>
        <p className="step-section-subtitle">
          Size determines how many curated gifts fit comfortably inside your arrangement.
        </p>

        <div className="box-sizes-grid">
          {GIFT_BOX_SIZES.map((size) => {
            const isSelected = size.id === selectedSize.id;
            return (
              <button
                key={size.id}
                type="button"
                className={`box-size-card ${isSelected ? 'selected' : ''}`}
                onClick={() => onSelectSize(size.id)}
              >
                <div className="box-size-header">
                  <span className="box-size-name">{size.name}</span>
                  <span className="box-size-price">
                    {size.priceAddon === 0 ? 'Included' : `+${formatCurrency(size.priceAddon)}`}
                  </span>
                </div>
                <Badge variant="gold">Up to {size.maxItems} gifts</Badge>
                <p className="box-design-meta">{size.dimensions}</p>
                <p className="box-design-meta">{size.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Box Details Readout */}
      <div className="box-selected-details">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Package size={22} color="#713F4A" />
          <div>
            <div style={{ fontWeight: 600 }}>
              Selected: {selectedBox.name} ({selectedSize.name})
            </div>
            <div className="box-design-meta">
              {selectedSize.dimensions} · Capacity: up to {selectedSize.maxItems} items ·{' '}
              {selectedBox.material}
            </div>
          </div>
        </div>
        <div style={{ fontWeight: 700, color: 'var(--color-primary)' }}>
          Box Base: {formatCurrency(selectedBox.basePrice + selectedSize.priceAddon)}
        </div>
      </div>
    </div>
  );
}
