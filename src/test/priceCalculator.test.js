import { describe, expect, it } from 'vitest';
import {
  calculateCartTotals,
  calculateGiftBoxPrice,
  evaluateCoupon,
} from '../utils/priceCalculator';

describe('priceCalculator utilities', () => {
  it('computes accurate gift box subtotal, coupon discount, and final total', () => {
    const result = calculateGiftBoxPrice({
      selectedBox: { basePrice: 350 },
      selectedSize: { priceAddon: 180 },
      selectedProducts: [
        { id: 'p1', name: 'Candle', price: 1200, quantity: 2 },
        { id: 'p2', name: 'Truffles', price: 1000, quantity: 1 },
      ],
      packaging: { wrappingPaperCharge: 90, premiumCharge: 120 },
      couponCode: 'GIFT10',
    });

    // Box: 530, Products: 3400, Packaging: 210 => Subtotal: 4140
    expect(result.boxPrice).toBe(530);
    expect(result.productsTotal).toBe(3400);
    expect(result.totalItemsCount).toBe(3);
    expect(result.packagingTotal).toBe(210);
    expect(result.subtotal).toBe(4140);
    expect(result.isCouponValid).toBe(true);
    expect(result.discountAmount).toBe(414);
    expect(result.finalTotal).toBe(3726);
  });

  it('rejects coupons below minimum subtotal threshold', () => {
    const res = evaluateCoupon('ROSEWOOD500', 2000);
    expect(res.isValid).toBe(false);
    expect(res.discountAmount).toBe(0);
    expect(res.message).toContain('minimum subtotal');
  });

  it('caps percentage discounts at maxDiscount and waives shipping above threshold', () => {
    const totals = calculateCartTotals({
      cart: [{ id: 'x', price: 10000, quantity: 1 }],
      couponCode: 'GIFT10',
    });

    expect(totals.itemsSubtotal).toBe(10000);
    expect(totals.discountAmount).toBe(750); // GIFT10 maxDiscount = 750
    expect(totals.shippingFee).toBe(0);
    expect(totals.finalTotal).toBe(9250);
  });

  it('charges standard shipping fee below threshold', () => {
    const totals = calculateCartTotals({
      cart: [{ id: 'x', price: 1200, quantity: 1 }],
      couponCode: '',
    });
    expect(totals.shippingFee).toBe(149);
    expect(totals.finalTotal).toBe(1349);
  });

  it('applies GIFT10 cleanly on starter gift boxes and lower-priced single gifts', () => {
    const starterTotals = calculateCartTotals({
      cart: [{ id: 'kids-205', price: 1190, quantity: 1 }],
      couponCode: 'gift10',
    });
    expect(starterTotals.isCouponValid).toBe(true);
    expect(starterTotals.discountAmount).toBe(119);
    expect(starterTotals.finalTotal).toBe(1190 - 119 + 149);
  });
});
