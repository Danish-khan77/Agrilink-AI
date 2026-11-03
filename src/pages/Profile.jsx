import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { usersApi } from '../services/api';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';

export default function Profile() {
  const { user, isAuthenticated, updateUser, checkAuth } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    landmark: '',
  });
  const [addresses, setAddresses] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [newAddress, setNewAddress] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    landmark: '',
    isDefault: false,
  });

  useEffect(() => {
    if (isAuthenticated && user) {
      setProfileData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        city: user.city || '',
        state: user.state || '',
        pincode: user.pincode || '',
        landmark: user.landmark || '',
      });
      fetchAddresses();
      fetchOrders();
    }
  }, [isAuthenticated, user]);

  const fetchAddresses = async () => {
    try {
      const response = await usersApi.getAddresses();
      setAddresses(response.data.addresses || []);
    } catch (error) {
      console.error('Failed to fetch addresses');
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await usersApi.getProfile();
      setOrders(response.data.orders || []);
    } catch (error) {
      console.error('Failed to fetch orders');
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await usersApi.updateProfile(profileData);
      updateUser(profileData);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      const response = await usersApi.addAddress(newAddress);
      setAddresses(prev => [...prev, response.data.address]);
      setNewAddress({ name: '', phone: '', address: '', city: '', state: '', pincode: '', landmark: '', isDefault: false });
      setShowAddressModal(false);
      toast.success('Address added!');
    } catch (error) {
      toast.error('Failed to add address');
    }
  };

  const handleDeleteAddress = async (id) => {
    try {
      await usersApi.deleteAddress(id);
      setAddresses(prev => prev.filter(a => a.id !== id));
      toast.success('Address deleted');
    } catch (error) {
      toast.error('Failed to delete address');
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'addresses', label: 'Addresses', icon: '📍' },
    { id: 'orders', label: 'Orders', icon: '📦' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  // Add farm location tab for farmers
  const farmerTabs = [
    ...tabs,
    { id: 'farm-location', label: 'Farm Location', icon: '🌾' },
  ];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-earth-50 px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="text-6xl mb-4">🔒</div>
          <h1 className="font-display text-3xl font-bold text-earth-900">Please Sign In</h1>
          <p className="mt-2 text-earth-600">You need to be logged in to view your profile</p>
          <Button className="mt-6" onClick={() => window.location.href = '/login'}>Sign In</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-earth-50 pt-20 pb-8">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-display text-4xl font-bold text-earth-900">My Profile</h1>
          <p className="mt-2 text-earth-600">Manage your account, orders, and preferences</p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-4">
          <aside className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card sticky top-24"
            >
              <div className="text-center pb-6 border-b border-earth-200">
                <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-primary-100 text-4xl">
                  {user.avatar ? <img src={user.avatar} alt={user.name} className="h-24 w-24 rounded-full object-cover" /> : '👤'}
                </div>
                <h3 className="font-display text-xl font-bold text-earth-900">{user.name}</h3>
                <p className="mt-1 text-sm text-earth-500">{user.email}</p>
                <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700 capitalize">{user.role}</span>
              </div>
              <nav className="mt-4 space-y-1">
                {((user?.role === 'farmer') ? farmerTabs : tabs).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-earth-600 hover:bg-earth-100 hover:text-earth-900'
                    }`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </motion.div>
          </aside>

          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {activeTab === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="card"
                >
                  <h2 className="font-display text-xl font-bold text-earth-900 mb-6">Personal Information</h2>
                  <form onSubmit={handleProfileUpdate} className="space-y-5">
                    <div className="grid gap-5 md:grid-cols-2">
                      <Input label="Full Name" name="name" value={profileData.name} onChange={e => setProfileData(p => ({ ...p, [e.target.name]: e.target.value }))} required />
                      <Input label="Email" name="email" type="email" value={profileData.email} onChange={e => setProfileData(p => ({ ...p, [e.target.name]: e.target.value }))} required />
                    </div>
                    <div className="grid gap-5 md:grid-cols-2">
                      <Input label="Phone" name="phone" type="tel" value={profileData.phone} onChange={e => setProfileData(p => ({ ...p, [e.target.name]: e.target.value }))} placeholder="9876543210" />
                      <Input label="Pincode" name="pincode" value={profileData.pincode} onChange={e => setProfileData(p => ({ ...p, [e.target.name]: e.target.value }))} placeholder="110001" maxLength={6} />
                    </div>
                    <div className="grid gap-5 md:grid-cols-2">
                      <Input label="City" name="city" value={profileData.city} onChange={e => setProfileData(p => ({ ...p, [e.target.name]: e.target.value }))} placeholder="New Delhi" />
                      <Input label="State" name="state" value={profileData.state} onChange={e => setProfileData(p => ({ ...p, [e.target.name]: e.target.value }))} placeholder="Delhi" />
                    </div>
                    <Input label="Address" name="address" value={profileData.address} onChange={e => setProfileData(p => ({ ...p, [e.target.name]: e.target.value }))} placeholder="House No, Street, Area" />
                    <Input label="Landmark (Optional)" name="landmark" value={profileData.landmark} onChange={e => setProfileData(p => ({ ...p, [e.target.name]: e.target.value }))} placeholder="Near Metro Station, Opposite Mall" />
                    <Button type="submit" loading={loading}>Save Changes</Button>
                  </form>
                </motion.div>
              )}

              {activeTab === 'addresses' && (
                <motion.div
                  key="addresses"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="card"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-display text-xl font-bold text-earth-900">Saved Addresses</h2>
                    <Button variant="secondary" size="sm" onClick={() => setShowAddressModal(true)}>+ Add Address</Button>
                  </div>

                  {addresses.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="text-4xl mb-3">📍</div>
                      <h3 className="font-display font-bold text-earth-900">No addresses saved</h3>
                      <p className="mt-1 text-earth-600">Add your first address for faster checkout</p>
                      <Button className="mt-4" onClick={() => setShowAddressModal(true)}>Add Address</Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {addresses.map((addr) => (
                        <motion.div
                          key={addr.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex items-start justify-between p-4 border border-earth-200 rounded-xl hover:border-primary-300 transition-colors"
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-semibold text-earth-900">{addr.name}</p>
                              {addr.isDefault && <span className="px-2 py-0.5 text-xs font-semibold text-primary-700 bg-primary-50 rounded-full">Default</span>}
                            </div>
                            <p className="mt-1 text-earth-600">{addr.phone}</p>
                            <p className="mt-1 text-earth-600">{addr.address}, {addr.city}, {addr.state} - {addr.pincode}</p>
                          </div>
                          <div className="flex items-center gap-2 ml-4">
                            <Button variant="ghost" size="sm" onClick={() => handleDeleteAddress(addr.id)}>Delete</Button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {/* Add Address Modal */}
                  <AnimatePresence>
                    {showAddressModal && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
                        onClick={() => setShowAddressModal(false)}
                      >
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95, y: 20 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95, y: 20 }}
                          className="w-full max-w-md bg-white rounded-2xl p-6 shadow-xl"
                          onClick={e => e.stopPropagation()}
                        >
                          <div className="flex items-center justify-between mb-6">
                            <h3 className="font-display text-xl font-bold text-earth-900">Add New Address</h3>
                            <button onClick={() => setShowAddressModal(false)} className="text-earth-400 hover:text-earth-600 text-2xl leading-none">×</button>
                          </div>
                          <form onSubmit={handleAddAddress} className="space-y-4">
                            <Input label="Name" name="name" value={newAddress.name} onChange={e => setNewAddress(p => ({ ...p, [e.target.name]: e.target.value }))} required placeholder="Home / Office" />
                            <Input label="Phone" name="phone" type="tel" value={newAddress.phone} onChange={e => setNewAddress(p => ({ ...p, [e.target.name]: e.target.value }))} required placeholder="9876543210" />
                            <Input label="Pincode" name="pincode" value={newAddress.pincode} onChange={e => setNewAddress(p => ({ ...p, [e.target.name]: e.target.value }))} required placeholder="110001" maxLength={6} />
                            <div className="grid gap-4 md:grid-cols-2">
                              <Input label="City" name="city" value={newAddress.city} onChange={e => setNewAddress(p => ({ ...p, [e.target.name]: e.target.value }))} required placeholder="New Delhi" />
                              <Input label="State" name="state" value={newAddress.state} onChange={e => setNewAddress(p => ({ ...p, [e.target.name]: e.target.value }))} required placeholder="Delhi" />
                            </div>
                            <Input label="Address" name="address" value={newAddress.address} onChange={e => setNewAddress(p => ({ ...p, [e.target.name]: e.target.value }))} required placeholder="House No, Street, Area" />
                            <Input label="Landmark (Optional)" name="landmark" value={newAddress.landmark} onChange={e => setNewAddress(p => ({ ...p, [e.target.name]: e.target.value }))} placeholder="Near Metro Station, Opposite Mall" />
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input type="checkbox" checked={newAddress.isDefault} onChange={e => setNewAddress(p => ({ ...p, isDefault: e.target.checked }))} className="h-4 w-4 rounded border-earth-300 text-primary-600 focus:ring-primary-500" />
                              <span className="text-sm text-earth-700">Set as default address</span>
                            </label>
                            <div className="flex gap-3 pt-2">
                              <Button variant="secondary" type="button" className="flex-1" onClick={() => setShowAddressModal(false)}>Cancel</Button>
                              <Button type="submit" className="flex-1">Save Address</Button>
                            </div>
                          </form>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}

              {activeTab === 'orders' && (
                <motion.div
                  key="orders"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="card"
                >
                  <h2 className="font-display text-xl font-bold text-earth-900 mb-6">Order History</h2>

                  {orders.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="text-4xl mb-3">📦</div>
                      <h3 className="font-display font-bold text-earth-900">No orders yet</h3>
                      <p className="mt-1 text-earth-600">Your order history will appear here</p>
                      <Link to="/marketplace" className="mt-4 btn-primary inline-block">Start Shopping</Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <motion.div
                          key={order.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="border border-earth-200 rounded-xl p-4"
                        >
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div>
                              <div className="flex items-center gap-3">
                                <span className="font-display font-bold text-earth-900">Order #{order.id.slice(-8).toUpperCase()}</span>
                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                  order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                                  order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                                  order.status === 'processing' ? 'bg-amber-100 text-amber-700' :
                                  'bg-gray-100 text-gray-700'
                                }`}>
                                  {order.status}
                                </span>
                              </div>
                              <p className="mt-1 text-sm text-earth-500">{new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="font-display font-bold text-primary-600">₹{order.total.toFixed(2)}</span>
                              <Button variant="secondary" size="sm">View Details</Button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === 'settings' && (
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="card"
                >
                  <h2 className="font-display text-xl font-bold text-earth-900 mb-6">Settings</h2>
                  <div className="space-y-6">
                    <div className="border-b border-earth-200 pb-6">
                      <h3 className="font-semibold text-earth-900 mb-3">Notifications</h3>
                      <div className="space-y-4">
                        {['Order Updates', 'Promotional Offers', 'Weekly Newsletter', 'Price Drop Alerts'].map((item) => (
                          <label key={item} className="flex items-center justify-between cursor-pointer">
                            <span className="text-earth-700">{item}</span>
                            <input type="checkbox" defaultChecked className="h-5 w-5 rounded border-earth-300 text-primary-600 focus:ring-primary-500" />
                          </label>
                        ))}
                      </div>
                    </div>
                    <div className="border-b border-earth-200 pb-6">
                      <h3 className="font-semibold text-earth-900 mb-3">Preferences</h3>
                      <div className="space-y-4">
                        <label className="flex items-center justify-between cursor-pointer">
                          <span className="text-earth-700">Dark Mode</span>
                          <input type="checkbox" className="h-5 w-5 rounded border-earth-300 text-primary-600 focus:ring-primary-500" />
                        </label>
                        <label className="flex items-center justify-between cursor-pointer">
                          <span className="text-earth-700">Email Receipts</span>
                          <input type="checkbox" defaultChecked className="h-5 w-5 rounded border-earth-300 text-primary-600 focus:ring-primary-500" />
                        </label>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-earth-900 mb-3">Danger Zone</h3>
                      <Button variant="danger">Delete Account</Button>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'farm-location' && (
                <motion.div
                  key="farm-location"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="card"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-display text-xl font-bold text-earth-900 flex items-center gap-2">
                      <span className="text-2xl">🌾</span>
                      Farm Location
                    </h2>
                    <Button variant="secondary" size="sm" onClick={() => window.location.href = '/farmer/farm-location'}>
                      Manage Farm Details
                    </Button>
                  </div>
                  <div className="bg-primary-50 border border-primary-200 rounded-xl p-6">
                    <h3 className="font-semibold text-primary-800 mb-3 flex items-center gap-2">
                      <span>📍</span> Farm Location Management
                    </h3>
                    <p className="text-sm text-primary-700 mb-4">
                      Manage your farm location, size, crops, certifications, and banking details. 
                      This information is only shared with logistics partners when they are assigned to pick up your products.
                    </p>
                    <Button onClick={() => window.location.href = '/farmer/farm-location'}>
                      Go to Farm Location Settings
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}