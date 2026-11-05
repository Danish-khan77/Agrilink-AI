import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { cartApi } from '../services/api';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function Cart() {
  const { isAuthenticated } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState({});

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    }
  }, [isAuthenticated]);

  const fetchCart = async () => {
    try {
      const response = await cartApi.get();
      // Transform backend response to frontend format
      const transformedItems = (response.data || []).map(item => ({
        ...item,
        product: {
          ...item.product,
          image: item.product.images?.[0],
          farmerName: item.product.farmer?.user?.full_name || 'Local Farmer'
        }
      }));
      setCartItems(transformedItems);
    } catch (error) {
      toast.error('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return removeItem(productId);
    setUpdating(prev => ({ ...prev, [productId]: true }));
    try {
      await cartApi.update(productId, quantity);
      setCartItems(prev => prev.map(item =>
        item.productId === productId ? { ...item, quantity } : item
      ));
      toast.success('Cart updated');
    } catch (error) {
      toast.error('Failed to update cart');
    } finally {
      setUpdating(prev => ({ ...prev, [productId]: false }));
    }
  };

  const removeItem = async (productId) => {
    try {
      await cartApi.remove(productId);
      setCartItems(prev => prev.filter(item => item.productId !== productId));
      toast.success('Item removed');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const clearCart = async () => {
    try {
      await cartApi.clear();
      setCartItems([]);
      toast.success('Cart cleared');
    } catch (error) {
      toast.error('Failed to clear cart');
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal > 500 ? 0 : 50;
  const total = subtotal + deliveryFee;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-earth-50 px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="font-display text-3xl font-bold text-earth-900">Please Sign In</h1>
          <p className="mt-2 text-earth-600">You need to be logged in to view your cart</p>
          <Link to="/login" className="mt-6 btn-primary inline-block">Sign In to View Cart</Link>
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
          <h1 className="font-display text-4xl font-bold text-earth-900">Shopping Cart</h1>
          <p className="mt-2 text-earth-600">{cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart</p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {loading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="card p-0 overflow-hidden"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                  >
                    <div className="flex gap-4 p-4">
                      <div className="h-24 w-24 bg-earth-100 rounded-xl animate-pulse flex-shrink-0" />
                      <div className="flex-1 space-y-3">
                        <div className="h-4 bg-earth-200 rounded w-3/4 animate-pulse" />
                        <div className="h-4 bg-earth-200 rounded w-1/2 animate-pulse" />
                        <div className="h-6 bg-earth-200 rounded w-1/3 animate-pulse" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : cartItems.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card text-center py-16"
              >
                <div className="text-6xl mb-4">🛒</div>
                <h2 className="font-display text-xl font-bold text-earth-900">Your cart is empty</h2>
                <p className="mt-2 text-earth-600">Looks like you haven't added any products yet</p>
                <Link to="/marketplace" className="mt-6 btn-primary inline-block">Continue Shopping</Link>
              </motion.div>
            ) : (
              <AnimatePresence>
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <motion.div
                      key={item.productId}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="card p-0 overflow-hidden"
                      whileHover={{ boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)' }}
                    >
                      <div className="flex flex-col md:flex-row gap-4 p-4">
                        <div className="relative h-24 w-24 md:h-32 md:w-32 flex-shrink-0 overflow-hidden rounded-xl bg-earth-100">
                          <img
                            src={item.product.image || `https://picsum.photos/seed/${item.productId}/200/200`}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div>
                            <h3 className="font-display font-bold text-earth-900 truncate">{item.product.name}</h3>
                            <p className="mt-1 text-sm text-earth-500">Farmer: {item.product.farmerName || 'Local Farmer'}</p>
                            <p className="mt-1 font-semibold text-primary-600">₹{item.product.price.toFixed(2)} / {item.product.unit}</p>
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-2 border border-earth-200 rounded-xl overflow-hidden">
                              <button
                                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                disabled={updating[item.productId]}
                                className="p-2 text-earth-600 hover:bg-earth-100 disabled:opacity-50"
                              >
                                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
                              </button>
                              <span className="w-10 text-center font-bold text-earth-900">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                disabled={updating[item.productId]}
                                className="p-2 text-earth-600 hover:bg-earth-100 disabled:opacity-50"
                              >
                                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                              </button>
                            </div>
                            <div className="text-right">
                              <p className="font-display font-bold text-earth-900">₹{(item.product.price * item.quantity).toFixed(2)}</p>
                              <button
                                onClick={() => removeItem(item.productId)}
                                className="mt-1 text-sm text-red-600 hover:text-red-700 font-medium"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </AnimatePresence>
            )}

            {cartItems.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 flex justify-end"
              >
                <Button variant="ghost" onClick={clearCart}>Clear Cart</Button>
              </motion.div>
            )}
          </div>

          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="sticky top-24 card"
            >
              <h3 className="font-display text-lg font-bold text-earth-900 mb-4">Order Summary</h3>
              <div className="space-y-3 border-t border-earth-200 pt-4">
                <div className="flex justify-between text-earth-600">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span className="font-semibold text-earth-900">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-earth-600">
                  <span>Delivery Fee</span>
                  <span className="font-semibold text-earth-900">
                    {deliveryFee === 0 ? (
                      <span className="text-primary-600">FREE</span>
                    ) : (
                      `₹${deliveryFee.toFixed(2)}`
                    )}
                  </span>
                </div>
                {deliveryFee > 0 && (
                  <p className="text-xs text-primary-600 bg-primary-50 px-3 py-2 rounded-lg">
                    Add ₹{500 - subtotal} more for free delivery!
                  </p>
                )}
                <div className="border-t border-earth-200 pt-3 flex justify-between">
                  <span className="font-display font-bold text-earth-900">Total</span>
                  <span className="font-display font-bold text-xl text-primary-600">₹{total.toFixed(2)}</span>
                </div>
              </div>

              <Button fullWidth className="mt-6" size="lg">
                Proceed to Checkout
              </Button>

              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-earth-500">
                <svg className="h-5 w-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                <span>Secure checkout</span>
              </div>

              <div className="mt-6 p-4 bg-earth-50 rounded-xl">
                <h4 className="font-semibold text-earth-900 mb-2">🌱 Your Impact</h4>
                <p className="text-sm text-earth-600">
                  By ordering from AgriLink AI, you help farmers earn{' '}
                  <span className="font-bold text-primary-600">28% more</span>{' '}
                  and reduce food waste by{' '}
                  <span className="font-bold text-primary-600">40%</span>.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}