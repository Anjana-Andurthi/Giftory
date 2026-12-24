import {
  BarChart3,
  Boxes,
  FolderTree,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
} from 'lucide-react';

export const ADMIN_TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'products', label: 'Product Management', icon: Package },
  { id: 'categories', label: 'Category Management', icon: FolderTree },
  { id: 'inventory', label: 'Inventory Management', icon: Boxes },
  { id: 'orders', label: 'Order Management', icon: ShoppingBag },
  { id: 'customers', label: 'Customer Management', icon: Users },
];
