import { Check, CheckCircle2, ClipboardList, Gift, PackageCheck, Truck } from 'lucide-react';
import { ORDER_STATUS_STEPS } from '../../data/mockOrders';
import './OrderTimeline.css';

const STEP_ICONS = {
  'Order Placed': ClipboardList,
  'Order Confirmed': CheckCircle2,
  'Gift Being Packed': Gift,
  Shipped: PackageCheck,
  'Out for Delivery': Truck,
  Delivered: Check,
};

/**
 * 6-stage visual order progress timeline (WOW Factor 7).
 */
export default function OrderTimeline({ currentStatus }) {
  const activeIndex = Math.max(0, ORDER_STATUS_STEPS.indexOf(currentStatus));

  return (
    <div className="order-timeline" role="list" aria-label="Order delivery timeline">
      {ORDER_STATUS_STEPS.map((stepLabel, idx) => {
        const Icon = STEP_ICONS[stepLabel] || Check;
        const isCompleted = idx < activeIndex;
        const isCurrent = idx === activeIndex;

        return (
          <div
            key={stepLabel}
            role="listitem"
            className={[
              'timeline-step',
              isCompleted ? 'completed' : '',
              isCurrent ? 'current' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <div className="timeline-node" aria-hidden="true">
              {isCompleted ? <Check size={15} /> : <Icon size={15} />}
            </div>
            <span className="timeline-step-label">{stepLabel}</span>
          </div>
        );
      })}
    </div>
  );
}
