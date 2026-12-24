import { useId } from 'react';
import './Input.css';

/**
 * Accessible form input with label, optional icon, helper text, and error display.
 */
export default function Input({
  label,
  helperText = '',
  error = '',
  required = false,
  leftIcon = null,
  className = '',
  id,
  ...props
}) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className={`input-group ${className}`.trim()}>
      {label && (
        <label htmlFor={inputId} className="input-label">
          {label}
          {required && <span className="input-required">*</span>}
        </label>
      )}
      <div className="input-wrapper">
        {leftIcon && <span className="input-icon-left">{leftIcon}</span>}
        <input
          id={inputId}
          required={required}
          aria-invalid={Boolean(error)}
          className={[
            'input-field',
            leftIcon ? 'input-field-with-icon' : '',
            error ? 'input-field-error' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        />
      </div>
      {error ? (
        <p className="input-error-text" role="alert">
          {error}
        </p>
      ) : (
        helperText && <p className="input-helper">{helperText}</p>
      )}
    </div>
  );
}
