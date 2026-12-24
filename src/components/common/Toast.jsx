import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Sparkles, X } from 'lucide-react';
import './Toast.css';

/**
 * Editorial Toast notification stack rendered at bottom-right.
 */
export default function ToastContainer({ toasts = [], onDismiss }) {
  return (
    <div className="toast-viewport" aria-live="polite" aria-atomic="true">
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon =
            toast.variant === 'success'
              ? CheckCircle2
              : toast.variant === 'warning'
              ? AlertCircle
              : Sparkles;

          return (
            <motion.div
              key={toast.id}
              className={`toast-item toast-item-${toast.variant}`}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.2 }}
            >
              <div className="toast-content">
                <Icon size={16} aria-hidden="true" />
                <span>{toast.message}</span>
              </div>
              <button
                type="button"
                className="toast-close"
                aria-label="Dismiss notification"
                onClick={() => onDismiss(toast.id)}
              >
                <X size={15} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
