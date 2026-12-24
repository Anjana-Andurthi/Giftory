import {
  GIFT_BOX_DESIGNS,
  GIFT_BOX_SIZES,
  INITIAL_GREETING_CARD,
  INITIAL_PACKAGING,
} from '../data/giftBuilderData';

export const GIFT_BUILDER_ACTIONS = {
  SET_STEP: 'SET_STEP',
  SELECT_BOX: 'SELECT_BOX',
  SELECT_SIZE: 'SELECT_SIZE',
  ADD_PRODUCT: 'ADD_PRODUCT',
  UPDATE_PRODUCT_QTY: 'UPDATE_PRODUCT_QTY',
  REMOVE_PRODUCT: 'REMOVE_PRODUCT',
  UPDATE_PACKAGING: 'UPDATE_PACKAGING',
  UPDATE_GREETING_CARD: 'UPDATE_GREETING_CARD',
  APPLY_COUPON: 'APPLY_COUPON',
  CLEAR_COUPON: 'CLEAR_COUPON',
  LOAD_FOR_EDIT: 'LOAD_FOR_EDIT',
  RESET_BUILDER: 'RESET_BUILDER',
};

export const DEFAULT_BUILDER_STATE = {
  currentStep: 1,
  selectedBoxId: GIFT_BOX_DESIGNS[0].id,
  selectedSizeId: GIFT_BOX_SIZES[1].id, // Signature (up to 5 items)
  selectedProducts: [], // [{ id, name, category, price, image, stock, quantity }]
  packaging: INITIAL_PACKAGING,
  greetingCard: INITIAL_GREETING_CARD,
  couponCode: '',
  editingCartItemId: null,
};

/**
 * Pure reducer governing all 6 steps of the Interactive Gift Box Builder.
 */
export function giftBuilderReducer(state, action) {
  switch (action.type) {
    case GIFT_BUILDER_ACTIONS.SET_STEP: {
      const nextStep = Math.max(1, Math.min(6, action.payload));
      return { ...state, currentStep: nextStep };
    }

    case GIFT_BUILDER_ACTIONS.SELECT_BOX: {
      return { ...state, selectedBoxId: action.payload };
    }

    case GIFT_BUILDER_ACTIONS.SELECT_SIZE: {
      return { ...state, selectedSizeId: action.payload };
    }

    case GIFT_BUILDER_ACTIONS.ADD_PRODUCT: {
      const product = action.payload;
      const existing = state.selectedProducts.find((item) => item.id === product.id);

      if (existing) {
        return {
          ...state,
          selectedProducts: state.selectedProducts.map((item) =>
            item.id === product.id
              ? { ...item, quantity: Math.min(item.quantity + 1, product.stock || 99) }
              : item
          ),
        };
      }

      return {
        ...state,
        selectedProducts: [
          ...state.selectedProducts,
          {
            id: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            image: product.image,
            stock: product.stock,
            quantity: 1,
          },
        ],
      };
    }

    case GIFT_BUILDER_ACTIONS.UPDATE_PRODUCT_QTY: {
      const { productId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          selectedProducts: state.selectedProducts.filter((item) => item.id !== productId),
        };
      }
      return {
        ...state,
        selectedProducts: state.selectedProducts.map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.min(quantity, item.stock || 99) }
            : item
        ),
      };
    }

    case GIFT_BUILDER_ACTIONS.REMOVE_PRODUCT: {
      return {
        ...state,
        selectedProducts: state.selectedProducts.filter((item) => item.id !== action.payload),
      };
    }

    case GIFT_BUILDER_ACTIONS.UPDATE_PACKAGING: {
      return {
        ...state,
        packaging: { ...state.packaging, ...action.payload },
      };
    }

    case GIFT_BUILDER_ACTIONS.UPDATE_GREETING_CARD: {
      return {
        ...state,
        greetingCard: { ...state.greetingCard, ...action.payload },
      };
    }

    case GIFT_BUILDER_ACTIONS.APPLY_COUPON: {
      return {
        ...state,
        couponCode: (action.payload || '').trim().toUpperCase(),
      };
    }

    case GIFT_BUILDER_ACTIONS.CLEAR_COUPON: {
      return {
        ...state,
        couponCode: '',
      };
    }

    case GIFT_BUILDER_ACTIONS.LOAD_FOR_EDIT: {
      const customBox = action.payload;
      return {
        currentStep: 1,
        selectedBoxId: customBox.box?.id || DEFAULT_BUILDER_STATE.selectedBoxId,
        selectedSizeId: customBox.size?.id || DEFAULT_BUILDER_STATE.selectedSizeId,
        selectedProducts: customBox.items || [],
        packaging: customBox.packaging || INITIAL_PACKAGING,
        greetingCard: customBox.greetingCard || INITIAL_GREETING_CARD,
        couponCode: customBox.couponCode || '',
        editingCartItemId: customBox.id || null,
      };
    }

    case GIFT_BUILDER_ACTIONS.RESET_BUILDER: {
      return { ...DEFAULT_BUILDER_STATE };
    }

    default:
      return state;
  }
}
