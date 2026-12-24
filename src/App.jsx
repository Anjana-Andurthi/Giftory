import { ErrorBoundary } from './components/common';
import { GiftBuilderProvider } from './context/GiftBuilderContext';
import { ShopProvider } from './context/ShopContext';
import AppRoutes from './routes/AppRoutes';

/**
 * Root GIFTORY application component wrapped with ErrorBoundary,
 * ShopProvider, and GiftBuilderProvider.
 */
export default function App() {
  return (
    <ErrorBoundary>
      <ShopProvider>
        <GiftBuilderProvider>
          <AppRoutes />
        </GiftBuilderProvider>
      </ShopProvider>
    </ErrorBoundary>
  );
}
