/**
 * Pure filtering and sorting utility for GIFTORY Product Catalogue & Occasions.
 * Kept separate from UI components for easy unit testing and reuse.
 */

export function filterAndSortProducts(
  products,
  {
    searchQuery = '',
    category = 'all',
    collection = 'all',
    occasion = 'all',
    generation = 'all',
    priceRange = 'all',
    popularity = 'all',
    maxPrice = 6500,
    inStockOnly = false,
    sortBy = 'featured',
  } = {}
) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = products.filter((product) => {
    // Search across title, category, description, and occasions
    if (normalizedQuery) {
      const searchableText = [
        product.name,
        product.category,
        product.shortDescription,
        ...(product.occasions || []),
      ]
        .join(' ')
        .toLowerCase();

      if (!searchableText.includes(normalizedQuery)) {
        return false;
      }
    }

    // Category filter
    if (category !== 'all' && product.category !== category) {
      return false;
    }

    // Collection slug filter (e.g., from Homepage Featured Collections)
    if (collection !== 'all' && product.collection !== collection) {
      return false;
    }

    // Occasion filter (normalizes apostrophes & spaces cleanly)
    if (occasion !== 'all') {
      const toSlug = (val) =>
        String(val || '')
          .toLowerCase()
          .replace(/['’]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '');
      const normalizedOccasion = toSlug(occasion);
      const hasOccasion = (product.occasions || []).some(
        (occ) =>
          toSlug(occ) === normalizedOccasion ||
          occ.toLowerCase() === occasion.toLowerCase()
      );
      if (!hasOccasion) {
        return false;
      }
    }

    // Generation / age-group filter (Kids, Young Adults, Parents, Elders, All Generations)
    if (generation !== 'all') {
      const prodGen = product.generation || 'parents-adults';
      if (generation === 'kids' && prodGen !== 'kids') {
        return false;
      }
      if (generation === 'all-generations' && prodGen !== 'all-generations') {
        return false;
      }
      if (
        (generation === 'young-adults' ||
          generation === 'parents-adults' ||
          generation === 'grandparents-elders') &&
        prodGen !== generation &&
        prodGen !== 'all-generations'
      ) {
        return false;
      }
    }

    // Popularity filter
    if (popularity === 'popular' && product.rating < 4.9 && (product.reviewsCount || 0) < 70) {
      return false;
    }
    if (popularity === 'best-seller' && !product.isBestSeller) {
      return false;
    }
    if (popularity === 'trending' && !product.isTrending) {
      return false;
    }

    // Price range band filter
    if (priceRange === 'under-1000' && product.price >= 1000) {
      return false;
    }
    if (priceRange === 'under-1500' && product.price >= 1500) {
      return false;
    }
    if (priceRange === '1500-3000' && (product.price < 1500 || product.price > 3000)) {
      return false;
    }
    if (priceRange === 'above-3000' && product.price <= 3000) {
      return false;
    }

    // Max price slider filter
    if (product.price > maxPrice) {
      return false;
    }

    // Availability filter
    if (inStockOnly && product.stock <= 0) {
      return false;
    }

    return true;
  });

  // Sort copy without mutating original array
  const sorted = [...filtered];
  switch (sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      sorted.sort(
        (a, b) =>
          Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)) ||
          String(b.createdAt || '').localeCompare(String(a.createdAt || ''))
      );
      break;
    case 'popular':
      sorted.sort((a, b) => (b.reviewsCount || 0) - (a.reviewsCount || 0) || b.rating - a.rating);
      break;
    case 'rating-desc':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'best-selling':
      sorted.sort(
        (a, b) =>
          Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)) ||
          (b.reviewsCount || 0) - (a.reviewsCount || 0)
      );
      break;
    case 'featured':
    default:
      sorted.sort(
        (a, b) =>
          Number(Boolean(b.isTrending)) - Number(Boolean(a.isTrending)) ||
          b.rating - a.rating
      );
      break;
  }

  return sorted;
}
