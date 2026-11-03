import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@context/AuthContext';
import toast from 'react-hot-toast';
import Button from '@components/ui/Button';
import Card from '@components/ui/Card';

const mockOrders = [
  { id: 'ORD001', orderNumber: 'AL7A9F2K4M', items: [{ name: 'Basmati Rice', qty: '5 kg', price: 85 }, { name: 'Fresh Tomatoes', qty: '2 kg', price: 35 }], total: 595, status: 'delivered', date: '2026-10-28', deliveryDate: '2026-10-28', address: 'Apartment 45, Sector 12, Gurgaon', paymentMethod: 'UPI', trackingId: 'TRK789456' },
  { id: 'ORD002', orderNumber: 'AL3B8E1L9N', items: [{ name: 'Organic Wheat', qty: '10 kg', price: 42 }], total: 420, status: 'shipped', date: '2026-10-29', deliveryDate: '2026-11-01', address: 'House 12, Bakery Lane, Mumbai', paymentMethod: 'Card', trackingId: 'TRK123789' },
  { id: 'ORD003', orderNumber: 'AL5C7D2K3P', items: [{ name: 'Fresh Tomatoes', qty: '3 kg', price: 35 }, { name: 'Red Onions', qty: '2 kg', price: 28 }], total: 161, status: 'processing', date: '2026-10-30', deliveryDate: '2026-11-02', address: 'Restaurant Row, Bangalore', paymentMethod: 'Net Banking' },
  { id: 'ORD004', orderNumber: 'AL9E4F1M8Q', items: [{ name: 'Basmati Rice', qty: '2 kg', price: 85 }, { name: 'Organic Wheat', qty: '5 kg', price: 42 }], total: 380, status: 'confirmed', date: '2026-10-31', deliveryDate: '2026-11-02', address: 'Apartment 45, Sector 12, Gurgaon', paymentMethod: 'Wallet' },
];

const getStatusColor = (status) => {
  switch (status) {
    case 'delivered': return 'bg-green-100 text-green-700';
    case 'shipped': return 'bg-blue-100 text-blue-700';
    case 'processing': return 'bg-amber-100 text-amber-700';
    case 'packed': return 'bg-purple-100 text-purple-700';
    case 'confirmed': return 'bg-indigo-100 text-indigo-700';
    case 'pending': return 'bg-gray-100 text-gray-700';
    default: return 'bg-gray-100 text-gray-700';
  }
};

const statusOrder = ['delivered', 'shipped', 'packed', 'processing', 'confirmed', 'pending'];

export default function BuyerOrders() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || user.role !== 'buyer') {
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

  const filteredOrders = filter === 'all'
    ? orders
    : orders.filter(o => o.status === filter);

  if (!isAuthenticated || user.role !== 'buyer') {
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
            <h1 className="font-display text-3xl font-bold text-earth-900">My Orders</h1>
            <p className="mt-1 text-earth-600">Track your purchases and delivery status</p>
          </div>
          <Link to="/marketplace">
            <Button>
              Continue Shopping
            </Button>
          </Link>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="flex flex-wrap gap-2">
            {['all', 'delivered', 'shipped', 'packed', 'processing', 'confirmed', 'pending'].map((f) => (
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
            {[...Array(4)].map((_, i) => (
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
            <div className="text-5xl mb-4">📦</div>
            <h2 className="font-display text-xl font-bold text-earth-900">{filter === 'all' ? 'No orders yet' : `No ${filter} orders`}</h2>
            <p className="mt-2 text-earth-600">Your orders will appear here</p>
            <Link to="/marketplace" className="mt-4 btn-primary inline-block">Start Shopping</Link>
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
                        <span className="font-display font-bold text-earth-900">Order #{order.orderNumber}</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </div>
                      <div className="grid gap-2 md:grid-cols-3 text-sm">
                        <div className="flex items-center gap-2 text-earth-600">
                          <span className="font-medium">Date:</span>
                          <span className="text-earth-900">{order.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-earth-600">
                          <span className="font-medium">Delivery:</span>
                          <span className="text-earth-900">{order.deliveryDate}</span>
                        </div>
                        <div className="flex items-center gap-2 text-earth-600">
                          <span className="font-medium">Payment:</span>
                          <span className="text-earth-900">{order.paymentMethod}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-4 md:flex-initial">
                      <div className="text-right">
                        <div className="font-display text-xl font-bold text-primary-600">₹{order.total}</div>
                        <div className="text-sm text-earth-500">{order.items.length} item{order.items.length > 1 ? 's' : ''}</div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button variant="secondary" size="sm" onClick={() => { setSelectedOrder(order); setShowModal(true); }}>
                          View Details
                        </Button>
                        {order.trackingId && (
                          <Link
                            href={`https://track.example.com/${order.trackingId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Button variant="ghost" size="sm">Track</Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-earth-200">
                    <div className="flex flex-wrap gap-2">
                      {order.items.map((item, i) => (
                        <span key={i} className="px-3 py-1 bg-earth-100 text-earth-700 rounded-full text-sm">
                          {item.name} × {item.qty}
                        </span>
                      ))}
                    </div>
                  </div>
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
                    <span className="font-display font-bold text-earth-900">Order #{selectedOrder.orderNumber}</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(selectedOrder.status)}`}>
                      {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                    </span>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 bg-earth-50 rounded-xl">
                      <h4 className="font-semibold text-earth-900 mb-2">Order Info</h4>
                      <p className="text-sm text-earth-500">Order Date: {selectedOrder.date}</p>
                      <p className="text-sm text-earth-500 mt-1">Expected Delivery: {selectedOrder.deliveryDate}</p>
                      <p className="text-sm text-earth-500 mt-1">Payment: {selectedOrder.paymentMethod}</p>
                    </div>
                    <div className="p-4 bg-earth-50 rounded-xl">
                      <h4 className="font-semibold text-earth-900 mb-2">Delivery Address</h4>
                      <p className="text-earth-700">{selectedOrder.address}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-earth-50 rounded-xl">
                    <h4 className="font-semibold text-earth-900 mb-2">Items</h4>
                    <div className="space-y-2">
                      {selectedOrder.items.map((item, i) => (
                        <div key={i} className="flex justify-between py-2 border-b border-earth-200 last:border-0">
                          <span className="text-earth-700">{item.name} × {item.qty}</span>
                          <span className="font-medium text-earth-900">₹{item.price * parseInt(item.qty)}</span>
                        </div>
                      ))}
                      <div className="flex justify-between pt-2 font-bold text-lg text-earth-900">
                        <span>Total</span>
                        <span>₹{selectedOrder.total}</span>
                      </div>
                    </div>
                  </div>

                  {selectedOrder.trackingId && (
                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2">Tracking</h4>
                      <p className="text-blue-700">Tracking ID: <span className="font-mono">{selectedOrder.trackingId}</span></p>
                      <Link
                        href={`https://track.example.com/${selectedOrder.trackingId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block text-blue-600 hover:underline text-sm"
                      >
                        Track Shipment →
                      </Link>
                    </div>
                  )}

                  <div className="p-4 bg-earth-50 rounded-xl">
                    <h4 className="font-semibold text-earth-900 mb-2">Order Timeline</h4>
                    <div className="flex flex-col gap-2">
                      {statusOrder.map((s, i) => (
                        <div key={s} className="flex items-center gap-3">
                          <div className={`flex h-3 w-3 rounded-full ${i < statusOrder.indexOf(selectedOrder.status) ? 'bg-primary-500' : i === statusOrder.indexOf(selectedOrder.status) ? 'bg-primary-500 ring-2 ring-primary-500/30' : 'bg-earth-200'}`} />
                          <span className={`text-sm ${i <= statusOrder.indexOf(selectedOrder.status) ? 'text-primary-700 font-medium' : 'text-earth-500'}`}>
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                            {i <= statusOrder.indexOf(selectedOrder.status) && <span className="ml-2 text-xs text-primary-500">✓</span>}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-earth-200">
                    <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
                    {selectedOrder.status === 'delivered' && (
                      <Button variant="ghost" onClick={() => { toast.success('Review submitted!'); setShowModal(false); }}>
                        Write Review
                      </Button>
                    )}
                    {selectedOrder.status === 'shipped' && (
                      <Button onClick={() => { toast.success('Delivery confirmed!'); setShowModal(false); }}>
                        Confirm Delivery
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