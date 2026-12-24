import './Badge.css';

/**
 * Editorial Badge pill for tags, luxury tiers, and order statuses.
 */
export default function Badge({
  children,
  variant = 'rosewood',
  icon = null,
  className = '',
}) {
  return (
    <span className={`badge badge-${variant} ${className}`.trim()}>
      {icon && <span className="badge-icon">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
