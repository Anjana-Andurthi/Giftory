import {
  normalizeCustomerEmail,
  resolveCustomerAccount,
} from '../utils/customerAccount';

export const SHOP_ACTIONS = {
  ADD_TO_CART: 'ADD_TO_CART',
  ADD_CUSTOM_BOX_TO_CART: 'ADD_CUSTOM_BOX_TO_CART',
  UPDATE_CUSTOM_BOX_IN_CART: 'UPDATE_CUSTOM_BOX_IN_CART',
  UPDATE_CART_QTY: 'UPDATE_CART_QTY',
  REMOVE_FROM_CART: 'REMOVE_FROM_CART',
  SET_CART_COUPON: 'SET_CART_COUPON',
  CLEAR_CART: 'CLEAR_CART',
  PLACE_ORDER: 'PLACE_ORDER',
  UPDATE_ORDER_STATUS: 'UPDATE_ORDER_STATUS',
  UPDATE_CUSTOMER_PROFILE: 'UPDATE_CUSTOMER_PROFILE',
  ADD_SAVED_ADDRESS: 'ADD_SAVED_ADDRESS',
  DELETE_SAVED_ADDRESS: 'DELETE_SAVED_ADDRESS',
  SYNC_ORDERS_FROM_STORAGE: 'SYNC_ORDERS_FROM_STORAGE',
  TOGGLE_WISHLIST: 'TOGGLE_WISHLIST',
  REMOVE_FROM_WISHLIST: 'REMOVE_FROM_WISHLIST',
  SAVE_CUSTOM_BOX: 'SAVE_CUSTOM_BOX',
  REMOVE_SAVED_BOX: 'REMOVE_SAVED_BOX',
  CREATE_COLLECTION: 'CREATE_COLLECTION',
  DELETE_COLLECTION: 'DELETE_COLLECTION',
  ASSIGN_TO_COLLECTION: 'ASSIGN_TO_COLLECTION',
  REMOVE_FROM_COLLECTION: 'REMOVE_FROM_COLLECTION',
  RECORD_RECENTLY_VIEWED: 'RECORD_RECENTLY_VIEWED',
  CLEAR_RECENTLY_VIEWED: 'CLEAR_RECENTLY_VIEWED',
  UPDATE_PRODUCT_OCCASIONS: 'UPDATE_PRODUCT_OCCASIONS',
  ADD_PRODUCT: 'ADD_PRODUCT',
  UPDATE_PRODUCT: 'UPDATE_PRODUCT',
  DELETE_PRODUCT: 'DELETE_PRODUCT',
  UPDATE_PRODUCT_STOCK: 'UPDATE_PRODUCT_STOCK',
  ADD_CATEGORY: 'ADD_CATEGORY',
  RENAME_CATEGORY: 'RENAME_CATEGORY',
  DELETE_CATEGORY: 'DELETE_CATEGORY',
  LOGIN_CUSTOMER: 'LOGIN_CUSTOMER',
  LOGOUT_CUSTOMER: 'LOGOUT_CUSTOMER',
  SET_ADMIN_ACCESS: 'SET_ADMIN_ACCESS',
  ADD_TOAST: 'ADD_TOAST',
  REMOVE_TOAST: 'REMOVE_TOAST',
};

/**
 * Pure reducer handling shared storefront state:
 * cart, wishlist, named gift collections, saved custom boxes, recently viewed, and toasts.
 */
export function shopReducer(state, action) {
  switch (action.type) {
    case SHOP_ACTIONS.ADD_TO_CART: {
      const { product, quantity = 1 } = action.payload;
      const existingIndex = state.cart.findIndex(
        (item) => item.id === product.id && item.type === 'product'
      );

      if (existingIndex >= 0) {
        const updatedCart = state.cart.map((item, idx) =>
          idx === existingIndex
            ? {
                ...item,
                quantity: Math.min(item.quantity + quantity, product.stock || 99),
              }
            : item
        );
        return { ...state, cart: updatedCart };
      }

      const newItem = {
        id: product.id,
        type: 'product',
        name: product.name,
        category: product.category,
        price: product.price,
        originalPrice: product.originalPrice || null,
        discountPercent: product.discountPercent || 0,
        shortDescription: product.shortDescription || '',
        image: product.image,
        stock: product.stock,
        quantity: Math.min(Math.max(1, quantity), product.stock || 99),
      };

      return { ...state, cart: [...state.cart, newItem] };
    }

    case SHOP_ACTIONS.ADD_CUSTOM_BOX_TO_CART: {
      return { ...state, cart: [...state.cart, action.payload] };
    }

    case SHOP_ACTIONS.UPDATE_CUSTOM_BOX_IN_CART: {
      const updatedBox = action.payload;
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === updatedBox.id ? updatedBox : item
        ),
      };
    }

    case SHOP_ACTIONS.UPDATE_CART_QTY: {
      const { id, quantity } = action.payload;
      const numericQty = Math.floor(Number(quantity));
      if (!Number.isFinite(numericQty) || numericQty <= 0) {
        return {
          ...state,
          cart: state.cart.filter((item) => item.id !== id),
        };
      }
      return {
        ...state,
        cart: state.cart.map((item) => {
          if (item.id !== id) return item;
          const maxStock = item.stock || 20;
          return {
            ...item,
            quantity: Math.min(Math.max(1, numericQty), maxStock),
          };
        }),
      };
    }

    case SHOP_ACTIONS.REMOVE_FROM_CART: {
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };
    }

    case SHOP_ACTIONS.SET_CART_COUPON: {
      return {
        ...state,
        cartCouponCode: (action.payload || '').trim().toUpperCase(),
      };
    }

    case SHOP_ACTIONS.CLEAR_CART: {
      return {
        ...state,
        cart: [],
        cartCouponCode: '',
      };
    }

    case SHOP_ACTIONS.PLACE_ORDER: {
      const rawOrder = action.payload;
      const newOrder = {
        ...rawOrder,
        customerId: rawOrder.customerId || state.customerProfile?.id || '',
        accountEmail: normalizeCustomerEmail(
          rawOrder.accountEmail ||
            state.customerProfile?.email ||
            rawOrder.customer?.email
        ),
      };

      // Decrement product inventory for purchased items & custom-box contents
      const quantityDeductions = {};
      (newOrder.items || []).forEach((cartEntry) => {
        if (cartEntry.type === 'custom-box') {
          (cartEntry.items || []).forEach((boxItem) => {
            quantityDeductions[boxItem.id] =
              (quantityDeductions[boxItem.id] || 0) +
              boxItem.quantity * (cartEntry.quantity || 1);
          });
        } else {
          quantityDeductions[cartEntry.id] =
            (quantityDeductions[cartEntry.id] || 0) + (cartEntry.quantity || 1);
        }
      });

      const updatedProducts = state.products.map((prod) => {
        const used = quantityDeductions[prod.id] || 0;
        if (!used) return prod;
        return { ...prod, stock: Math.max(0, prod.stock - used) };
      });

      return {
        ...state,
        products: updatedProducts,
        orders: [newOrder, ...state.orders],
        cart: [],
        cartCouponCode: '',
      };
    }

    case SHOP_ACTIONS.UPDATE_ORDER_STATUS: {
      const { orderId, status } = action.payload;
      return {
        ...state,
        orders: state.orders.map((ord) =>
          ord.id === orderId ? { ...ord, status } : ord
        ),
      };
    }

    case SHOP_ACTIONS.UPDATE_CUSTOMER_PROFILE: {
      const previousEmail = normalizeCustomerEmail(state.customerProfile?.email);
      const updatedProfile = { ...state.customerProfile, ...action.payload };
      const nextEmail = normalizeCustomerEmail(updatedProfile.email);
      const accounts = state.customerAccounts || [];
      let matched = false;
      const updatedAccounts = accounts.map((acc) => {
        const accEmail = normalizeCustomerEmail(acc.email);
        if (
          (updatedProfile.id && acc.id === updatedProfile.id) ||
          (previousEmail && accEmail === previousEmail) ||
          (nextEmail && accEmail === nextEmail)
        ) {
          matched = true;
          return { ...acc, ...updatedProfile };
        }
        return acc;
      });

      return {
        ...state,
        customerProfile: updatedProfile,
        customerAccounts: matched ? updatedAccounts : [updatedProfile, ...updatedAccounts],
      };
    }

    case SHOP_ACTIONS.ADD_SAVED_ADDRESS: {
      return {
        ...state,
        savedAddresses: [...state.savedAddresses, action.payload],
      };
    }

    case SHOP_ACTIONS.DELETE_SAVED_ADDRESS: {
      return {
        ...state,
        savedAddresses: state.savedAddresses.filter(
          (addr) => addr.id !== action.payload
        ),
      };
    }

    case SHOP_ACTIONS.SYNC_ORDERS_FROM_STORAGE: {
      return {
        ...state,
        orders: action.payload,
      };
    }

    case SHOP_ACTIONS.TOGGLE_WISHLIST: {
      const productId = action.payload;
      const exists = state.wishlistIds.includes(productId);
      const wishlistIds = exists
        ? state.wishlistIds.filter((id) => id !== productId)
        : [...state.wishlistIds, productId];
      const activeEmail = normalizeCustomerEmail(state.customerProfile?.email);
      const wishlistsByCustomer = activeEmail
        ? { ...(state.wishlistsByCustomer || {}), [activeEmail]: wishlistIds }
        : state.wishlistsByCustomer;
      return { ...state, wishlistIds, wishlistsByCustomer };
    }

    case SHOP_ACTIONS.REMOVE_FROM_WISHLIST: {
      const wishlistIds = state.wishlistIds.filter((id) => id !== action.payload);
      const activeEmail = normalizeCustomerEmail(state.customerProfile?.email);
      const wishlistsByCustomer = activeEmail
        ? { ...(state.wishlistsByCustomer || {}), [activeEmail]: wishlistIds }
        : state.wishlistsByCustomer;
      return { ...state, wishlistIds, wishlistsByCustomer };
    }

    case SHOP_ACTIONS.SAVE_CUSTOM_BOX: {
      return {
        ...state,
        savedCustomBoxes: [action.payload, ...state.savedCustomBoxes],
      };
    }

    case SHOP_ACTIONS.REMOVE_SAVED_BOX: {
      return {
        ...state,
        savedCustomBoxes: state.savedCustomBoxes.filter(
          (box) => box.id !== action.payload
        ),
      };
    }

    case SHOP_ACTIONS.CREATE_COLLECTION: {
      const giftCollections = [action.payload, ...state.giftCollections];
      const activeEmail = normalizeCustomerEmail(state.customerProfile?.email);
      const collectionsByCustomer = activeEmail
        ? { ...(state.collectionsByCustomer || {}), [activeEmail]: giftCollections }
        : state.collectionsByCustomer;
      return {
        ...state,
        giftCollections,
        collectionsByCustomer,
      };
    }

    case SHOP_ACTIONS.DELETE_COLLECTION: {
      const giftCollections = state.giftCollections.filter(
        (col) => col.id !== action.payload
      );
      const activeEmail = normalizeCustomerEmail(state.customerProfile?.email);
      const collectionsByCustomer = activeEmail
        ? { ...(state.collectionsByCustomer || {}), [activeEmail]: giftCollections }
        : state.collectionsByCustomer;
      return {
        ...state,
        giftCollections,
        collectionsByCustomer,
      };
    }

    case SHOP_ACTIONS.ASSIGN_TO_COLLECTION: {
      const { collectionId, productId } = action.payload;
      const giftCollections = state.giftCollections.map((col) => {
        if (col.id !== collectionId) return col;
        if (col.productIds.includes(productId)) return col;
        return { ...col, productIds: [...col.productIds, productId] };
      });
      const activeEmail = normalizeCustomerEmail(state.customerProfile?.email);
      const collectionsByCustomer = activeEmail
        ? { ...(state.collectionsByCustomer || {}), [activeEmail]: giftCollections }
        : state.collectionsByCustomer;
      return {
        ...state,
        giftCollections,
        collectionsByCustomer,
      };
    }

    case SHOP_ACTIONS.REMOVE_FROM_COLLECTION: {
      const { collectionId, productId } = action.payload;
      const giftCollections = state.giftCollections.map((col) =>
        col.id === collectionId
          ? {
              ...col,
              productIds: col.productIds.filter((id) => id !== productId),
            }
          : col
      );
      const activeEmail = normalizeCustomerEmail(state.customerProfile?.email);
      const collectionsByCustomer = activeEmail
        ? { ...(state.collectionsByCustomer || {}), [activeEmail]: giftCollections }
        : state.collectionsByCustomer;
      return {
        ...state,
        giftCollections,
        collectionsByCustomer,
      };
    }

    case SHOP_ACTIONS.RECORD_RECENTLY_VIEWED: {
      const productId = action.payload;
      const filtered = state.recentlyViewedIds.filter((id) => id !== productId);
      return {
        ...state,
        recentlyViewedIds: [productId, ...filtered].slice(0, 6),
      };
    }

    case SHOP_ACTIONS.CLEAR_RECENTLY_VIEWED: {
      return { ...state, recentlyViewedIds: [] };
    }

    case SHOP_ACTIONS.UPDATE_PRODUCT_OCCASIONS: {
      const { productId, occasions } = action.payload;
      return {
        ...state,
        products: state.products.map((item) =>
          item.id === productId ? { ...item, occasions } : item
        ),
      };
    }

    case SHOP_ACTIONS.ADD_PRODUCT: {
      return {
        ...state,
        products: [action.payload, ...state.products],
      };
    }

    case SHOP_ACTIONS.UPDATE_PRODUCT: {
      const updated = action.payload;
      return {
        ...state,
        products: state.products.map((item) =>
          item.id === updated.id ? { ...item, ...updated } : item
        ),
      };
    }

    case SHOP_ACTIONS.DELETE_PRODUCT: {
      return {
        ...state,
        products: state.products.filter((item) => item.id !== action.payload),
      };
    }

    case SHOP_ACTIONS.UPDATE_PRODUCT_STOCK: {
      const { productId, stock } = action.payload;
      return {
        ...state,
        products: state.products.map((item) =>
          item.id === productId ? { ...item, stock: Math.max(0, stock) } : item
        ),
      };
    }

    case SHOP_ACTIONS.ADD_CATEGORY: {
      const name = action.payload.trim();
      if (!name || state.categories.includes(name)) return state;
      return {
        ...state,
        categories: [...state.categories, name],
      };
    }

    case SHOP_ACTIONS.RENAME_CATEGORY: {
      const { oldName, newName } = action.payload;
      const trimmed = newName.trim();
      if (!trimmed || trimmed === oldName) return state;
      return {
        ...state,
        categories: state.categories.map((cat) =>
          cat === oldName ? trimmed : cat
        ),
        products: state.products.map((prod) =>
          prod.category === oldName ? { ...prod, category: trimmed } : prod
        ),
      };
    }

    case SHOP_ACTIONS.DELETE_CATEGORY: {
      return {
        ...state,
        categories: state.categories.filter((cat) => cat !== action.payload),
      };
    }

    case SHOP_ACTIONS.LOGIN_CUSTOMER: {
      const { name, email, phone, mode = 'signin' } = action.payload || {};
      const prevEmail = normalizeCustomerEmail(state.customerProfile?.email);
      const { account, accounts } = resolveCustomerAccount({
        accounts: state.customerAccounts || [],
        name,
        email,
        phone,
        mode,
      });

      const nextEmail = normalizeCustomerEmail(account.email);
      const wishlistsMap = {
        ...(state.wishlistsByCustomer || {}),
        ...(prevEmail ? { [prevEmail]: state.wishlistIds } : {}),
      };
      const collectionsMap = {
        ...(state.collectionsByCustomer || {}),
        ...(prevEmail ? { [prevEmail]: state.giftCollections } : {}),
      };

      const nextWishlistIds = wishlistsMap[nextEmail] ?? [];
      const nextCollections = collectionsMap[nextEmail] ?? [
        { id: 'col-birthday-ideas', name: 'Birthday Ideas', occasion: 'Birthday', productIds: [] },
        { id: 'col-anniversary-dreams', name: 'Anniversary Dreams', occasion: 'Anniversary', productIds: [] },
        { id: 'col-gifts-for-mom', name: 'Gifts for Mom', occasion: "Mother's Day", productIds: [] },
        { id: 'col-my-favorites', name: 'My Favorites', occasion: "Valentine's Day", productIds: [] },
      ];

      return {
        ...state,
        isCustomerAuthenticated: true,
        isAdminAuthenticated: false,
        customerProfile: account,
        customerAccounts: accounts,
        wishlistIds: nextWishlistIds,
        giftCollections: nextCollections,
        wishlistsByCustomer: { ...wishlistsMap, [nextEmail]: nextWishlistIds },
        collectionsByCustomer: { ...collectionsMap, [nextEmail]: nextCollections },
      };
    }

    case SHOP_ACTIONS.LOGOUT_CUSTOMER: {
      return {
        ...state,
        isCustomerAuthenticated: false,
      };
    }

    case SHOP_ACTIONS.SET_ADMIN_ACCESS: {
      return {
        ...state,
        isAdminAuthenticated: Boolean(action.payload),
        isCustomerAuthenticated: action.payload ? false : state.isCustomerAuthenticated,
      };
    }

    case SHOP_ACTIONS.ADD_TOAST: {
      return {
        ...state,
        toasts: [...state.toasts, action.payload].slice(-3),
      };
    }

    case SHOP_ACTIONS.REMOVE_TOAST: {
      return {
        ...state,
        toasts: state.toasts.filter((toast) => toast.id !== action.payload),
      };
    }

    default:
      return state;
  }
}
