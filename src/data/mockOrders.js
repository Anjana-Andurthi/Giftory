import heroGiftboxImg from '../assets/hero-giftbox.jpg';
import occCakeChocolateImg from '../assets/occ-cake-chocolate.jpg';
import productJournalImg from '../assets/product-journal.jpg';

export const ORDER_STATUS_STEPS = [
  'Order Placed',
  'Order Confirmed',
  'Gift Being Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered',
];

export const INITIAL_CUSTOMER_PROFILE = {
  id: 'cust-01',
  name: 'Ananya Sharma',
  email: 'ananya.sharma@example.com',
  phone: '+91 98201 44510',
  memberSince: 'March 2026',
  tier: 'Atelier Member',
};

export const INITIAL_CUSTOMER_ACCOUNTS = [
  INITIAL_CUSTOMER_PROFILE,
  {
    id: 'cust-02',
    name: 'Kabir Mehta',
    email: 'kabir.mehta@example.com',
    phone: '+91 98112 78234',
    memberSince: 'April 2026',
    tier: 'Atelier Member',
  },
  {
    id: 'cust-03',
    name: 'Meera Nair',
    email: 'meera.nair@example.com',
    phone: '+91 98450 33190',
    memberSince: 'May 2026',
    tier: 'Atelier Member',
  },
];

export const INITIAL_SAVED_ADDRESSES = [
  {
    id: 'addr-home',
    customerEmail: 'ananya.sharma@example.com',
    label: 'Home · Bandra West',
    fullName: 'Ananya Sharma',
    phone: '+91 98201 44510',
    street: '14 Rosewood Terraces, Pali Hill Road',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400050',
  },
  {
    id: 'addr-studio',
    customerEmail: 'ananya.sharma@example.com',
    label: 'Office · Lower Parel',
    fullName: 'Ananya Sharma',
    phone: '+91 98201 44510',
    street: 'Suite 602, Peninsula Atrium, Senapati Bapat Marg',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400013',
  },
];

export const INITIAL_ORDERS = [
  {
    id: 'GFT-ORD-8421',
    customerId: 'cust-01',
    accountEmail: 'ananya.sharma@example.com',
    createdAt: '2026-11-28T11:30:00.000Z',
    estimatedDelivery: '2026-12-06',
    status: 'Out for Delivery',
    customer: {
      name: 'Ananya Sharma',
      email: 'ananya.sharma@example.com',
      phone: '+91 98201 44510',
    },
    shippingAddress: {
      street: '14 Rosewood Terraces, Pali Hill Road',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400050',
    },
    paymentMethod: 'UPI (Simulated)',
    giftDeliveryNote: 'Please ring softly—surprise birthday gift.',
    items: [
      {
        id: 'custom-box-seed-1',
        type: 'custom-box',
        name: 'Custom Ivory Linen Keepsake Box (Signature)',
        image: heroGiftboxImg,
        price: 3620,
        quantity: 1,
        box: { name: 'Ivory Linen Keepsake Box' },
        size: { name: 'Signature' },
        items: [
          { id: 'bday-102', name: 'Belgian Chocolate Ganache Celebration Cake & Truffles', quantity: 1, price: 1650 },
          { id: 'grad-402', name: 'Rosewood Leather Journal & Wax Seal Planner Set', quantity: 1, price: 1950 },
        ],
        packaging: {
          wrappingPaperName: 'Ivory Botanical Cotton Wrap',
          ribbonColorName: 'Rosewood Silk',
          premiumOptionName: 'Antique Gold Wax Seal',
        },
        greetingCard: {
          recipientName: 'Rohan Verma',
          senderName: 'Ananya',
          message: 'Wishing you a joyful milestone year filled with calm mornings.',
        },
      },
    ],
    pricing: {
      itemsSubtotal: 3620,
      discountAmount: 362,
      shippingFee: 0,
      finalTotal: 3258,
      couponCode: 'GIFT10',
    },
  },
  {
    id: 'GFT-ORD-7914',
    customerId: 'cust-02',
    accountEmail: 'kabir.mehta@example.com',
    createdAt: '2026-11-16T09:15:00.000Z',
    estimatedDelivery: '2026-11-21',
    status: 'Delivered',
    customer: {
      name: 'Kabir Mehta',
      email: 'kabir.mehta@example.com',
      phone: '+91 98112 78234',
    },
    shippingAddress: {
      street: '28 Gulmohar Enclave, Vasant Vihar',
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110057',
    },
    paymentMethod: 'Credit / Debit Card (Simulated)',
    giftDeliveryNote: '',
    items: [
      {
        id: 'grad-402',
        type: 'product',
        name: 'Rosewood Leather Journal & Wax Seal Planner Set',
        image: productJournalImg,
        price: 1950,
        quantity: 1,
      },
      {
        id: 'bday-102',
        type: 'product',
        name: 'Belgian Chocolate Ganache Celebration Cake & Truffles',
        image: occCakeChocolateImg,
        price: 1650,
        quantity: 1,
      },
    ],
    pricing: {
      itemsSubtotal: 3600,
      discountAmount: 0,
      shippingFee: 0,
      finalTotal: 3600,
      couponCode: '',
    },
  },
  {
    id: 'GFT-ORD-8510',
    customerId: 'cust-03',
    accountEmail: 'meera.nair@example.com',
    createdAt: '2026-12-02T16:40:00.000Z',
    estimatedDelivery: '2026-12-08',
    status: 'Gift Being Packed',
    customer: {
      name: 'Meera Nair',
      email: 'meera.nair@example.com',
      phone: '+91 98450 33190',
    },
    shippingAddress: {
      street: '42 Indiranagar 100 Feet Road',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038',
    },
    paymentMethod: 'UPI (Simulated)',
    giftDeliveryNote: 'Include wax seal on outer envelope.',
    items: [
      {
        id: 'anniv-201',
        type: 'product',
        name: 'Linen & Candlelight Couple Gift Hamper',
        image: heroGiftboxImg,
        price: 3490,
        quantity: 1,
      },
    ],
    pricing: {
      itemsSubtotal: 3490,
      discountAmount: 0,
      shippingFee: 0,
      finalTotal: 3490,
      couponCode: '',
    },
  },
];
