import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@context/AuthContext';
import toast from 'react-hot-toast';
import Button from '@components/ui/Button';
import Card from '@components/ui/Card';

const mockOrders = [
  { id: 'ORD001', product: 'Basmati Rice', qty: '50 kg', buyer: 'Green Mart', buyerPhone: '9876543210', buyerAddress: 'Shop 12, Main Market, Delhi', amount: 4250, status: 'delivered', date: '2026-10-28', expectedDelivery: '2026-10-28' },
  { id: 'ORD002', product: 'Organic Wheat', qty: '100 kg', buyer: 'City Bakery', buyerPhone: '9876543211', buyerAddress: 'Bakery Lane, Mumbai', amount: 4200, status: 'shipped', date: '2026-10-29', expectedDelivery: '2026-11-01', trackingId: 'TRK789456' },
  { id: 'ORD003', product: 'Fresh Tomatoes', qty: '25 kg', buyer: 'Fresh Kitchen', buyerPhone: '9876543212', buyerAddress: 'Restaurant Row, Bangalore', amount: 875, status: 'processing', date: '2026-10-30', expectedDelivery: '2026-11-02' },
  { id: 'ORD004', product: 'Red Onions', qty: '30 kg', buyer: 'Veggie Mart', buyerPhone: '9876543213', buyerAddress: 'Market Complex, Pune', amount: 840, status: 'pending', date: '2026-10-31', expectedDelivery: '2026-11-03' },
  { id: 'ORD005', product: 'Basmati Rice', qty: '20 kg', buyer: 'Home Chef', buyerPhone: '9876543214', buyerAddress: 'Apartment 45, Gurgaon', amount: 1700, status: 'confirmed', date: '2026-10-31', expectedDelivery: '2026-11-02' },
];

const statusFlow = ['pending', 'confirmed', 'processing', 'packed', 'shipped', 'delivered'];

const getStatusColor = (status) => {
  switch (status) {
    case 'delivered': return 'bg-green-100 text-green-700';
    case 'shipped': return 'bg-blue-100 text-blue-700';
    case 'packed': return 'bg-purple-100 text-purple-700';
    case 'processing': return 'bg-amber-100 text-amber-700';
    case 'confirmed': return 'bg-indigo-100 text-indigo-700';
    case 'pending': return 'bg-gray-100 text-gray-700';
    default: return 'bg-gray-100 text-gray-700';
  }
};

const getNextStatus = (current) => {
  const idx = statusFlow.indexOf(current);
  return idx < statusFlow.length - 1 ? statusFlow[idx + 1] : null;
};

const getPrevStatus = (current) => {
  const idx = statusFlow.indexOf(current);
  return idx > 0 ? statusFlow[idx - 1] : null;
};

export default function FarmerOrders() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || user.role !== 'farmer') {
      navigate('/');
      return;
    }
    fetchOrders();
  }, [isAuthenticated, user, navigate]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      // In real app, fetch from API
      setOrders(mockOrders);
    } catch (error) {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      setOrders(prev => prev.map(o =>
        o.id === orderId ? { ...o, status: newStatus } : o
      ));
      toast.success(`Order status updated to ${newStatus}`);
      setShowModal(false);
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const filteredOrders = filter === 'all'
    ? orders
    : orders.filter(o => o.status === filter);

  if (!isAuthenticated || user.role !== 'farmer') {
    return null;
  }

  return (
    <div className="min-h-screen bg-earth-50 pt-20 pb-8">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div>
            <h1 className="font-display text-3xl font-bold text-earth-900">Farm Orders</h1>
            <p className="mt-1 text-earth-600">Manage and track your crop orders</p>
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="flex flex-wrap gap-2">
            {['all', 'pending', 'confirmed', 'processing', 'packed', 'shipped', 'delivered'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === f
                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                    : 'bg-white text-earth-600 hover:bg-primary-50 hover:text-primary-600 border border-earth-200'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </motion.div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="card p-0 overflow-hidden"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
              >
                <div className="p-6">
                  <div className="h-4 bg-earth-200 rounded w-1/4 animate-pulse mb-4" />
                  <div className="h-4 bg-earth-200 rounded w-1/2 animate-pulse" />
                </div>
              </motion.div>
            ))}
          </div>
        ) : filteredOrders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card text-center py-16"
          >
            <div className="text-5xl mb-4">📋</div>
            <h2 className="font-display text-xl font-bold text-earth-900">{filter === 'all' ? 'No orders yet' : `No ${filter} orders`}</h2>
            <p className="mt-2 text-earth-600">Orders will appear here when buyers purchase your products</p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            {filteredOrders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="card"
              >
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="font-display font-bold text-earth-900">{order.id}</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </div>
                      <div className="grid gap-2 md:grid-cols-3 text-sm">
                        <div className="flex items-center gap-2 text-earth-600">
                          <span className="font-medium text-earth-900">{order.product}</span>
                          <span className="text-earth-500">• {order.qty}</span>
                        </div>
                        <div className="flex items-center gap-2 text-earth-600">
                          <span className="font-medium">Buyer:</span>
                          <span className="text-earth-900">{order.buyer}</span>
                        </div>
                        <div className="flex items-center gap-2 text-earth-600">
                          <span className="font-medium">Date:</span>
                          <span className="text-earth-900">{order.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-4 md:flex-initial">
                      <div className="text-right">
                        <div className="font-display text-xl font-bold text-primary-600">₹{order.amount.toLocaleString()}</div>
                        <div className="text-sm text-earth-500">Expected: {order.expectedDelivery}</div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => { setSelectedOrder(order); setShowModal(true); }}
                        >
                          View Details
                        </Button>
                        {getNextStatus(order.status) && (
                          <Button
                            size="sm"
                            onClick={() => updateOrderStatus(order.id, getNextStatus(order.status))}
                          >
                            Mark as {getNextStatus(order.status).charAt(0).toUpperCase() + getNextStatus(order.status).slice(1)}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                  {order.trackingId && (
                    <div className="mt-4 pt-4 border-t border-earth-200 flex items-center gap-2 text-sm text-earth-600">
                      <span className="font-medium">Tracking:</span>
                      <span className="font-mono text-primary-600">{order.trackingId}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Order Details Modal */}
        <AnimatePresence>
          {showModal && selectedOrder && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
              onClick={() => setShowModal(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="w-full max-w-2xl bg-white rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto"
                onClick={e => e.stopPropagation()}
              >
                <div className="sticky top-0 bg-white border-b border-earth-200 p-4 flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold text-earth-900">Order Details</h3>
                  <button onClick={() => setShowModal(false)} className="text-earth-400 hover:text-earth-600 text-2xl leading-none">×</button>
                </div>
                <div className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-earth-900">{selectedOrder.id}</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(selectedOrder.status)}`}>
                      {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                    </span>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 bg-earth-50 rounded-xl">
                      <h4 className="font-semibold text-earth-900 mb-2">Product Details</h4>
                      <p className="text-earth-700">{selectedOrder.product}</p>
                      <p className="text-sm text-earth-500 mt-1">Quantity: {selectedOrder.qty}</p>
                      <p className="text-sm text-earth-500 mt-1">Amount: ₹{selectedOrder.amount.toLocaleString()}</p>
                    </div>
                    <div className="p-4 bg-earth-50 rounded-xl">
                      <h4 className="font-semibold text-earth-900 mb-2">Buyer Info</h4>
                      <p className="text-earth-700">{selectedOrder.buyer}</p>
                      <p className="text-sm text-earth-500 mt-1">Phone: {selectedOrder.buyerPhone}</p>
                      <p className="text-sm text-earth-500 mt-1">{selectedOrder.buyerAddress}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-earth-50 rounded-xl">
                    <h4 className="font-semibold text-earth-900 mb-2">Delivery Timeline</h4>
                    <div className="flex flex-col gap-2">
                      {statusFlow.map((s, i) => (
                        <div key={s} className="flex items-center gap-3">
                          <div className={`flex h-3 w-3 rounded-full ${i < statusFlow.indexOf(selectedOrder.status) ? 'bg-primary-500' : i === statusFlow.indexOf(selectedOrder.status) ? 'bg-primary-500 ring-2 ring-primary-500/30' : 'bg-earth-200'}`} />
                          <span className={`text-sm ${i <= statusFlow.indexOf(selectedOrder.status) ? 'text-primary-700 font-medium' : 'text-earth-500'}`}>
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                            {i <= statusFlow.indexOf(selectedOrder.status) && <span className="ml-2 text-xs text-primary-500">✓</span>}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {selectedOrder.trackingId && (
                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">Tracking Information</h4>
                      <p className="text-blue-700">Tracking ID: <span className="font-mono">{selectedOrder.trackingId}</span></p>
                    </div>
                  )}

                  <div className="flex gap-3 pt-4 border-t border-earth-200">
                    <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
                    {getNextStatus(selectedOrder.status) && (
                      <Button onClick={() => updateOrderStatus(selectedOrder.id, getNextStatus(selectedOrder.status))}>
                        Mark as {getNextStatus(selectedOrder.status).charAt(0).toUpperCase() + getNextStatus(selectedOrder.status).slice(1)}
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}