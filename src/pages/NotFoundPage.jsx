import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { Button, EmptyState } from '../components/common';

/**
 * Fallback 404 page for unmatched routes.
 */
export default function NotFoundPage() {
  return (
    <section className="section">
      <div className="container">
        <EmptyState
          icon={<Compass size={26} />}
          title="Page Not Found"
          description="The curated collection or page you are looking for could not be found."
          action={
            <Link to="/">
              <Button variant="primary">Back to GIFTORY</Button>
            </Link>
          }
        />
      </div>
    </section>
  );
}
