import './Card.css';

/**
 * Editorial Card container with surface variants and optional hover lift.
 */
export default function Card({
  children,
  variant = 'ivory',
  elevated = false,
  interactive = false,
  padded = true,
  className = '',
  header = null,
  footer = null,
  ...props
}) {
  const classes = [
    'card',
    `card-variant-${variant}`,
    elevated ? 'card-elevated' : '',
    interactive ? 'card-interactive' : '',
    padded ? 'card-padded' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...props}>
      {header && <div className="card-header">{header}</div>}
      <div className="card-body">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
}
