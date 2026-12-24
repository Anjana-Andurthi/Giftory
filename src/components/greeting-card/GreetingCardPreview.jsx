import { motion } from 'framer-motion';
import { CARD_FONT_STYLES, GREETING_CARD_DESIGNS } from '../../data/giftBuilderData';
import './GreetingCardPreview.css';

/**
 * Real-time personalized greeting card preview (WOW Factor 3).
 * Reflects recipient, sender, message, card design, font family, and ink color instantly.
 */
export default function GreetingCardPreview({ greetingCard }) {
  const design =
    GREETING_CARD_DESIGNS.find((d) => d.id === greetingCard.cardDesignId) ||
    GREETING_CARD_DESIGNS[0];

  const fontObj =
    CARD_FONT_STYLES.find((f) => f.id === greetingCard.fontStyle) ||
    CARD_FONT_STYLES[0];

  const inkColor = greetingCard.textColor || '#33272A';
  const recipient = greetingCard.recipientName?.trim() || 'Dearest Friend';
  const sender = greetingCard.senderName?.trim() || 'With Warmth';
  const message =
    greetingCard.message?.trim() ||
    'May this curated keepsake bring quiet joy, warmth, and lasting memories to your celebration.';

  return (
    <motion.div
      key={`${design.id}-${fontObj.id}`}
      initial={{ opacity: 0.82, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="greeting-preview-wrapper"
      style={{ backgroundColor: design.bgColor }}
      aria-label="Live greeting card preview"
    >
      <div
        className="greeting-inner-frame"
        style={{
          borderColor: design.borderColor,
          color: inkColor,
          fontFamily: fontObj.fontFamily,
        }}
      >
        <div className="greeting-crest-row">
          <span
            className="greeting-seal-emblem"
            style={{ backgroundColor: design.sealBg }}
            aria-hidden="true"
          >
            G
          </span>
          <span
            className="greeting-design-caption"
            style={{ color: design.accentColor, fontFamily: 'var(--font-body)' }}
          >
            GIFTORY · {design.name}
          </span>
        </div>

        <div className="greeting-salutation">Dear {recipient},</div>

        <p className="greeting-message-body">{message}</p>

        <div className="greeting-signoff">— {sender}</div>
      </div>
    </motion.div>
  );
}
