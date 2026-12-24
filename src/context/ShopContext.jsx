import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import { CATALOG_VERSION, PRODUCT_CATEGORIES, PRODUCTS } from '../data/mockCatalog';
import {
  INITIAL_CUSTOMER_ACCOUNTS,
  INITIAL_CUSTOMER_PROFILE,
  INITIAL_ORDERS,
  INITIAL_SAVED_ADDRESSES,
} from '../data/mockOrders';
import { SHOP_ACTIONS, shopReducer } from '../reducers/shopReducer';
import {
  normalizeCustomerEmail,
  resolveCustomerAccount,
} from '../utils/customerAccount';
import { calculateCartTotals, evaluateCoupon } from '../utils/priceCalculator';
import { getStorageItem, setStorageItem } from '../utils/storage';
import { ShopContext } from './shopContextValue';

const DEFAULT_WISHLIST_IDS = ['anniv-201', 'bday-105', 'kids-201', 'val-601'];

const DEFAULT_COLLECTIONS = [
  {
    id: 'col-birthday-ideas',
    name: 'Birthday Ideas',
    occasion: 'Birthday',
    productIds: ['bday-101', 'bday-102', 'bday-105'],
  },
  {
    id: 'col-anniversary-dreams',
    name: 'Anniversary Dreams',
    occasion: 'Anniversary',
    productIds: ['anniv-201', 'anniv-202', 'anniv-203'],
  },
  {
    id: 'col-gifts-for-mom',
    name: 'Gifts for Mom',
    occasion: "Mother's Day",
    productIds: ['mom-501', 'mom-502', 'mom-505'],
  },
  {
    id: 'col-my-favorites',
    name: 'My Favorites',
    occasion: "Valentine's Day",
    productIds: ['anniv-201', 'bday-105', 'kids-201', 'val-601'],
  },
];

const DEFAULT_WISHLIST_BY_CUSTOMER = {
  'ananya.sharma@example.com': DEFAULT_WISHLIST_IDS,
  'kabir.mehta@example.com': ['dad-701', 'dad-703'],
  'meera.nair@example.com': ['mom-502', 'wed-304'],
};

function createInitialState() {
  const savedVersion = getStorageItem('catalog_version', null);
  const savedProducts = getStorageItem('products', null);

  const savedCustomerProfile = getStorageItem(
    'customer_profile',
    INITIAL_CUSTOMER_PROFILE
  );
  const activeEmail = normalizeCustomerEmail(
    savedCustomerProfile?.email || INITIAL_CUSTOMER_PROFILE.email
  );

  let initialProducts = PRODUCTS;
  let initialCategories = getStorageItem('categories', PRODUCT_CATEGORIES);
  let initialWishlist = getStorageItem(
    'wishlist_ids',
    DEFAULT_WISHLIST_BY_CUSTOMER[activeEmail] || DEFAULT_WISHLIST_IDS
  );
  let initialCollections = getStorageItem('collections', DEFAULT_COLLECTIONS);
  let initialWishlistsByCustomer = getStorageItem(
    'wishlist_by_customer',
    DEFAULT_WISHLIST_BY_CUSTOMER
  );
  let initialCollectionsByCustomer = getStorageItem(
    'collections_by_customer',
    { [activeEmail]: DEFAULT_COLLECTIONS }
  );

  if (savedProducts && savedVersion === CATALOG_VERSION) {
    initialProducts = savedProducts;
  } else if (Array.isArray(savedProducts)) {
    const customProducts = savedProducts.filter(
      (item) => !PRODUCTS.some((base) => base.id === item.id)
    );
    initialProducts = [...PRODUCTS, ...customProducts];
    initialCategories = Array.from(new Set([...PRODUCT_CATEGORIES, ...(initialCategories || [])]));
    initialWishlist = DEFAULT_WISHLIST_BY_CUSTOMER[activeEmail] || DEFAULT_WISHLIST_IDS;
    initialCollections = DEFAULT_COLLECTIONS;
    initialWishlistsByCustomer = DEFAULT_WISHLIST_BY_CUSTOMER;
    initialCollectionsByCustomer = { [activeEmail]: DEFAULT_COLLECTIONS };
    setStorageItem('catalog_version', CATALOG_VERSION);
  } else {
    initialCategories = PRODUCT_CATEGORIES;
    setStorageItem('catalog_version', CATALOG_VERSION);
  }

  return {
    products: initialProducts,
    categories: initialCategories,
    isCustomerAuthenticated: getStorageItem('customer_auth', false) && !getStorageItem('admin_auth', false),
    isAdminAuthenticated: getStorageItem('admin_auth', false),
    cart: getStorageItem('cart', []),
    cartCouponCode: getStorageItem('cart_coupon', ''),
    orders: getStorageItem('orders', INITIAL_ORDERS),
    customerAccounts: getStorageItem('customer_accounts', INITIAL_CUSTOMER_ACCOUNTS),
    customerProfile: savedCustomerProfile,
    savedAddresses: getStorageItem('saved_addresses', INITIAL_SAVED_ADDRESSES),
    wishlistIds: initialWishlist,
    wishlistsByCustomer: initialWishlistsByCustomer,
    savedCustomBoxes: getStorageItem('saved_boxes', []),
    giftCollections: initialCollections,
    collectionsByCustomer: initialCollectionsByCustomer,
    recentlyViewedIds: getStorageItem('recently_viewed', []),
    toasts: [],
  };
}

/**
 * Global storefront state provider backed by useReducer + LocalStorage.
 */
export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(shopReducer, undefined, createInitialState);

  useEffect(() => {
    setStorageItem('products', state.products);
  }, [state.products]);

  useEffect(() => {
    setStorageItem('categories', state.categories);
  }, [state.categories]);

  useEffect(() => {
    setStorageItem('customer_auth', state.isCustomerAuthenticated);
  }, [state.isCustomerAuthenticated]);

  useEffect(() => {
    setStorageItem('admin_auth', state.isAdminAuthenticated);
  }, [state.isAdminAuthenticated]);

  useEffect(() => {
    setStorageItem('cart', state.cart);
  }, [state.cart]);

  useEffect(() => {
    setStorageItem('cart_coupon', state.cartCouponCode);
  }, [state.cartCouponCode]);

  useEffect(() => {
    setStorageItem('orders', state.orders);
  }, [state.orders]);

  useEffect(() => {
    setStorageItem('customer_accounts', state.customerAccounts);
  }, [state.customerAccounts]);

  useEffect(() => {
    setStorageItem('customer_profile', state.customerProfile);
  }, [state.customerProfile]);

  useEffect(() => {
    setStorageItem('saved_addresses', state.savedAddresses);
  }, [state.savedAddresses]);

  // Keep orders synced if updated from another browser tab (e.g., Admin tab -> Customer tab)
  useEffect(() => {
    const handleStorageSync = (event) => {
      if (event.key === 'giftory_orders' && event.newValue) {
        try {
          const parsedOrders = JSON.parse(event.newValue);
          if (Array.isArray(parsedOrders)) {
            dispatch({
              type: SHOP_ACTIONS.SYNC_ORDERS_FROM_STORAGE,
              payload: parsedOrders,
            });
          }
        } catch {
          // Ignore malformed storage payload
        }
      }
    };

    window.addEventListener('storage', handleStorageSync);
    return () => window.removeEventListener('storage', handleStorageSync);
  }, []);

  useEffect(() => {
    setStorageItem('wishlist_ids', state.wishlistIds);
  }, [state.wishlistIds]);

  useEffect(() => {
    setStorageItem('wishlist_by_customer', state.wishlistsByCustomer);
  }, [state.wishlistsByCustomer]);

  useEffect(() => {
    setStorageItem('saved_boxes', state.savedCustomBoxes);
  }, [state.savedCustomBoxes]);

  useEffect(() => {
    setStorageItem('collections', state.giftCollections);
  }, [state.giftCollections]);

  useEffect(() => {
    setStorageItem('collections_by_customer', state.collectionsByCustomer);
  }, [state.collectionsByCustomer]);

  useEffect(() => {
    setStorageItem('recently_viewed', state.recentlyViewedIds);
  }, [state.recentlyViewedIds]);

  const showToast = useCallback((message, variant = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    dispatch({
      type: SHOP_ACTIONS.ADD_TOAST,
      payload: { id, message, variant },
    });

    window.setTimeout(() => {
      dispatch({ type: SHOP_ACTIONS.REMOVE_TOAST, payload: id });
    }, 3200);
  }, []);

  const dismissToast = useCallback((id) => {
    dispatch({ type: SHOP_ACTIONS.REMOVE_TOAST, payload: id });
  }, []);

  const addToCart = useCallback(
    (product, quantity = 1) => {
      if (!product || product.stock <= 0) {
        showToast('This item is currently out of stock.', 'warning');
        return;
      }
      dispatch({
        type: SHOP_ACTIONS.ADD_TO_CART,
        payload: { product, quantity },
      });
      showToast(`Added "${product.name}" to your bag.`, 'success');
    },
    [showToast]
  );

  const addCustomBoxToCart = useCallback(
    (customBoxPayload, editingCartItemId = null) => {
      if (editingCartItemId) {
        dispatch({
          type: SHOP_ACTIONS.UPDATE_CUSTOM_BOX_IN_CART,
          payload: { ...customBoxPayload, id: editingCartItemId },
        });
        showToast('Updated your customized gift box in the bag.', 'success');
        return editingCartItemId;
      }

      const customBoxId = `custom-box-${Date.now()}`;
      dispatch({
        type: SHOP_ACTIONS.ADD_CUSTOM_BOX_TO_CART,
        payload: {
          ...customBoxPayload,
          id: customBoxId,
          type: 'custom-box',
          quantity: 1,
        },
      });
      showToast('Added your bespoke gift box to the bag!', 'success');
      return customBoxId;
    },
    [showToast]
  );

  const updateCartQty = useCallback((id, quantity) => {
    dispatch({
      type: SHOP_ACTIONS.UPDATE_CART_QTY,
      payload: { id, quantity },
    });
  }, []);

  const removeFromCart = useCallback(
    (id) => {
      dispatch({ type: SHOP_ACTIONS.REMOVE_FROM_CART, payload: id });
      showToast('Removed item from your shopping bag.', 'info');
    },
    [showToast]
  );

  const applyCartCoupon = useCallback(
    (code) => {
      const normalized = (code || '').trim().toUpperCase();
      if (!normalized) {
        showToast('Enter a promo code or click one of the sample codes (e.g. GIFT10).', 'warning');
        return;
      }
      const itemsSubtotal = state.cart.reduce(
        (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1),
        0
      );
      const evaluation = evaluateCoupon(normalized, itemsSubtotal);
      dispatch({ type: SHOP_ACTIONS.SET_CART_COUPON, payload: normalized });
      showToast(evaluation.message, evaluation.isValid ? 'success' : 'warning');
    },
    [state.cart, showToast]
  );

  const clearCartCoupon = useCallback(() => {
    dispatch({ type: SHOP_ACTIONS.SET_CART_COUPON, payload: '' });
    showToast('Promo code removed.', 'info');
  }, [showToast]);

  const cartTotals = useMemo(
    () =>
      calculateCartTotals({
        cart: state.cart,
        couponCode: state.cartCouponCode,
        freeShippingThreshold: 999,
      }),
    [state.cart, state.cartCouponCode]
  );

  const placeOrder = useCallback(
    (checkoutDetails) => {
      const orderId = `GFT-ORD-${Math.floor(1000 + Math.random() * 9000)}`;
      const now = new Date();
      const estimatedDate = new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 10);

      const newOrder = {
        id: orderId,
        customerId: state.customerProfile?.id || '',
        accountEmail: normalizeCustomerEmail(
          state.customerProfile?.email || checkoutDetails.customer?.email
        ),
        createdAt: now.toISOString(),
        estimatedDelivery: estimatedDate,
        status: 'Order Placed',
        customer: checkoutDetails.customer,
        shippingAddress: checkoutDetails.shippingAddress,
        paymentMethod: checkoutDetails.paymentMethod,
        giftDeliveryNote: checkoutDetails.giftDeliveryNote || '',
        items: state.cart,
        pricing: {
          itemsSubtotal: cartTotals.itemsSubtotal,
          discountAmount: cartTotals.discountAmount,
          shippingFee: cartTotals.shippingFee,
          finalTotal: cartTotals.finalTotal,
          couponCode: cartTotals.appliedCoupon?.code || '',
        },
      };

      dispatch({ type: SHOP_ACTIONS.PLACE_ORDER, payload: newOrder });
      showToast(`Order ${orderId} confirmed!`, 'success');
      return newOrder;
    },
    [state.cart, cartTotals, state.customerProfile, showToast]
  );

  const updateOrderStatus = useCallback(
    (orderId, status) => {
      dispatch({
        type: SHOP_ACTIONS.UPDATE_ORDER_STATUS,
        payload: { orderId, status },
      });
      showToast(`Order ${orderId} updated to "${status}".`, 'success');
    },
    [showToast]
  );

  const updateCustomerProfile = useCallback(
    (profileUpdates) => {
      dispatch({
        type: SHOP_ACTIONS.UPDATE_CUSTOMER_PROFILE,
        payload: profileUpdates,
      });
      showToast('Updated your profile information.', 'success');
    },
    [showToast]
  );

  const addSavedAddress = useCallback(
    (newAddress) => {
      const addressObj = {
        ...newAddress,
        customerEmail: normalizeCustomerEmail(state.customerProfile?.email),
        id: `addr-${Date.now()}`,
      };
      dispatch({
        type: SHOP_ACTIONS.ADD_SAVED_ADDRESS,
        payload: addressObj,
      });
      showToast(`Saved address "${addressObj.label}".`, 'success');
    },
    [state.customerProfile?.email, showToast]
  );

  const deleteSavedAddress = useCallback(
    (addressId) => {
      dispatch({
        type: SHOP_ACTIONS.DELETE_SAVED_ADDRESS,
        payload: addressId,
      });
      showToast('Removed saved address.', 'info');
    },
    [showToast]
  );

  const toggleWishlist = useCallback(
    (product) => {
      const alreadySaved = state.wishlistIds.includes(product.id);
      dispatch({ type: SHOP_ACTIONS.TOGGLE_WISHLIST, payload: product.id });
      showToast(
        alreadySaved
          ? `Removed "${product.name}" from wishlist.`
          : `Saved "${product.name}" to your wishlist.`,
        'info'
      );
    },
    [state.wishlistIds, showToast]
  );

  const moveWishlistItemToCart = useCallback(
    (product) => {
      if (!product || product.stock <= 0) {
        showToast('This item is currently out of stock.', 'warning');
        return;
      }
      dispatch({
        type: SHOP_ACTIONS.ADD_TO_CART,
        payload: { product, quantity: 1 },
      });
      dispatch({
        type: SHOP_ACTIONS.REMOVE_FROM_WISHLIST,
        payload: product.id,
      });
      showToast(`Moved "${product.name}" from wishlist to your bag.`, 'success');
    },
    [showToast]
  );

  const saveCartItemForLater = useCallback(
    (cartItem) => {
      if (!cartItem) return;
      if (cartItem.type === 'custom-box') {
        dispatch({
          type: SHOP_ACTIONS.SAVE_CUSTOM_BOX,
          payload: {
            ...cartItem,
            id: `saved-box-${Date.now()}`,
            savedAt: new Date().toISOString(),
          },
        });
        dispatch({ type: SHOP_ACTIONS.REMOVE_FROM_CART, payload: cartItem.id });
        showToast(`Saved "${cartItem.name}" to your wishlist for later.`, 'success');
        return;
      }

      if (!state.wishlistIds.includes(cartItem.id)) {
        dispatch({ type: SHOP_ACTIONS.TOGGLE_WISHLIST, payload: cartItem.id });
      }
      dispatch({ type: SHOP_ACTIONS.REMOVE_FROM_CART, payload: cartItem.id });
      showToast(`Saved "${cartItem.name}" to your wishlist for later.`, 'success');
    },
    [state.wishlistIds, showToast]
  );

  const moveAllCartToWishlist = useCallback(() => {
    if (!state.cart.length) return;
    state.cart.forEach((item) => {
      if (item.type === 'custom-box') {
        dispatch({
          type: SHOP_ACTIONS.SAVE_CUSTOM_BOX,
          payload: {
            ...item,
            id: `saved-box-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            savedAt: new Date().toISOString(),
          },
        });
      } else if (!state.wishlistIds.includes(item.id)) {
        dispatch({ type: SHOP_ACTIONS.TOGGLE_WISHLIST, payload: item.id });
      }
    });
    dispatch({ type: SHOP_ACTIONS.CLEAR_CART });
    showToast('Moved your bag items to your GIFTORY Wishlist.', 'success');
  }, [state.cart, state.wishlistIds, showToast]);

  const saveCustomBoxToWishlist = useCallback(
    (customBoxPayload) => {
      const boxId = `saved-box-${Date.now()}`;
      dispatch({
        type: SHOP_ACTIONS.SAVE_CUSTOM_BOX,
        payload: {
          ...customBoxPayload,
          id: boxId,
          savedAt: new Date().toISOString(),
        },
      });
      showToast('Saved your customized gift box to Wishlist.', 'success');
      return boxId;
    },
    [showToast]
  );

  const removeSavedBox = useCallback(
    (boxId) => {
      dispatch({ type: SHOP_ACTIONS.REMOVE_SAVED_BOX, payload: boxId });
      showToast('Removed saved custom box.', 'info');
    },
    [showToast]
  );

  const moveSavedBoxToCart = useCallback(
    (savedBox) => {
      addCustomBoxToCart({
        name: savedBox.name,
        image: savedBox.image,
        price: savedBox.price,
        box: savedBox.box,
        size: savedBox.size,
        items: savedBox.items,
        packaging: savedBox.packaging,
        greetingCard: savedBox.greetingCard,
        couponCode: savedBox.couponCode,
        priceBreakdown: savedBox.priceBreakdown,
      });
    },
    [addCustomBoxToCart]
  );

  const createCollection = useCallback(
    ({ name, occasion }) => {
      const trimmed = name.trim();
      if (!trimmed) {
        showToast('Please enter a collection name.', 'warning');
        return null;
      }
      const newCol = {
        id: `col-${Date.now()}`,
        name: trimmed,
        occasion: occasion || 'Birthday',
        productIds: [],
      };
      dispatch({ type: SHOP_ACTIONS.CREATE_COLLECTION, payload: newCol });
      showToast(`Created "${trimmed}" gift collection.`, 'success');
      return newCol.id;
    },
    [showToast]
  );

  const deleteCollection = useCallback(
    (collectionId) => {
      dispatch({ type: SHOP_ACTIONS.DELETE_COLLECTION, payload: collectionId });
      showToast('Deleted gift collection.', 'info');
    },
    [showToast]
  );

  const assignProductToCollection = useCallback(
    (collectionId, productId) => {
      dispatch({
        type: SHOP_ACTIONS.ASSIGN_TO_COLLECTION,
        payload: { collectionId, productId },
      });
      showToast('Added gift to collection.', 'success');
    },
    [showToast]
  );

  const removeProductFromCollection = useCallback(
    (collectionId, productId) => {
      dispatch({
        type: SHOP_ACTIONS.REMOVE_FROM_COLLECTION,
        payload: { collectionId, productId },
      });
    },
    []
  );

  const recordRecentlyViewed = useCallback((productId) => {
    dispatch({ type: SHOP_ACTIONS.RECORD_RECENTLY_VIEWED, payload: productId });
  }, []);

  const clearRecentlyViewed = useCallback(() => {
    dispatch({ type: SHOP_ACTIONS.CLEAR_RECENTLY_VIEWED });
  }, []);

  const updateProductOccasions = useCallback(
    (productId, occasions) => {
      dispatch({
        type: SHOP_ACTIONS.UPDATE_PRODUCT_OCCASIONS,
        payload: { productId, occasions },
      });
      showToast('Updated product occasion collection assignment.', 'success');
    },
    [showToast]
  );

  const addProduct = useCallback(
    (newProduct) => {
      const created = {
        ...newProduct,
        id: `custom-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
        isNewArrival: true,
        rating: Number(newProduct.rating) || 4.8,
        reviewsCount: Number(newProduct.reviewsCount) || 12,
        gallery: [newProduct.image],
      };
      dispatch({ type: SHOP_ACTIONS.ADD_PRODUCT, payload: created });
      showToast(`Added "${created.name}" to catalog.`, 'success');
      return created;
    },
    [showToast]
  );

  const updateProduct = useCallback(
    (updatedProduct) => {
      dispatch({ type: SHOP_ACTIONS.UPDATE_PRODUCT, payload: updatedProduct });
      showToast(`Updated "${updatedProduct.name}".`, 'success');
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (productId, productName) => {
      dispatch({ type: SHOP_ACTIONS.DELETE_PRODUCT, payload: productId });
      showToast(`Deleted "${productName || productId}" from catalog.`, 'info');
    },
    [showToast]
  );

  const updateProductStock = useCallback((productId, stock) => {
    dispatch({
      type: SHOP_ACTIONS.UPDATE_PRODUCT_STOCK,
      payload: { productId, stock },
    });
  }, []);

  const addCategory = useCallback(
    (name) => {
      const trimmed = name.trim();
      if (!trimmed) return;
      if (state.categories.includes(trimmed)) {
        showToast(`Category "${trimmed}" already exists.`, 'warning');
        return;
      }
      dispatch({ type: SHOP_ACTIONS.ADD_CATEGORY, payload: trimmed });
      showToast(`Added category "${trimmed}".`, 'success');
    },
    [state.categories, showToast]
  );

  const renameCategory = useCallback(
    (oldName, newName) => {
      const trimmed = newName.trim();
      if (!trimmed) return;
      dispatch({
        type: SHOP_ACTIONS.RENAME_CATEGORY,
        payload: { oldName, newName: trimmed },
      });
      showToast(`Renamed "${oldName}" to "${trimmed}".`, 'success');
    },
    [showToast]
  );

  const deleteCategory = useCallback(
    (name) => {
      dispatch({ type: SHOP_ACTIONS.DELETE_CATEGORY, payload: name });
      showToast(`Deleted category "${name}".`, 'info');
    },
    [showToast]
  );

  const loginCustomer = useCallback(
    ({ name, email, phone, mode = 'signin' } = {}) => {
      const cleanedEmail =
        (email || '').trim() || state.customerProfile?.email || '';
      const cleanedName = (name || '').trim();
      const cleanedPhone = (phone || '').trim();

      const { account } = resolveCustomerAccount({
        accounts: state.customerAccounts || [],
        name: cleanedName,
        email: cleanedEmail,
        phone: cleanedPhone,
        mode,
      });

      dispatch({
        type: SHOP_ACTIONS.LOGIN_CUSTOMER,
        payload: {
          name: cleanedName,
          email: cleanedEmail,
          phone: cleanedPhone,
          mode,
        },
      });
      showToast(
        mode === 'signup'
          ? `Welcome to GIFTORY, ${account.name}!`
          : `Welcome back, ${account.name}!`,
        'success'
      );
    },
    [state.customerAccounts, state.customerProfile?.email, showToast]
  );

  const logoutCustomer = useCallback(() => {
    dispatch({ type: SHOP_ACTIONS.LOGOUT_CUSTOMER });
    showToast('Signed out of your customer account.', 'info');
  }, [showToast]);

  const setAdminAuthenticated = useCallback(
    (status) => {
      dispatch({ type: SHOP_ACTIONS.SET_ADMIN_ACCESS, payload: status });
      showToast(
        status ? 'Entered Admin Demo Mode.' : 'Exited Admin Demo Mode.',
        'info'
      );
    },
    [showToast]
  );

  const cartCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    [state.cart]
  );

  const wishlistCount = state.wishlistIds.length + state.savedCustomBoxes.length;

  const value = useMemo(
    () => ({
      products: state.products,
      categories: state.categories,
      isCustomerAuthenticated: state.isCustomerAuthenticated,
      isAdminAuthenticated: state.isAdminAuthenticated,
      cart: state.cart,
      cartCouponCode: state.cartCouponCode,
      cartTotals,
      orders: state.orders,
      customerAccounts: state.customerAccounts,
      customerProfile: state.customerProfile,
      savedAddresses: state.savedAddresses,
      wishlistIds: state.wishlistIds,
      savedCustomBoxes: state.savedCustomBoxes,
      giftCollections: state.giftCollections,
      recentlyViewedIds: state.recentlyViewedIds,
      toasts: state.toasts,
      cartCount,
      wishlistCount,
      addToCart,
      addCustomBoxToCart,
      updateCartQty,
      removeFromCart,
      applyCartCoupon,
      clearCartCoupon,
      placeOrder,
      updateOrderStatus,
      updateCustomerProfile,
      addSavedAddress,
      deleteSavedAddress,
      toggleWishlist,
      moveWishlistItemToCart,
      saveCartItemForLater,
      moveAllCartToWishlist,
      saveCustomBoxToWishlist,
      removeSavedBox,
      moveSavedBoxToCart,
      createCollection,
      deleteCollection,
      assignProductToCollection,
      removeProductFromCollection,
      recordRecentlyViewed,
      clearRecentlyViewed,
      updateProductOccasions,
      addProduct,
      updateProduct,
      deleteProduct,
      updateProductStock,
      addCategory,
      renameCategory,
      deleteCategory,
      loginCustomer,
      logoutCustomer,
      setAdminAuthenticated,
      showToast,
      dismissToast,
      dispatch,
    }),
    [
      state.products,
      state.categories,
      state.isCustomerAuthenticated,
      state.isAdminAuthenticated,
      state.cart,
      state.cartCouponCode,
      cartTotals,
      state.orders,
      state.customerAccounts,
      state.customerProfile,
      state.savedAddresses,
      state.wishlistIds,
      state.savedCustomBoxes,
      state.giftCollections,
      state.recentlyViewedIds,
      state.toasts,
      cartCount,
      wishlistCount,
      addToCart,
      addCustomBoxToCart,
      updateCartQty,
      removeFromCart,
      applyCartCoupon,
      clearCartCoupon,
      placeOrder,
      updateOrderStatus,
      updateCustomerProfile,
      addSavedAddress,
      deleteSavedAddress,
      toggleWishlist,
      moveWishlistItemToCart,
      saveCartItemForLater,
      moveAllCartToWishlist,
      saveCustomBoxToWishlist,
      removeSavedBox,
      moveSavedBoxToCart,
      createCollection,
      deleteCollection,
      assignProductToCollection,
      removeProductFromCollection,
      recordRecentlyViewed,
      clearRecentlyViewed,
      updateProductOccasions,
      addProduct,
      updateProduct,
      deleteProduct,
      updateProductStock,
      addCategory,
      renameCategory,
      deleteCategory,
      loginCustomer,
      logoutCustomer,
      setAdminAuthenticated,
      showToast,
      dismissToast,
    ]
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
