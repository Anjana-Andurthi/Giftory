import { GENERATIONS, OCCASIONS } from '../../data/mockCatalog';
import { useShop } from '../../hooks/useShop';
import { formatCurrency } from '../../utils/formatCurrency';
import './ProductFilters.css';

const PRICE_BANDS = [
  { id: 'all', label: 'All Price Tiers' },
  { id: 'under-1000', label: 'Budget Picks (Under ₹1,000)' },
  { id: 'under-1500', label: 'Under ₹1,500' },
  { id: '1500-3000', label: '₹1,500 – ₹3,000' },
  { id: 'above-3000', label: 'Above ₹3,000' },
];

/**
 * Reusable filter sidebar for Catalogue and Occasion discovery pages.
 */
export default function ProductFilters({
  filters,
  onChangeFilter,
  onResetFilters,
}) {
  const { categories } = useShop();

  return (
    <aside className="filters-panel" aria-label="Product filters">
      <div className="filters-header">
        <h2 className="filters-title">Refine Gifts</h2>
        <button
          type="button"
          className="filters-reset-btn"
          onClick={onResetFilters}
        >
          Reset All
        </button>
      </div>

      {/* Category Filter */}
      <div className="filter-group">
        <span className="filter-group-label">Category</span>
        <div className="filter-option-list">
          <button
            type="button"
            className={`filter-option-btn ${filters.category === 'all' ? 'active' : ''}`}
            onClick={() => onChangeFilter('category', 'all')}
          >
            <span>All Categories</span>
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-option-btn ${
                filters.category === category ? 'active' : ''
              }`}
              onClick={() => onChangeFilter('category', category)}
            >
              <span>{category}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Occasion Filter */}
      <div className="filter-group">
        <label htmlFor="occasion-filter" className="filter-group-label">
          Occasion
        </label>
        <select
          id="occasion-filter"
          className="filter-select"
          value={filters.occasion}
          onChange={(e) => onChangeFilter('occasion', e.target.value)}
        >
          <option value="all">All Occasions</option>
          {OCCASIONS.map((occ) => (
            <option key={occ.id} value={occ.id}>
              {occ.name}
            </option>
          ))}
        </select>
      </div>

      {/* Generation / Age Group Filter */}
      <div className="filter-group">
        <label htmlFor="generation-filter" className="filter-group-label">
          Kids &amp; Generations
        </label>
        <select
          id="generation-filter"
          className="filter-select"
          value={filters.generation || 'all'}
          onChange={(e) => onChangeFilter('generation', e.target.value)}
        >
          <option value="all">All Ages (Full Edit)</option>
          {GENERATIONS.map((gen) => (
            <option key={gen.id} value={gen.id}>
              {gen.name} ({gen.ageLabel})
            </option>
          ))}
        </select>
      </div>

      {/* Price Tiers */}
      <div className="filter-group">
        <span className="filter-group-label">Price Tier</span>
        <div className="filter-option-list">
          {PRICE_BANDS.map((band) => (
            <button
              key={band.id}
              type="button"
              className={`filter-option-btn ${
                filters.priceRange === band.id ? 'active' : ''
              }`}
              onClick={() => onChangeFilter('priceRange', band.id)}
            >
              <span>{band.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Max Price Slider */}
      <div className="filter-group">
        <div className="filter-range-header">
          <span className="filter-group-label" style={{ marginBottom: 0 }}>
            Max Price
          </span>
          <strong>{formatCurrency(filters.maxPrice)}</strong>
        </div>
        <input
          type="range"
          min={500}
          max={6500}
          step={100}
          value={filters.maxPrice}
          aria-label="Maximum gift price"
          className="filter-range-input"
          onChange={(e) => onChangeFilter('maxPrice', Number(e.target.value))}
        />
      </div>

      {/* In Stock Filter */}
      <div className="filter-group">
        <label className="filter-checkbox-label">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => onChangeFilter('inStockOnly', e.target.checked)}
          />
          <span>Available in stock only</span>
        </label>
      </div>
    </aside>
  );
}
