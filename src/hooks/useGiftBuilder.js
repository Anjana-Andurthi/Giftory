import { useContext } from 'react';
import { GiftBuilderContext } from '../context/giftBuilderContextValue';

export function useGiftBuilder() {
  const context = useContext(GiftBuilderContext);
  if (!context) {
    throw new Error('useGiftBuilder must be used inside a GiftBuilderProvider.');
  }
  return context;
}
