import './EmptyState.css';

/**
 * Consistent empty state block for empty wishlists, carts, or search results.
 */
export default function EmptyState({
  icon = null,
  title,
  description,
  action = null,
}) {
  return (
    <div className="empty-state">
      {icon && <div className="empty-state-icon">{icon}</div>}
      <h3 className="empty-state-title">{title}</h3>
      {description && <p className="empty-state-description">{description}</p>}
      {action}
    </div>
  );
}
