import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@context/AuthContext';
import toast from 'react-hot-toast';
import Button from '@components/ui/Button';
import Card from '@components/ui/Card';

const mockDeliveries = [
  { id: 'DEL001', orderId: 'ORD001', product: 'Basmati Rice', qty: '50 kg', pickup: 'Green Valley Farm, Nashik', delivery: 'Green Mart, Delhi', distance: '1,200 km', status: 'in_transit', driver: 'Rajesh Kumar', driverPhone: '9876543210', vehicle: 'MH-12-AB-1234', pickupTime: '2026-10-28 08:00', deliveryTime: '2026-10-29 18:00', currentLocation: 'Near Agra', earnings: 2500 },
  { id: 'DEL002', orderId: 'ORD002', product: 'Organic Wheat', qty: '100 kg', pickup: 'Organic Fields, Punjab', delivery: 'City Bakery, Mumbai', distance: '1,450 km', status: 'assigned', driver: 'Amit Singh', driverPhone: '9876543211', vehicle: 'PB-01-CD-5678', pickupTime: '2026-11-01 06:00', deliveryTime: '2026-11-03 12:00', currentLocation: 'Depot', earnings: 3200 },
  { id: 'DEL003', orderId: 'ORD003', product: 'Fresh Tomatoes', qty: '25 kg', pickup: 'Veggie Farms, Bangalore', delivery: 'Fresh Kitchen, Bangalore', distance: '45 km', status: 'delivered', driver: 'Suresh Reddy', driverPhone: '9876543212', vehicle: 'KA-03-EF-9012', pickupTime: '2026-10-30 10:00', deliveryTime: '2026-10-30 14:00', currentLocation: 'Delivered', earnings: 800 },
  { id: 'DEL004', orderId: 'ORD004', product: 'Red Onions', qty: '30 kg', pickup: 'Onion Hub, Nashik', delivery: 'Veggie Mart, Pune', distance: '210 km', status: 'picked_up', driver: 'Mahesh Patil', driverPhone: '9876543213', vehicle: 'MH-14-GH-3456', pickupTime: '2026-11-01 09:00', deliveryTime: '2026-11-01 15:00', currentLocation: 'On Highway', earnings: 1200 },
  { id: 'DEL005', orderId: 'ORD005', product: 'Basmati Rice', qty: '20 kg', pickup: 'Rice Mills, Haryana', delivery: 'Home Chef, Gurgaon', distance: '85 km', status: 'pending', driver: null, driverPhone: null, vehicle: null, pickupTime: '2026-11-02 07:00', deliveryTime: '2026-11-02 12:00', currentLocation: 'Warehouse', earnings: 900 },
];

const statusFlow = ['pending', 'assigned', 'picked_up', 'in_transit', 'delivered'];

const getStatusColor = (status) => {
  switch (status) {
    case 'delivered': return 'bg-green-100 text-green-700';
    case 'in_transit': return 'bg-blue-100 text-blue-700';
    case 'picked_up': return 'bg-purple-100 text-purple-700';
    case 'assigned': return 'bg-indigo-100 text-indigo-700';
    case 'pending': return 'bg-amber-100 text-amber-700';
    default: return 'bg-gray-100 text-gray-700';
  }
};

const getNextStatus = (current) => {
  const idx = statusFlow.indexOf(current);
  return idx < statusFlow.length - 1 ? statusFlow[idx + 1] : null;
};

export default function LogisticsDashboard() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [deliveries, setDeliveries] = useState([]);
  const [stats, setStats] = useState({
    activeDeliveries: 0,
    completedToday: 0,
    totalEarnings: 0,
    pendingAssignments: 0,
  });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedDelivery, setSelectedDelivery] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || user.role !== 'logistics') {
      navigate('/');
      return;
    }
    fetchDashboardData();
  }, [isAuthenticated, user, navigate]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      setDeliveries(mockDeliveries);
      setStats({
        activeDeliveries: mockDeliveries.filter(d => ['assigned', 'picked_up', 'in_transit'].includes(d.status)).length,
        completedToday: mockDeliveries.filter(d => d.status === 'delivered').length,
        totalEarnings: mockDeliveries.reduce((sum, d) => sum + d.earnings, 0),
        pendingAssignments: mockDeliveries.filter(d => d.status === 'pending').length,
      });
    } catch (error) {
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  const updateDeliveryStatus = async (deliveryId, newStatus) => {
    try {
      setDeliveries(prev => prev.map(d =>
        d.id === deliveryId ? { ...d, status: newStatus } : d
      ));
      toast.success(`Delivery status updated to ${newStatus}`);
      setShowModal(false);
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const filteredDeliveries = filter === 'all'
    ? deliveries
    : deliveries.filter(d => d.status === filter);

  if (!isAuthenticated || user.role !== 'logistics') {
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
            <h1 className="font-display text-3xl font-bold text-earth-900">Logistics Dashboard</h1>
            <p className="mt-1 text-earth-600">Manage deliveries and track shipments</p>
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
            { label: 'Active Deliveries', value: stats.activeDeliveries, icon: '🚚', color: 'from-blue-400 to-blue-600' },
            { label: 'Completed Today', value: stats.completedToday, icon: '✅', color: 'from-emerald-400 to-emerald-600' },
            { label: 'Total Earnings', value: `₹${stats.totalEarnings.toLocaleString()}`, icon: '💰', color: 'from-amber-400 to-amber-600' },
            { label: 'Pending Assignments', value: stats.pendingAssignments, icon: '⏳', color: 'from-orange-400 to-orange-600' },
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

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-6"
        >
          <div className="flex flex-wrap gap-2">
            {['all', 'pending', 'assigned', 'picked_up', 'in_transit', 'delivered'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === f
                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                    : 'bg-white text-earth-600 hover:bg-primary-50 hover:text-primary-600 border border-earth-200'
                }`}
              >
                {f.replace('_', ' ').charAt(0).toUpperCase() + f.replace('_', ' ').slice(1)}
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
        ) : filteredDeliveries.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card text-center py-16"
          >
            <div className="text-5xl mb-4">🚚</div>
            <h2 className="font-display text-xl font-bold text-earth-900">{filter === 'all' ? 'No deliveries' : `No ${filter.replace('_', ' ')} deliveries`}</h2>
            <p className="mt-2 text-earth-600">Delivery assignments will appear here</p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            {filteredDeliveries.map((delivery, index) => (
              <motion.div
                key={delivery.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="card"
              >
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="font-display font-bold text-earth-900">{delivery.id}</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(delivery.status)}`}>
                          {delivery.status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </span>
                      </div>
                      <div className="grid gap-2 md:grid-cols-3 text-sm">
                        <div className="flex items-center gap-2 text-earth-600">
                          <span className="font-medium text-earth-900">{delivery.product}</span>
                          <span className="text-earth-500">• {delivery.qty}</span>
                        </div>
                        <div className="flex items-center gap-2 text-earth-600">
                          <span className="font-medium">From:</span>
                          <span className="text-earth-900 truncate max-w-[200px]">{delivery.pickup}</span>
                        </div>
                        <div className="flex items-center gap-2 text-earth-600">
                          <span className="font-medium">To:</span>
                          <span className="text-earth-900 truncate max-w-[200px]">{delivery.delivery}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-4 md:flex-initial">
                      <div className="text-right">
                        <div className="font-display text-xl font-bold text-primary-600">₹{delivery.earnings.toLocaleString()}</div>
                        <div className="text-sm text-earth-500">Distance: {delivery.distance}</div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => { setSelectedDelivery(delivery); setShowModal(true); }}
                        >
                          View Details
                        </Button>
                        {getNextStatus(delivery.status) && (
                          <Button
                            size="sm"
                            onClick={() => updateDeliveryStatus(delivery.id, getNextStatus(delivery.status))}
                          >
                            Mark {getNextStatus(delivery.status).replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                  {delivery.driver && (
                    <div className="mt-4 pt-4 border-t border-earth-200 grid gap-4 md:grid-cols-3 text-sm">
                      <div className="flex items-center gap-2 text-earth-600">
                        <span className="font-medium">Driver:</span>
                        <span className="text-earth-900">{delivery.driver}</span>
                      </div>
                      <div className="flex items-center gap-2 text-earth-600">
                        <span className="font-medium">Vehicle:</span>
                        <span className="text-earth-900 font-mono">{delivery.vehicle}</span>
                      </div>
                      <div className="flex items-center gap-2 text-earth-600">
                        <span className="font-medium">Current:</span>
                        <span className="text-earth-900">{delivery.currentLocation}</span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Delivery Details Modal */}
        <AnimatePresence>
          {showModal && selectedDelivery && (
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
                className="w-full max-w-3xl bg-white rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto"
                onClick={e => e.stopPropagation()}
              >
                <div className="sticky top-0 bg-white border-b border-earth-200 p-4 flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold text-earth-900">Delivery Details</h3>
                  <button onClick={() => setShowModal(false)} className="text-earth-400 hover:text-earth-600 text-2xl leading-none">×</button>
                </div>
                <div className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-earth-900">{selectedDelivery.id}</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(selectedDelivery.status)}`}>
                      {selectedDelivery.status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 bg-earth-50 rounded-xl">
                      <h4 className="font-semibold text-earth-900 mb-2">Product & Quantity</h4>
                      <p className="text-earth-700">{selectedDelivery.product}</p>
                      <p className="text-sm text-earth-500 mt-1">{selectedDelivery.qty}</p>
                      <p className="text-sm text-earth-500 mt-1">Distance: {selectedDelivery.distance}</p>
                      <p className="text-sm text-earth-500 mt-1">Earnings: ₹{selectedDelivery.earnings.toLocaleString()}</p>
                    </div>
                    <div className="p-4 bg-earth-50 rounded-xl">
                      <h4 className="font-semibold text-earth-900 mb-2">Driver & Vehicle</h4>
                      <p className="text-earth-700">{selectedDelivery.driver || 'Not assigned'}</p>
                      <p className="text-sm text-earth-500 mt-1">Phone: {selectedDelivery.driverPhone || 'N/A'}</p>
                      <p className="text-sm text-earth-500 mt-1">Vehicle: {selectedDelivery.vehicle || 'N/A'}</p>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 bg-earth-50 rounded-xl">
                      <h4 className="font-semibold text-earth-900 mb-2">Pickup Location</h4>
                      <p className="text-earth-700">{selectedDelivery.pickup}</p>
                      <p className="text-sm text-earth-500 mt-1">Scheduled: {selectedDelivery.pickupTime}</p>
                    </div>
                    <div className="p-4 bg-earth-50 rounded-xl">
                      <h4 className="font-semibold text-earth-900 mb-2">Delivery Location</h4>
                      <p className="text-earth-700">{selectedDelivery.delivery}</p>
                      <p className="text-sm text-earth-500 mt-1">Expected: {selectedDelivery.deliveryTime}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-earth-50 rounded-xl">
                    <h4 className="font-semibold text-earth-900 mb-2">Current Status: {selectedDelivery.currentLocation}</h4>
                    <div className="flex flex-col gap-2 mt-2">
                      {statusFlow.map((s, i) => (
                        <div key={s} className="flex items-center gap-3">
                          <div className={`flex h-3 w-3 rounded-full ${i < statusFlow.indexOf(selectedDelivery.status) ? 'bg-primary-500' : i === statusFlow.indexOf(selectedDelivery.status) ? 'bg-primary-500 ring-2 ring-primary-500/30' : 'bg-earth-200'}`} />
                          <span className={`text-sm ${i <= statusFlow.indexOf(selectedDelivery.status) ? 'text-primary-700 font-medium' : 'text-earth-500'}`}>
                            {s.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                            {i <= statusFlow.indexOf(selectedDelivery.status) && <span className="ml-2 text-xs text-primary-500">✓</span>}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-earth-200">
                    <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
                    {getNextStatus(selectedDelivery.status) && (
                      <Button onClick={() => updateDeliveryStatus(selectedDelivery.id, getNextStatus(selectedDelivery.status))}>
                        Mark {getNextStatus(selectedDelivery.status).replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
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