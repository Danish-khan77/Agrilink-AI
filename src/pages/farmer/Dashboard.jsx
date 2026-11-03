import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@context/AuthContext';
import { productsApi } from '@services/api';
import toast from 'react-hot-toast';
import Button from '@components/ui/Button';
import Input from '@components/ui/Input';
import Card from '@components/ui/Card';

export default function FarmerDashboard() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalProducts: 0,
    activeOrders: 0,
    totalEarnings: 0,
    pendingPayments: 0,
  });
  const [recentProducts, setRecentProducts] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated || user.role !== 'farmer') {
      navigate('/');
      return;
    }
    fetchDashboardData();
  }, [isAuthenticated, user, navigate]);

  const fetchDashboardData = async () => {
    try {
      // In a real app, these would be separate API calls
      // For now, we'll simulate with mock data
      setStats({
        totalProducts: 12,
        activeOrders: 5,
        totalEarnings: 245000,
        pendingPayments: 18500,
      });

      setRecentProducts([
        { id: 1, name: 'Basmati Rice', price: 85, unit: 'kg', stock: 500, status: 'active', orders: 23 },
        { id: 2, name: 'Organic Wheat', price: 42, unit: 'kg', stock: 300, status: 'active', orders: 18 },
        { id: 3, name: 'Fresh Tomatoes', price: 35, unit: 'kg', stock: 150, status: 'low', orders: 31 },
        { id: 3, name: 'Red Onions', price: 28, unit: 'kg', stock: 0, status: 'out', orders: 12 },
      ]);

      setRecentOrders([
        { id: 'ORD001', product: 'Basmati Rice', qty: '50 kg', buyer: 'Green Mart', amount: 4250, status: 'delivered', date: '2026-10-28' },
        { id: 'ORD002', product: 'Organic Wheat', qty: '100 kg', buyer: 'City Bakery', amount: 4200, status: 'shipped', date: '2026-10-29' },
        { id: 'ORD003', product: 'Fresh Tomatoes', qty: '25 kg', buyer: 'Fresh Kitchen', amount: 875, status: 'processing', date: '2026-10-30' },
      ]);

    } catch (error) {
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'low': return 'bg-amber-100 text-amber-700';
      case 'out': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getOrderStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-700';
      case 'shipped': return 'bg-blue-100 text-blue-700';
      case 'processing': return 'bg-amber-100 text-amber-700';
      case 'pending': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (!isAuthenticated || user.role !== 'farmer') {
    return null;
  }

  return (
    <div className="min-h-screen bg-earth-50 pt-20 pb-8">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-bold text-earth-900">Farmer Dashboard</h1>
              <p className="mt-1 text-earth-600">Welcome back, {user.name}! Manage your farm business.</p>
            </div>
            <Link to="/farmer/products/new">
              <Button className="mt-4 md:mt-0">
                + Add New Product
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {[
            { label: 'Total Products', value: stats.totalProducts, icon: '📦', color: 'from-primary-400 to-primary-600' },
            { label: 'Active Orders', value: stats.activeOrders, icon: '📋', color: 'from-blue-400 to-blue-600' },
            { label: 'Total Earnings', value: `₹${stats.totalEarnings.toLocaleString()}`, icon: '💰', color: 'from-emerald-400 to-emerald-600' },
            { label: 'Pending Payments', value: `₹${stats.pendingPayments.toLocaleString()}`, icon: '⏳', color: 'from-amber-400 to-amber-600' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1 }}
              className="card"
            >
              <div className="flex items-center gap-4">
                <div className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} text-white text-2xl`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-earth-900">{stat.value}</p>
                  <p className="text-sm text-earth-600">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Recent Products & Orders */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Products Table */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-bold text-earth-900">My Products</h2>
              <Link to="/farmer/products">
                <Button variant="ghost" size="sm">View All</Button>
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-earth-500 border-b border-earth-200">
                    <th className="pb-3 font-medium">Product</th>
                    <th className="pb-3 font-medium">Price</th>
                    <th className="pb-3 font-medium">Stock</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium">Orders</th>
                  </tr>
                </thead>
                <tbody>
                  {recentProducts.map((product) => (
                    <tr key={product.id} className="border-b border-earth-100 last:border-0">
                      <td className="py-4">
                        <div className="font-medium text-earth-900">{product.name}</div>
                      </td>
                      <td className="py-4 text-earth-700">₹{product.price}/{product.unit}</td>
                      <td className="py-4 text-earth-700">{product.stock} {product.unit}</td>
                      <td className="py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(product.status)}`}>
                          {product.status}
                        </span>
                      </td>
                      <td className="py-4 text-earth-700">{product.orders}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Recent Orders */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-bold text-earth-900">Recent Orders</h2>
              <Link to="/farmer/orders">
                <Button variant="ghost" size="sm">View All</Button>
              </Link>
            </div>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-4 border border-earth-200 rounded-xl hover:border-primary-300 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-display font-bold text-earth-900">{order.id}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getOrderStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-earth-600">{order.product} • {order.qty} • {order.buyer}</p>
                    </div>
                    <div className="flex items-center gap-4 text-right md:text-left">
                      <span className="font-display font-bold text-primary-600">₹{order.amount.toLocaleString()}</span>
                      <span className="text-sm text-earth-500">{order.date}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 grid gap-6 md:grid-cols-4"
        >
          <Link to="/farmer/products/new" className="card group p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary-100 text-primary-600 mx-auto mb-4 group-hover:scale-110 transition-transform">
              <span className="text-3xl">➕</span>
            </div>
            <h3 className="font-display text-lg font-bold text-earth-900">Add New Product</h3>
            <p className="mt-2 text-sm text-earth-600">List a new crop for sale</p>
          </Link>
          <Link to="/farmer/orders" className="card group p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-blue-100 text-blue-600 mx-auto mb-4 group-hover:scale-110 transition-transform">
              <span className="text-3xl">📋</span>
            </div>
            <h3 className="font-display text-lg font-bold text-earth-900">Manage Orders</h3>
            <p className="mt-2 text-sm text-earth-600">View and process orders</p>
          </Link>
          <Link to="/farmer/farm-location" className="card group p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 mx-auto mb-4 group-hover:scale-110 transition-transform">
              <span className="text-3xl">📍</span>
            </div>
            <h3 className="font-display text-lg font-bold text-earth-900">Farm Location</h3>
            <p className="mt-2 text-sm text-earth-600">Manage farm address & details</p>
          </Link>
          <Link to="/farmer/analytics" className="card group p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 mx-auto mb-4 group-hover:scale-110 transition-transform">
              <span className="text-3xl">📊</span>
            </div>
            <h3 className="font-display text-lg font-bold text-earth-900">Analytics</h3>
            <p className="mt-2 text-sm text-earth-600">Track your farm performance</p>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}