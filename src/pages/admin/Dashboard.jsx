import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';
import ScrollToTop from '../../components/ScrollToTop';
import { Link } from 'react-router-dom';
import { adminApi } from '../../services/api';
import { toast } from 'react-hot-toast';

const statCards = [
  {
    title: 'Total Sold',
    value: '$0',
    label: 'Total product value sold by farmers',
    icon: '🌾',
    color: 'from-green-50 to-green-100',
    textColor: 'text-green-700',
    borderColor: 'border-green-200',
  },
  {
    title: 'Total Purchased',
    value: '$0',
    label: 'Total amount paid by buyers (incl. delivery)',
    icon: '🛒',
    color: 'from-blue-50 to-blue-100',
    textColor: 'text-blue-700',
    borderColor: 'border-blue-200',
  },
  {
    title: 'Delivery Fees',
    value: '$0',
    label: 'Total delivery charges collected',
    icon: '🚚',
    color: 'from-purple-50 to-purple-100',
    textColor: 'text-purple-700',
    borderColor: 'border-purple-200',
  },
  {
    title: 'Total Orders',
    value: '0',
    label: 'All orders placed on platform',
    icon: '📦',
    color: 'from-indigo-50 to-indigo-100',
    textColor: 'text-indigo-700',
    borderColor: 'border-indigo-200',
  },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [statsRes, ordersRes] = await Promise.all([
          adminApi.getStats(),
          adminApi.getOrders({ page: 1, size: 10 }),
        ]);
        setStats(statsRes.data);
        setRecentOrders(ordersRes.data || []);
      } catch {
        toast.error('Failed to load admin dashboard data');
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-earth-50">
        <div className="flex h-12 w-12 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  const users = stats?.users || {};
  const orders = stats?.orders || {};
  const products = stats?.products || {};

  return (
    <>
      <Navbar />
      <ScrollToTop />
      <main className="min-h-screen bg-background-100">
        {/* Hero Header */}
        <section className="py-12 bg-white border-b border-border-200">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-display text-3xl font-bold tracking-tight text-text-900"
                >
                  Admin Dashboard
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="mt-2 text-text-500"
                >
                  Overview of all platform activity — purchases, sales, orders and users.
                </motion.p>
              </div>
              <Link
                to="/marketplace"
                className="btn-primary px-6 py-3 text-sm font-medium shadow-sm"
              >
                View Marketplace
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Overview */}
        <section className="py-10">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
            >
              {statCards.map((card, i) => {
                let value = '0';
                if (card.title === 'Total Sold') value = `$${orders.total_sold?.toFixed(2) || 0}`;
                if (card.title === 'Total Purchased') value = `$${orders.total_purchased?.toFixed(2) || 0}`;
                if (card.title === 'Delivery Fees') value = `$${orders.total_delivery_fees?.toFixed(2) || 0}`;
                if (card.title === 'Total Orders') value = orders.total?.toString() || '0';
                if (card.title === 'Total Users') value = users.total?.toString() || '0';

                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                    whileHover={{ y: -6 }}
                    className={`rounded-3xl p-8 ${card.bg} border ${card.borderColor} shadow-sm`}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl ${card.color} ${card.textColor} mb-5">
                      {card.icon}
                    </div>
                    <h3 className="font-display text-lg font-bold text-text-900">{card.title}</h3>
                    <p className="mt-1 text-3xl font-bold text-text-900 tracking-tight">{value}</p>
                    <p className="mt-2 text-sm text-text-500">{card.label}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Breakdown Sections */}
        <section className="py-12 bg-white">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Users Breakdown */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-3xl bg-background-50 border border-border-200 p-8"
              >
                <h3 className="font-display text-lg font-bold text-text-900 mb-6">Users by Role</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Buyers', value: users.buyers || 0, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Farmers', value: users.farmers || 0, color: 'text-green-600', bg: 'bg-green-50' },
                    { label: 'Logistics', value: users.logistics || 0, color: 'text-purple-600', bg: 'bg-purple-50' },
                    { label: 'Admins', value: users.admins || 0, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                  ].map((u) => (
                    <div key={u.label} className="flex items-center justify-between py-3">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-8 w-8 items-center justify-center rounded-full ${u.bg} ${u.color}`}>
                          {u.label.charAt(0)}
                        </div>
                        <span className="text-sm font-medium text-text-700">{u.label}</span>
                      </div>
                      <span className="text-lg font-bold text-text-900">{u.value}</span>
                    </div>
                  ))}
                  <div className="mt-4 pt-4 border-t border-border-200 flex items-center justify-between">
                    <span className="text-sm font-medium text-text-600">Total Users</span>
                    <span className="text-lg font-bold text-text-900">{users.total || 0}</span>
                  </div>
                </div>
              </motion.div>

              {/* Orders by Status */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="rounded-3xl bg-background-50 border border-border-200 p-8"
              >
                <h3 className="font-display text-lg font-bold text-text-900 mb-6">Orders by Status</h3>
                <div className="space-y-4">
                  {Object.entries(orders.by_status || {}).map(([status, count]) => (
                    <div key={status} className="flex items-center justify-between py-3">
                      <span className="text-sm font-medium text-text-700 capitalize">{status.replace('_', ' ')}</span>
                      <span className="text-lg font-bold text-text-900">{count}</span>
                    </div>
                  ))}
                  <div className="mt-4 pt-4 border-t border-border-200 flex items-center justify-between">
                    <span className="text-sm font-medium text-text-600">Total Orders</span>
                    <span className="text-lg font-bold text-text-900">{orders.total || 0}</span>
                  </div>
                </div>
              </motion.div>

              {/* Revenue */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="rounded-3xl bg-background-50 border border-border-200 p-8"
              >
                <h3 className="font-display text-lg font-bold text-text-900 mb-6">Revenue Overview</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3">
                    <span className="text-sm font-medium text-text-600">Total Sold (Product Value)</span>
                    <span className="text-lg font-bold text-text-900">${(orders.total_sold || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-sm font-medium text-text-600">Total Purchased (incl. Delivery)</span>
                    <span className="text-lg font-bold text-text-900">${(orders.total_purchased || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-sm font-medium text-text-600">Delivery Fees Collected</span>
                    <span className="text-lg font-bold text-text-900">${(orders.total_delivery_fees || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-sm font-medium text-text-600">Active Products</span>
                    <span className="text-lg font-bold text-text-900">{products.total || 0}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Recent Orders Table */}
        <section className="py-12">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="flex items-center justify-between mb-6">
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-display text-2xl font-bold tracking-tight text-text-900"
              >
                Recent Orders
              </motion.h2>
              <Link to="/admin/orders" className="text-sm font-medium text-primary-600 hover:text-primary-700">
                View all orders →
              </Link>
            </div>
            <div className="rounded-3xl bg-white border border-border-200 shadow-sm overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-background-50 border-b border-border-200">
                    <th className="px-6 py-4 text-sm font-semibold text-text-600 uppercase tracking-wider">Order #</th>
                    <th className="px-6 py-4 text-sm font-semibold text-text-600 uppercase tracking-wider">Customer</th>
                    <th className="px-6 py-4 text-sm font-semibold text-text-600 uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-4 text-sm font-semibold text-text-600 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-sm font-semibold text-text-600 uppercase tracking-wider">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-100">
                  {recentOrders.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-text-500">
                        No orders found.
                      </td>
                    </tr>
                  ) : (
                    recentOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-background-50 transition-colors">
                        <td className="px-6 py-4 text-sm text-text-900 font-medium">
                          {order.order_number}
                        </td>
                        <td className="px-6 py-4 text-sm text-text-700">Customer #{order.user_id}</td>
                        <td className="px-6 py-4 text-sm font-medium text-text-900">
                          ${parseFloat(order.total || 0).toFixed(2)}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              order.status === 'delivered'
                                ? 'bg-green-100 text-green-700'
                                : order.status === 'pending'
                                ? 'bg-blue-100 text-blue-700'
                                : order.status === 'cancelled'
                                ? 'bg-red-100 text-red-700'
                                : order.status === 'shipped'
                                ? 'bg-purple-100 text-purple-700'
                                : 'bg-yellow-100 text-yellow-700'
                            }`}
                          >
                            {order.status?.replace('_', ' ') || 'Pending'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-text-500">
                          {new Date(order.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
