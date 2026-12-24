import heroGiftboxImg from '../assets/hero-giftbox.jpg';
import collectionKeepsakeImg from '../assets/collection-keepsake.jpg';
import collectionCelebrationImg from '../assets/collection-celebration.jpg';
import productPralinesImg from '../assets/product-pralines.jpg';

export const GIFT_BOX_DESIGNS = [
  {
    id: 'box-ivory-linen',
    name: 'Ivory Linen Keepsake Box',
    tagline: 'Architectural woven bookcloth with concealed magnetic closure.',
    basePrice: 350,
    material: 'Belgian Ivory Linen & Rigid Board',
    badge: 'Signature',
    surfaceColor: '#FAF6F0',
    image: heroGiftboxImg,
  },
  {
    id: 'box-rosewood-velvet',
    name: 'Rosewood Velvet Presentation Trunk',
    tagline: 'Plush matte velvet exterior lined in warm blush suede.',
    basePrice: 520,
    material: 'Pressed Rosewood Velvet & Brass Clasp',
    badge: 'Luxury',
    surfaceColor: '#6D3B46',
    image: collectionKeepsakeImg,
  },
  {
    id: 'box-celebration-ribbon',
    name: 'Grand Celebration Satin Ribbon Box',
    tagline: 'Classic cream rigid box finished with hand-tied rosewood grosgrain.',
    basePrice: 440,
    material: 'Textured Cotton Board & Silk Ribbon',
    badge: 'Popular',
    surfaceColor: '#F3ECE2',
    image: collectionCelebrationImg,
  },
  {
    id: 'box-heritage-chest',
    name: 'Heritage Parchment Collector Chest',
    tagline: 'Warm cocoa-lined presentation chest with embossed inner tissue.',
    basePrice: 480,
    material: 'Artisan Kraft Linen & Parchment Liner',
    badge: 'Artisan',
    surfaceColor: '#E5D8CA',
    image: productPralinesImg,
  },
];

export const GIFT_BOX_SIZES = [
  {
    id: 'size-petite',
    name: 'Petite',
    dimensions: '22 × 18 × 9 cm',
    maxItems: 3,
    priceAddon: 0,
    description: 'Ideal for 2–3 delicate keepsakes, candles, or confections.',
  },
  {
    id: 'size-signature',
    name: 'Signature',
    dimensions: '28 × 24 × 11 cm',
    maxItems: 5,
    priceAddon: 180,
    description: 'Our balanced best-seller accommodating up to 5 full-size gifts.',
  },
  {
    id: 'size-grand',
    name: 'Grand',
    dimensions: '36 × 30 × 13 cm',
    maxItems: 8,
    priceAddon: 360,
    description: 'Generous heirloom hamper built for milestone gifting (up to 8 items).',
  },
];

export const BUILDER_STEPS = [
  { id: 1, key: 'box', label: 'Select Box', shortLabel: 'Box' },
  { id: 2, key: 'products', label: 'Choose Products', shortLabel: 'Gifts' },
  { id: 3, key: 'packaging', label: 'Packaging', shortLabel: 'Wrap' },
  { id: 4, key: 'card', label: 'Greeting Card', shortLabel: 'Card' },
  { id: 5, key: 'preview', label: 'Final Preview', shortLabel: 'Preview' },
  { id: 6, key: 'cart', label: 'Add to Bag', shortLabel: 'Save' },
];

export const WRAPPING_PAPERS = [
  {
    id: 'paper-ivory-botanical',
    name: 'Ivory Botanical Cotton Wrap',
    description: 'Soft cream handmade cotton sheet with subtle pressed grain.',
    charge: 90,
    swatchBg: '#FAF6F0',
    patternType: 'linen',
  },
  {
    id: 'paper-rosewood-linen',
    name: 'Rosewood Matte Linen Foil',
    description: 'Deep rosewood matte paper accented with delicate gold fleck.',
    charge: 140,
    swatchBg: '#713F4A',
    patternType: 'dots',
  },
  {
    id: 'paper-blush-silk',
    name: 'Muted Blush Tissue & Emboss',
    description: 'Romantic blush herringbone tissue layered over crisp board.',
    charge: 110,
    swatchBg: '#E6D5CB',
    patternType: 'stripes',
  },
  {
    id: 'paper-gold-atelier',
    name: 'Antique Gold Heritage Print',
    description: 'Warm champagne parchment with fine geometric foil borders.',
    charge: 160,
    swatchBg: '#DFCEB4',
    patternType: 'grid',
  },
];

export const RIBBON_COLORS = [
  { id: 'ribbon-rosewood', name: 'Rosewood Silk', hex: '#713F4A', finish: 'Double-faced silk' },
  { id: 'ribbon-gold', name: 'Antique Gold Satin', hex: '#B69A70', finish: 'Brushed satin' },
  { id: 'ribbon-blush', name: 'Muted Blush Grosgrain', hex: '#D8C4B8', finish: 'Ribbed cotton' },
  { id: 'ribbon-charcoal', name: 'Deep Charcoal Velvet', hex: '#33272A', finish: 'Plush velvet' },
  { id: 'ribbon-ivory', name: 'Warm Ivory Organza', hex: '#EFE7DC', finish: 'Sheer weave' },
];

export const PACKAGING_THEMES = [
  {
    id: 'theme-editorial',
    name: 'Editorial Luxury',
    description: 'Understated ivory tones, clean margins, and timeless gold crest.',
    accentHex: '#B69A70',
  },
  {
    id: 'theme-romantic',
    name: 'Romantic Rosewood',
    description: 'Deep plum-rosewood ribbons paired with soft blush tissue layers.',
    accentHex: '#713F4A',
  },
  {
    id: 'theme-minimal',
    name: 'Minimalist Atelier',
    description: 'Monochrome warm cream wrap with crisp charcoal typography.',
    accentHex: '#33272A',
  },
  {
    id: 'theme-festive',
    name: 'Festive Heirloom',
    description: 'Warm metallic shimmer, botanical sprigs, and celebratory accents.',
    accentHex: '#9C7E54',
  },
];

export const PREMIUM_PACKAGING_OPTIONS = [
  {
    id: 'prem-standard',
    name: 'Standard Linen Fold',
    description: 'Signature ivory tissue nest with minimal seal.',
    charge: 0,
  },
  {
    id: 'prem-wax-seal',
    name: 'Antique Gold Wax Seal',
    description: 'Hand-stamped molten wax crest on outer ribbon.',
    charge: 120,
  },
  {
    id: 'prem-botanicals',
    name: 'Pressed Botanicals & Wax Seal',
    description: 'Dried eucalyptus sprig, blush rosebud & gold seal.',
    charge: 220,
  },
  {
    id: 'prem-brass-tag',
    name: 'Engraved Brass Keepsake Tag',
    description: 'Custom-stamped keepsake charm tied to silk bow.',
    charge: 350,
  },
];

export const GREETING_CARD_DESIGNS = [
  {
    id: 'card-ivory-crest',
    name: 'Ivory Gold Crest',
    description: 'Warm ivory 350 gsm cotton stock with antique gold frame.',
    bgColor: '#FDFBF8',
    borderColor: '#B69A70',
    accentColor: '#B69A70',
    sealBg: '#B69A70',
  },
  {
    id: 'card-rosewood-border',
    name: 'Rosewood Atelier Frame',
    description: 'Cream deckle card edged in deep rosewood editorial trim.',
    bgColor: '#FAF6F0',
    borderColor: '#713F4A',
    accentColor: '#713F4A',
    sealBg: '#713F4A',
  },
  {
    id: 'card-blush-botanical',
    name: 'Muted Blush Keepsake',
    description: 'Soft blush-tinted cardstock with delicate warm border.',
    bgColor: '#F3EAE4',
    borderColor: '#C5ACA0',
    accentColor: '#713F4A',
    sealBg: '#8A535F',
  },
  {
    id: 'card-charcoal-noir',
    name: 'Charcoal Monograph',
    description: 'Dramatic deep espresso-charcoal note card with gold seal.',
    bgColor: '#33272A',
    borderColor: '#B69A70',
    accentColor: '#D8C4B8',
    sealBg: '#B69A70',
  },
];

export const CARD_FONT_STYLES = [
  { id: 'Cormorant Garamond', label: 'Editorial Serif', fontFamily: '"Cormorant Garamond", serif' },
  { id: 'Playfair Display', label: 'Classic Poetic', fontFamily: '"Playfair Display", serif' },
  { id: 'Dancing Script', label: 'Handwritten Script', fontFamily: '"Dancing Script", cursive' },
  { id: 'DM Sans', label: 'Modern Minimal', fontFamily: '"DM Sans", sans-serif' },
];

export const CARD_TEXT_COLORS = [
  { id: 'ink-charcoal', name: 'Deep Charcoal', hex: '#33272A' },
  { id: 'ink-rosewood', name: 'Rosewood Ink', hex: '#713F4A' },
  { id: 'ink-gold', name: 'Antique Bronze', hex: '#7D6238' },
  { id: 'ink-forest', name: 'Botanical Sage', hex: '#3E5646' },
  { id: 'ink-ivory', name: 'Warm Ivory (for dark cards)', hex: '#FAF6F0' },
];

export const MESSAGE_TEMPLATES = [
  {
    label: 'Anniversary',
    text: 'Here is to every quiet morning, shared laughter, and milestone still ahead of us. Happy Anniversary.',
  },
  {
    label: 'Birthday',
    text: 'Wishing you a year filled with calm moments, joyful discoveries, and things chosen just for you.',
  },
  {
    label: 'Thank You',
    text: 'Your thoughtfulness never goes unnoticed. Please accept this small token of heartfelt gratitude.',
  },
  {
    label: 'Corporate',
    text: 'With sincere appreciation for your partnership and dedication throughout this remarkable year.',
  },
];

export const INITIAL_PACKAGING = {
  wrappingPaperId: WRAPPING_PAPERS[0].id,
  wrappingPaperName: WRAPPING_PAPERS[0].name,
  wrappingPaperCharge: WRAPPING_PAPERS[0].charge,
  ribbonColorId: RIBBON_COLORS[0].id,
  ribbonColorName: RIBBON_COLORS[0].name,
  ribbonHex: RIBBON_COLORS[0].hex,
  themeId: PACKAGING_THEMES[0].id,
  themeName: PACKAGING_THEMES[0].name,
  premiumOptionId: PREMIUM_PACKAGING_OPTIONS[1].id,
  premiumOptionName: PREMIUM_PACKAGING_OPTIONS[1].name,
  premiumCharge: PREMIUM_PACKAGING_OPTIONS[1].charge,
};

export const INITIAL_GREETING_CARD = {
  recipientName: '',
  senderName: '',
  message: '',
  cardDesignId: GREETING_CARD_DESIGNS[0].id,
  cardDesignName: GREETING_CARD_DESIGNS[0].name,
  fontStyle: CARD_FONT_STYLES[0].id,
  textColor: CARD_TEXT_COLORS[0].hex,
};
