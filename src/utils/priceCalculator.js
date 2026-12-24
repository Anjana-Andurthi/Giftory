/**
 * Pure pricing and coupon calculation utilities for GIFTORY (WOW Factor 2).
 * All financial math lives outside React UI components for accuracy,
 * reusability (Gift Box Builder + Cart + Checkout), and easy testing.
 */

export const COUPON_CODES = [
  {
    code: 'GIFT10',
    type: 'percent',
    value: 10,
    minSubtotal: 0,
    maxDiscount: 750,
    description: '10% off any order (up to ₹750)',
  },
  {
    code: 'WELCOME15',
    type: 'percent',
    value: 15,
    minSubtotal: 1000,
    maxDiscount: 1000,
    description: '15% off orders above ₹1,000 (up to ₹1,000)',
  },
  {
    code: 'ROSEWOOD500',
    type: 'flat',
    value: 500,
    minSubtotal: 3500,
    maxDiscount: 500,
    description: 'Flat ₹500 off curated orders above ₹3,500',
  },
];

/**
 * Validates a coupon code against a numeric subtotal and returns discount details.
 */
export function evaluateCoupon(rawCode, subtotal) {
  const normalizedCode = (rawCode || '').trim().toUpperCase();
  if (!normalizedCode) {
    return {
      isValid: false,
      coupon: null,
      discountAmount: 0,
      message: '',
    };
  }

  const matched = COUPON_CODES.find((c) => c.code === normalizedCode);
  if (!matched) {
    return {
      isValid: false,
      coupon: null,
      discountAmount: 0,
      message: `Coupon "${normalizedCode}" is not recognized. Try GIFT10 or ROSEWOOD500.`,
    };
  }

  if (subtotal < matched.minSubtotal) {
    return {
      isValid: false,
      coupon: matched,
      discountAmount: 0,
      message: `${matched.code} requires a minimum subtotal of ₹${matched.minSubtotal.toLocaleString('en-IN')}.`,
    };
  }

  let rawDiscount =
    matched.type === 'percent'
      ? Math.round((subtotal * matched.value) / 100)
      : matched.value;

  if (matched.maxDiscount) {
    rawDiscount = Math.min(rawDiscount, matched.maxDiscount);
  }

  const discountAmount = Math.min(subtotal, Math.max(0, rawDiscount));

  return {
    isValid: true,
    coupon: matched,
    discountAmount,
    message: `${matched.code} applied — you save ₹${discountAmount.toLocaleString('en-IN')}.`,
  };
}

/**
 * Calculates complete itemized pricing for a custom gift box.
 */
export function calculateGiftBoxPrice({
  selectedBox,
  selectedSize,
  selectedProducts = [],
  packaging = {},
  couponCode = '',
}) {
  const boxBasePrice = Number(selectedBox?.basePrice) || 0;
  const sizeAddonPrice = Number(selectedSize?.priceAddon) || 0;
  const boxPrice = boxBasePrice + sizeAddonPrice;

  const lineItems = selectedProducts.map((item) => {
    const unitPrice = Number(item.price) || 0;
    const quantity = Math.max(0, Number(item.quantity) || 0);
    return {
      id: item.id,
      name: item.name,
      unitPrice,
      quantity,
      lineTotal: unitPrice * quantity,
    };
  });

  const productsTotal = lineItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const totalItemsCount = lineItems.reduce((sum, item) => sum + item.quantity, 0);

  const wrappingPaperCharge = Number(packaging?.wrappingPaperCharge) || 0;
  const premiumPackagingCharge = Number(packaging?.premiumCharge) || 0;
  const packagingTotal = wrappingPaperCharge + premiumPackagingCharge;

  const subtotal = boxPrice + productsTotal + packagingTotal;
  const couponResult = evaluateCoupon(couponCode, subtotal);
  const finalTotal = Math.max(0, subtotal - couponResult.discountAmount);

  return {
    boxBasePrice,
    sizeAddonPrice,
    boxPrice,
    lineItems,
    productsTotal,
    totalItemsCount,
    wrappingPaperCharge,
    premiumPackagingCharge,
    packagingTotal,
    subtotal,
    discountAmount: couponResult.discountAmount,
    appliedCoupon: couponResult.isValid ? couponResult.coupon : null,
    couponMessage: couponResult.message,
    isCouponValid: couponResult.isValid,
    finalTotal,
  };
}

/**
 * Shared Cart & Checkout calculator (reused in Phase 9).
 */
export function calculateCartTotals({
  cart = [],
  couponCode = '',
  freeShippingThreshold = 1499,
  standardShippingFee = 149,
}) {
  const itemsSubtotal = cart.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1),
    0
  );

  const couponResult = evaluateCoupon(couponCode, itemsSubtotal);
  const discountedSubtotal = Math.max(0, itemsSubtotal - couponResult.discountAmount);

  const shippingFee =
    itemsSubtotal === 0 || discountedSubtotal >= freeShippingThreshold
      ? 0
      : standardShippingFee;

  const finalTotal = discountedSubtotal + shippingFee;

  return {
    itemsSubtotal,
    discountAmount: couponResult.discountAmount,
    appliedCoupon: couponResult.isValid ? couponResult.coupon : null,
    couponMessage: couponResult.message,
    isCouponValid: couponResult.isValid,
    shippingFee,
    freeShippingThreshold,
    finalTotal,
  };
}
