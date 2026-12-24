import { useState } from 'react';
import { GENERATIONS, OCCASIONS } from '../../data/mockCatalog';
import { Button, Input, Modal } from '../common';

/**
 * Reusable Add / Edit Product modal for Admin Product Management.
 */
export default function AdminProductModal({
  isOpen,
  onClose,
  initialProduct = null,
  categories = [],
  imagePresets = [],
  onSave,
}) {
  const isEditing = Boolean(initialProduct);

  const [form, setForm] = useState(() => ({
    name: initialProduct?.name || '',
    category: initialProduct?.category || categories[0] || 'Curated Gift Boxes',
    price: initialProduct?.price || 1990,
    originalPrice: initialProduct?.originalPrice || '',
    stock: initialProduct?.stock ?? 15,
    badge: initialProduct?.badge || 'Curated',
    shortDescription: initialProduct?.shortDescription || '',
    description: initialProduct?.description || '',
    generation: initialProduct?.generation || 'all-generations',
    occasions: initialProduct?.occasions || ['Birthday'],
    image: initialProduct?.image || imagePresets[0]?.image || '',
  }));

  const [error, setError] = useState('');

  const handleToggleOccasion = (occName) => {
    setForm((prev) => {
      const exists = prev.occasions.includes(occName);
      return {
        ...prev,
        occasions: exists
          ? prev.occasions.filter((o) => o !== occName)
          : [...prev.occasions, occName],
      };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || Number(form.price) <= 0) {
      setError('Product name and a positive price are required.');
      return;
    }

    const numericPrice = Number(form.price);
    const numericOriginal = form.originalPrice ? Number(form.originalPrice) : null;
    const discountPercent =
      numericOriginal && numericOriginal > numericPrice
        ? Math.round(((numericOriginal - numericPrice) / numericOriginal) * 100)
        : undefined;

    const selectedGen = GENERATIONS.find((g) => g.id === form.generation);

    onSave({
      ...(initialProduct || {}),
      name: form.name.trim(),
      category: form.category,
      price: numericPrice,
      originalPrice: numericOriginal && numericOriginal > numericPrice ? numericOriginal : undefined,
      discountPercent,
      stock: Math.max(0, Number(form.stock) || 0),
      badge: form.badge.trim(),
      generation: form.generation,
      ageGroupLabel: selectedGen ? `${selectedGen.name} (${selectedGen.ageLabel})` : 'All Generations',
      shortDescription:
        form.shortDescription.trim() || 'Handcrafted keepsake curated for thoughtful gifting.',
      description:
        form.description.trim() ||
        form.shortDescription.trim() ||
        'Thoughtfully assembled in our Rosewood & Ivory studio.',
      occasions: form.occasions,
      image: form.image,
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Gift Product' : 'Add New Gift Product'}
      subtitle="Changes persist to LocalStorage and update Storefront & Occasions immediately."
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            {isEditing ? 'Save Changes' : 'Create Product'}
          </Button>
        </>
      }
    >
      <form className="ds-stack" onSubmit={handleSubmit}>
        <Input
          label="Product Name"
          required
          value={form.name}
          error={error}
          onChange={(e) => {
            setForm({ ...form, name: e.target.value });
            if (error) setError('');
          }}
        />

        <div className="ds-grid-two">
          <div className="input-group">
            <label htmlFor="admin-prod-cat" className="input-label">
              Category
            </label>
            <select
              id="admin-prod-cat"
              className="occasion-select"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Editorial Badge"
            placeholder="e.g., Best Seller"
            value={form.badge}
            onChange={(e) => setForm({ ...form, badge: e.target.value })}
          />
        </div>

        <div className="ds-grid-two">
          <Input
            label="Selling Price (₹)"
            type="number"
            min="1"
            required
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <Input
            label="Original Price (₹, optional)"
            type="number"
            min="0"
            placeholder="For discount badge"
            value={form.originalPrice}
            onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
          />
        </div>

        <div className="ds-grid-two">
          <Input
            label="Stock Quantity"
            type="number"
            min="0"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
          />

          <div className="input-group">
            <label htmlFor="admin-prod-img" className="input-label">
              Studio Image Preset
            </label>
            <select
              id="admin-prod-img"
              className="occasion-select"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
            >
              {imagePresets.map((preset) => (
                <option key={preset.label} value={preset.image}>
                  {preset.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Input
          label="Short Summary"
          value={form.shortDescription}
          onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
        />

        <div className="input-group">
          <label htmlFor="admin-prod-gen" className="input-label">
            Recipient Generation / Age Group
          </label>
          <select
            id="admin-prod-gen"
            className="occasion-select"
            value={form.generation}
            onChange={(e) => setForm({ ...form, generation: e.target.value })}
          >
            {GENERATIONS.map((gen) => (
              <option key={gen.id} value={gen.id}>
                {gen.name} ({gen.ageLabel})
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="input-label" style={{ marginBottom: '0.45rem' }}>
            Assign to Occasion Collections
          </div>
          <div className="admin-occasion-toggle-grid">
            {OCCASIONS.map((occ) => {
              const active = form.occasions.includes(occ.name);
              return (
                <button
                  key={occ.id}
                  type="button"
                  className={`admin-occ-toggle ${active ? 'active' : ''}`}
                  onClick={() => handleToggleOccasion(occ.name)}
                >
                  {occ.name}
                </button>
              );
            })}
          </div>
        </div>
      </form>
    </Modal>
  );
}
