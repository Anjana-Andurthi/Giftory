import { Component } from 'react';
import Button from './Button';
import EmptyState from './EmptyState';

/**
 * Global React Error Boundary catching unexpected render errors
 * and presenting a calm Rosewood & Ivory recovery state.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[GIFTORY ErrorBoundary]', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <section className="section">
          <div className="container">
            <EmptyState
              title="Something unexpected occurred"
              description="We encountered a temporary rendering issue. Return to the GIFTORY homepage to continue exploring."
              action={
                <Button variant="primary" onClick={this.handleReset}>
                  Return Home
                </Button>
              }
            />
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
