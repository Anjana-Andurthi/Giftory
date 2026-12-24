import {
  CARD_FONT_STYLES,
  CARD_TEXT_COLORS,
  GREETING_CARD_DESIGNS,
  MESSAGE_TEMPLATES,
} from '../../data/giftBuilderData';
import { Input } from '../common';
import './GreetingCardEditor.css';

/**
 * Reusable interactive Greeting Card editor (WOW Factor 3) shared across
 * /packaging Studio and Gift Box Builder Step 4.
 */
export default function GreetingCardEditor({ greetingCard, onUpdateCard }) {
  const messageLength = (greetingCard.message || '').length;

  return (
    <div className="card-editor-stack">
      <div className="ds-grid-two">
        <Input
          label="Recipient Name"
          placeholder="e.g., Meera Kapoor"
          value={greetingCard.recipientName}
          onChange={(e) => onUpdateCard({ recipientName: e.target.value })}
        />
        <Input
          label="Sender Name"
          placeholder="e.g., Aarav"
          value={greetingCard.senderName}
          onChange={(e) => onUpdateCard({ senderName: e.target.value })}
        />
      </div>

      {/* Custom Message + Quick Inspiration Prompts */}
      <div className="input-group">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label htmlFor="card-custom-message" className="input-label">
            Custom Greeting Message
          </label>
          <span className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
            {messageLength}/260 chars
          </span>
        </div>
        <textarea
          id="card-custom-message"
          rows={4}
          maxLength={260}
          className="input-field"
          placeholder="Write your personalized note..."
          value={greetingCard.message}
          onChange={(e) => onUpdateCard({ message: e.target.value })}
        />
        <div className="card-templates-row" aria-label="Quick message prompts">
          {MESSAGE_TEMPLATES.map((tpl) => (
            <button
              key={tpl.label}
              type="button"
              className="card-template-pill"
              onClick={() => onUpdateCard({ message: tpl.text })}
            >
              + {tpl.label} Prompt
            </button>
          ))}
        </div>
      </div>

      {/* Card Design Swatches */}
      <div>
        <div className="input-label" style={{ marginBottom: '0.5rem' }}>
          Greeting Card Stock &amp; Frame
        </div>
        <div className="card-designs-grid">
          {GREETING_CARD_DESIGNS.map((design) => {
            const selected = greetingCard.cardDesignId === design.id;
            return (
              <button
                key={design.id}
                type="button"
                className={`card-design-option ${selected ? 'selected' : ''}`}
                onClick={() =>
                  onUpdateCard({
                    cardDesignId: design.id,
                    cardDesignName: design.name,
                    textColor:
                      design.id === 'card-charcoal-noir'
                        ? '#FAF6F0'
                        : greetingCard.textColor === '#FAF6F0'
                        ? '#33272A'
                        : greetingCard.textColor,
                  })
                }
              >
                <span
                  className="card-design-swatch"
                  style={{
                    backgroundColor: design.bgColor,
                    borderColor: design.borderColor,
                  }}
                />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-xs)' }}>
                    {design.name}
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.7rem' }}>
                    {design.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Font Styles */}
      <div>
        <div className="input-label" style={{ marginBottom: '0.5rem' }}>
          Typography Style
        </div>
        <div className="font-options-grid">
          {CARD_FONT_STYLES.map((font) => {
            const selected = greetingCard.fontStyle === font.id;
            return (
              <button
                key={font.id}
                type="button"
                className={`font-option-btn ${selected ? 'selected' : ''}`}
                onClick={() => onUpdateCard({ fontStyle: font.id })}
              >
                <div style={{ fontFamily: font.fontFamily, fontSize: '1.15rem', fontWeight: 600 }}>
                  {font.label}
                </div>
                <div className="text-muted" style={{ fontSize: '0.7rem' }}>
                  {font.id}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Ink Colors */}
      <div>
        <div className="input-label" style={{ marginBottom: '0.5rem' }}>
          Ink Color
        </div>
        <div className="ink-swatches-row">
          {CARD_TEXT_COLORS.map((color) => {
            const selected = greetingCard.textColor === color.hex;
            return (
              <button
                key={color.id}
                type="button"
                className={`ink-swatch-btn ${selected ? 'selected' : ''}`}
                onClick={() => onUpdateCard({ textColor: color.hex })}
              >
                <span className="ink-dot" style={{ backgroundColor: color.hex }} />
                <span>{color.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
