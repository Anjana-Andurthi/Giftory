import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Badge, Button, Card, SectionHeader } from '../components/common';

/**
 * Clean placeholder route for modules scheduled in upcoming build phases (Phases 3-11).
 */
export default function PhasePlaceholderPage({
  phaseLabel,
  title,
  description,
}) {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          eyebrow={phaseLabel}
          title={title}
          subtitle={description}
        />

        <Card
          variant="ivory"
          elevated
          header={
            <Badge variant="gold" icon={<Sparkles size={13} />}>
              Scheduled in Roadmap
            </Badge>
          }
          footer={
            <Link to="/">
              <Button variant="outline" leftIcon={<ArrowLeft size={16} />}>
                Back to Homepage
              </Button>
            </Link>
          }
        >
          <p className="text-muted">
            This route is already connected in <code>AppRoutes.jsx</code> and ready for its
            dedicated phase implementation. Right now in <strong>Phase 2</strong>, you can
            explore the Homepage, Navigation, Featured Collections, Occasion Categories,
            Trending Gifts, Best Sellers, and Newsletter.
          </p>
        </Card>
      </div>
    </section>
  );
}
