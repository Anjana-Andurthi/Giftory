import { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatCurrency } from '../../utils/formatCurrency';
import './AdminAnalyticsCharts.css';

const CHART_COLORS = ['#713F4A', '#B69A70', '#8A535F', '#4E6B57', '#33272A', '#A67B3E', '#C9B9AA', '#6B5B5E'];

/**
 * Recharts analytics dashboard visualizing revenue, order trends,
 * best-selling gifts, top categories, and inventory distribution.
 */
export default function AdminAnalyticsCharts({ orders }) {
  const monthlyData = useMemo(() => {
    const byMonth = new Map();
    orders.forEach((order) => {
      if (!order.createdAt) return;
      const date = new Date(order.createdAt);
      if (Number.isNaN(date.getTime())) return;
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const month = date.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
      const current = byMonth.get(key) || { month, revenue: 0, orders: 0 };
      current.revenue += order.pricing?.finalTotal || 0;
      current.orders += 1;
      byMonth.set(key, current);
    });
    return [...byMonth.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([, value]) => value);
  }, [orders]);

  const bestSellingData = useMemo(() => {
    const sold = new Map();
    orders.forEach((order) => (order.items || []).forEach((item) => {
      const current = sold.get(item.name) || { name: item.name, sales: 0, revenue: 0 };
      current.sales += item.quantity || 1;
      current.revenue += (item.price || 0) * (item.quantity || 1);
      sold.set(item.name, current);
    }));
    return [...sold.values()].sort((a, b) => b.sales - a.sales).slice(0, 6).map((item) => ({
      ...item,
      name: item.name.length > 20 ? `${item.name.slice(0, 20)}…` : item.name,
    }));
  }, [orders]);

  const orderStatusData = useMemo(() => {
    const counts = new Map();
    orders.forEach((order) => counts.set(order.status || 'Unknown', (counts.get(order.status || 'Unknown') || 0) + 1));
    return [...counts.entries()].map(([status, count]) => ({ status, count }));
  }, [orders]);



  return (
    <div className="analytics-charts-grid">
      {/* 1. Monthly Revenue */}
      <div className="chart-card">
        <div className="chart-card-head">
          <h3 className="chart-title">Recorded Revenue by Month</h3>
          <p className="chart-subtitle">Calculated from recorded order dates and totals</p>
        </div>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 480, height: 280 }}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="rosewoodFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#713F4A" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#713F4A" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#DFD4C8" />
              <XAxis dataKey="month" stroke="#6B5B5E" fontSize={12} />
              <YAxis stroke="#6B5B5E" fontSize={12} tickFormatter={(v) => `₹${Math.round(v / 1000)}k`} />
              <Tooltip
                formatter={(val) => [formatCurrency(val), 'Revenue']}
                contentStyle={{ backgroundColor: '#FAF6F0', borderColor: '#C9B9AA', borderRadius: 8 }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#713F4A"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#rosewoodFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 2. Order Volume Trends */}
      <div className="chart-card">
        <div className="chart-card-head">
          <h3 className="chart-title">Recorded Orders by Month</h3>
          <p className="chart-subtitle">Order count grouped by recorded order date</p>
        </div>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 480, height: 280 }}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#DFD4C8" />
              <XAxis dataKey="month" stroke="#6B5B5E" fontSize={12} />
              <YAxis stroke="#6B5B5E" fontSize={12} />
              <Tooltip
                contentStyle={{ backgroundColor: '#FAF6F0', borderColor: '#C9B9AA', borderRadius: 8 }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="orders"
                name="Orders Fulfilled"
                stroke="#B69A70"
                strokeWidth={3}
                dot={{ r: 4, fill: '#713F4A' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 3. Best-Selling Gifts */}
      <div className="chart-card">
        <div className="chart-card-head">
          <h3 className="chart-title">Best-Selling Gifts</h3>
          <p className="chart-subtitle">Based on quantities in recorded orders</p>
        </div>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 480, height: 280 }}>
            <BarChart data={bestSellingData} layout="vertical" margin={{ left: 10, right: 16 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#DFD4C8" />
              <XAxis type="number" stroke="#6B5B5E" fontSize={12} />
              <YAxis type="category" dataKey="name" width={135} stroke="#6B5B5E" fontSize={11} />
              <Tooltip
                contentStyle={{ backgroundColor: '#FAF6F0', borderColor: '#C9B9AA', borderRadius: 8 }}
              />
              <Bar dataKey="sales" name="Units Sold" fill="#713F4A" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 4. Recorded Order Status */}
      <div className="chart-card">
        <div className="chart-card-head">
          <h3 className="chart-title">Order Status</h3>
          <p className="chart-subtitle">Current distribution of recorded orders</p>
        </div>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 480, height: 280 }}>
            <PieChart>
              <Pie
                data={orderStatusData}
                dataKey="count"
                nameKey="status"
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={88}
                paddingAngle={3}
              >
                {orderStatusData.map((entry, idx) => (
                  <Cell key={entry.status} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(val, name) => [`${val} orders`, name]}
                contentStyle={{ backgroundColor: '#FAF6F0', borderColor: '#C9B9AA', borderRadius: 8 }}
              />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
