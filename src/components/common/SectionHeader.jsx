import './SectionHeader.css';

/**
 * Editorial SectionHeader with optional gold eyebrow and subtitle.
 */
export default function SectionHeader({
  eyebrow = '',
  title,
  subtitle = '',
  align = 'left',
  className = '',
}) {
  return (
    <div
      className={[
        'section-header',
        align === 'center' ? 'section-header-center' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
