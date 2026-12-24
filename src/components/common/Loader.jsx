import './Loader.css';

/**
 * Editorial loading indicator.
 */
export default function Loader({ label = 'Preparing curated gifts...' }) {
  return (
    <div className="loader-container" role="status" aria-live="polite">
      <div className="loader-ring" aria-hidden="true" />
      <p className="loader-label">{label}</p>
    </div>
  );
}
