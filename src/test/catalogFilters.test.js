import { describe, expect, it } from 'vitest';
import { OCCASIONS, PRODUCTS } from '../data/mockCatalog';
import { filterAndSortProducts } from '../utils/catalogFilters';

describe('catalogFilters & occasion isolation', () => {
  it('assigns 5 unique non-overlapping products to each of the 8 occasions', () => {
    const seenIds = new Set();

    OCCASIONS.forEach((occasion) => {
      const items = filterAndSortProducts(PRODUCTS, {
        occasion: occasion.id,
        maxPrice: 10000,
      });
      expect(items.length).toBe(5);
      items.forEach((item) => {
        expect(seenIds.has(item.id)).toBe(false);
        seenIds.add(item.id);
      });
    });

    expect(seenIds.size).toBe(40);
  });

  it('filters by price tier and sorts ascending and by newest arrival', () => {
    const under1500 = filterAndSortProducts(PRODUCTS, {
      priceRange: 'under-1500',
      maxPrice: 10000,
      sortBy: 'price-asc',
    });

    expect(under1500.length).toBeGreaterThan(0);
    expect(under1500.every((p) => p.price < 1500)).toBe(true);
    for (let i = 1; i < under1500.length; i += 1) {
      expect(under1500[i].price).toBeGreaterThanOrEqual(under1500[i - 1].price);
    }

    const newest = filterAndSortProducts(PRODUCTS, {
      sortBy: 'newest',
      maxPrice: 10000,
    });
    expect(newest[0].isNewArrival).toBe(true);
  });

  it('filters dedicated kids gifts and all-generations family gifts cleanly', () => {
    const kidsItems = filterAndSortProducts(PRODUCTS, {
      generation: 'kids',
      maxPrice: 10000,
    });
    expect(kidsItems).toHaveLength(5);
    expect(kidsItems.every((item) => item.generation === 'kids')).toBe(true);

    const allGenItems = filterAndSortProducts(PRODUCTS, {
      generation: 'all-generations',
      maxPrice: 10000,
    });
    expect(allGenItems.length).toBeGreaterThanOrEqual(5);
    expect(allGenItems.every((item) => item.generation === 'all-generations')).toBe(true);

    const elderItems = filterAndSortProducts(PRODUCTS, {
      generation: 'grandparents-elders',
      maxPrice: 10000,
    });
    expect(elderItems.some((item) => item.id === 'gen-302')).toBe(true);
    expect(elderItems.some((item) => item.id === 'kids-201')).toBe(false);
  });

  it('contains exact 9 categories, 51 unique products with exact category counts and unique images', () => {
    const expectedCounts = {
      'Curated Gift Boxes': 6,
      'Kids & Little Treasures': 4,
      'Cakes & Confections': 4,
      'Flowers & Plants': 6,
      'Frames & Keepsakes': 8,
      'Watches & Jewellery': 4,
      'Beauty & Fragrance': 7,
      'Stationery & Desk': 6,
      'Home & Kitchen Decor': 6,
    };

    expect(PRODUCTS).toHaveLength(51);

    Object.entries(expectedCounts).forEach(([category, count]) => {
      const items = filterAndSortProducts(PRODUCTS, {
        category,
        maxPrice: 10000,
      });
      expect(items).toHaveLength(count);
    });

    const uniqueImages = new Set(PRODUCTS.map((item) => item.image));
    expect(uniqueImages.size).toBe(51);
  });
});
