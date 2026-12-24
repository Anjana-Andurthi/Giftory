import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { BUILDER_STEPS } from '../../data/giftBuilderData';
import './BuilderStepper.css';

/**
 * Interactive 6-step progress bar allowing forward and backward step navigation.
 */
export default function BuilderStepper({ currentStep, onSelectStep }) {
  const progressPercent = Math.round((currentStep / BUILDER_STEPS.length) * 100);

  return (
    <div className="builder-stepper-shell">
      <nav className="builder-stepper" aria-label="Gift Box Builder steps">
        {BUILDER_STEPS.map((step) => {
          const isActive = step.id === currentStep;
          const isCompleted = step.id < currentStep;

          return (
            <motion.button
              key={step.id}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={[
                'stepper-item',
                isActive ? 'active' : '',
                isCompleted ? 'completed' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-current={isActive ? 'step' : undefined}
              onClick={() => onSelectStep(step.id)}
            >
              <span className="stepper-num">
                {isCompleted ? <Check size={14} /> : step.id}
              </span>
              <span className="stepper-meta">
                <span className="stepper-step-kicker">Step {step.id}</span>
                <span className="stepper-label">{step.label}</span>
              </span>
            </motion.button>
          );
        })}
      </nav>

      <div className="builder-progress-track" aria-hidden="true">
        <motion.div
          className="builder-progress-fill"
          initial={false}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
