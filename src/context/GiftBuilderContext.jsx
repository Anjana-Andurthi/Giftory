import { useCallback, useEffect, useMemo, useReducer } from 'react';
import { GIFT_BOX_DESIGNS, GIFT_BOX_SIZES } from '../data/giftBuilderData';
import { useShop } from '../hooks/useShop';
import {
  DEFAULT_BUILDER_STATE,
  GIFT_BUILDER_ACTIONS,
  giftBuilderReducer,
} from '../reducers/giftBuilderReducer';
import { calculateGiftBoxPrice, evaluateCoupon } from '../utils/priceCalculator';
import { getStorageItem, setStorageItem } from '../utils/storage';
import { GiftBuilderContext } from './giftBuilderContextValue';

function createInitialBuilderState() {
  const saved = getStorageItem('gift_builder', null);
  if (saved && typeof saved === 'object') {
    return { ...DEFAULT_BUILDER_STATE, ...saved };
  }
  return DEFAULT_BUILDER_STATE;
}

/**
 * Provides persistent multi-step Gift Box Builder state across routes and refreshes.
 */
export function GiftBuilderProvider({ children }) {
  const [state, dispatch] = useReducer(
    giftBuilderReducer,
    undefined,
    createInitialBuilderState
  );
  const { showToast } = useShop();

  useEffect(() => {
    setStorageItem('gift_builder', state);
  }, [state]);

  const selectedBox = useMemo(
    () =>
      GIFT_BOX_DESIGNS.find((b) => b.id === state.selectedBoxId) ||
      GIFT_BOX_DESIGNS[0],
    [state.selectedBoxId]
  );

  const selectedSize = useMemo(
    () =>
      GIFT_BOX_SIZES.find((s) => s.id === state.selectedSizeId) ||
      GIFT_BOX_SIZES[1],
    [state.selectedSizeId]
  );

  const totalItemsCount = useMemo(
    () => state.selectedProducts.reduce((sum, item) => sum + item.quantity, 0),
    [state.selectedProducts]
  );

  const priceBreakdown = useMemo(
    () =>
      calculateGiftBoxPrice({
        selectedBox,
        selectedSize,
        selectedProducts: state.selectedProducts,
        packaging: state.packaging,
        couponCode: state.couponCode,
      }),
    [selectedBox, selectedSize, state.selectedProducts, state.packaging, state.couponCode]
  );

  const setStep = useCallback((step) => {
    dispatch({ type: GIFT_BUILDER_ACTIONS.SET_STEP, payload: step });
  }, []);

  const selectBox = useCallback((boxId) => {
    dispatch({ type: GIFT_BUILDER_ACTIONS.SELECT_BOX, payload: boxId });
  }, []);

  const selectSize = useCallback(
    (sizeId) => {
      const targetSize = GIFT_BOX_SIZES.find((s) => s.id === sizeId);
      if (targetSize && totalItemsCount > targetSize.maxItems) {
        showToast(
          `Your box currently has ${totalItemsCount} items. Remove ${
            totalItemsCount - targetSize.maxItems
          } item(s) before switching to ${targetSize.name}.`,
          'warning'
        );
        return;
      }
      dispatch({ type: GIFT_BUILDER_ACTIONS.SELECT_SIZE, payload: sizeId });
    },
    [totalItemsCount, showToast]
  );

  const addProductToBox = useCallback(
    (product) => {
      if (totalItemsCount >= selectedSize.maxItems) {
        showToast(
          `${selectedSize.name} box holds up to ${selectedSize.maxItems} items. Upgrade to a larger box size to add more.`,
          'warning'
        );
        return;
      }
      dispatch({ type: GIFT_BUILDER_ACTIONS.ADD_PRODUCT, payload: product });
      showToast(`Added "${product.name}" to your custom box.`, 'success');
    },
    [totalItemsCount, selectedSize, showToast]
  );

  const updateBoxProductQty = useCallback(
    (productId, nextQuantity) => {
      const currentItem = state.selectedProducts.find((i) => i.id === productId);
      if (!currentItem) return;

      const delta = nextQuantity - currentItem.quantity;
      if (delta > 0 && totalItemsCount + delta > selectedSize.maxItems) {
        showToast(
          `${selectedSize.name} box capacity (${selectedSize.maxItems} items) reached.`,
          'warning'
        );
        return;
      }

      dispatch({
        type: GIFT_BUILDER_ACTIONS.UPDATE_PRODUCT_QTY,
        payload: { productId, quantity: nextQuantity },
      });
    },
    [state.selectedProducts, totalItemsCount, selectedSize, showToast]
  );

  const removeProductFromBox = useCallback((productId) => {
    dispatch({ type: GIFT_BUILDER_ACTIONS.REMOVE_PRODUCT, payload: productId });
  }, []);

  const updatePackaging = useCallback((partialPackaging) => {
    dispatch({
      type: GIFT_BUILDER_ACTIONS.UPDATE_PACKAGING,
      payload: partialPackaging,
    });
  }, []);

  const updateGreetingCard = useCallback((partialCard) => {
    dispatch({
      type: GIFT_BUILDER_ACTIONS.UPDATE_GREETING_CARD,
      payload: partialCard,
    });
  }, []);

  const applyCoupon = useCallback(
    (code) => {
      const normalized = (code || '').trim().toUpperCase();
      if (!normalized) {
        showToast('Enter a promo code or tap one of the codes below (e.g. GIFT10).', 'warning');
        return;
      }
      const evaluation = evaluateCoupon(normalized, priceBreakdown.subtotal);
      dispatch({
        type: GIFT_BUILDER_ACTIONS.APPLY_COUPON,
        payload: normalized,
      });
      showToast(evaluation.message, evaluation.isValid ? 'success' : 'warning');
    },
    [priceBreakdown.subtotal, showToast]
  );

  const clearCoupon = useCallback(() => {
    dispatch({ type: GIFT_BUILDER_ACTIONS.CLEAR_COUPON });
    showToast('Promo code removed from custom box.', 'info');
  }, [showToast]);

  const loadCustomBoxForEdit = useCallback((customBox) => {
    dispatch({ type: GIFT_BUILDER_ACTIONS.LOAD_FOR_EDIT, payload: customBox });
  }, []);

  const resetBuilder = useCallback(() => {
    dispatch({ type: GIFT_BUILDER_ACTIONS.RESET_BUILDER });
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      selectedBox,
      selectedSize,
      totalItemsCount,
      priceBreakdown,
      setStep,
      selectBox,
      selectSize,
      addProductToBox,
      updateBoxProductQty,
      removeProductFromBox,
      updatePackaging,
      updateGreetingCard,
      applyCoupon,
      clearCoupon,
      loadCustomBoxForEdit,
      resetBuilder,
    }),
    [
      state,
      selectedBox,
      selectedSize,
      totalItemsCount,
      priceBreakdown,
      setStep,
      selectBox,
      selectSize,
      addProductToBox,
      updateBoxProductQty,
      removeProductFromBox,
      updatePackaging,
      updateGreetingCard,
      applyCoupon,
      clearCoupon,
      loadCustomBoxForEdit,
      resetBuilder,
    ]
  );

  return (
    <GiftBuilderContext.Provider value={value}>
      {children}
    </GiftBuilderContext.Provider>
  );
}
