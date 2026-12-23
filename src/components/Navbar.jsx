import { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { cartApi } from '../services/api';
import Button from './ui/Button';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchCartCount();
    } else {
      setCartCount(0);
    }
  }, [isAuthenticated]);

  const fetchCartCount = async () => {
    try {
      const response = await cartApi.get();
      const count = response.data.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(count);
    } catch (error) {
      setCartCount(0);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getUserMenuItems = () => {
    if (!isAuthenticated || !user) return [];

    switch (user.role) {
      case 'buyer':
        return [
          { label: 'Marketplace', href: '/marketplace', icon: '🛒' },
          { label: 'My Orders', href: '/orders', icon: '📦' },
          { label: 'Subscription', href: '/subscription', icon: '📅' },
          { label: 'Addresses', href: '/profile#addresses', icon: '📍' },
        ];
      case 'farmer':
        return [
          { label: 'My Farm', href: '/farmer/dashboard', icon: '🌾' },
          { label: 'My Products', href: '/farmer/products', icon: '📦' },
          { label: 'Farm Orders', href: '/farmer/orders', icon: '📋' },
          { label: 'Farm Location', href: '/farmer/farm-location', icon: '📍' },
          { label: 'Analytics', href: '/farmer/analytics', icon: '📊' },
        ];
      case 'logistics':
        return [
          { label: 'My Deliveries', href: '/logistics/dashboard', icon: '🚚' },
          { label: 'Assigned Orders', href: '/logistics/assigned', icon: '📋' },
          { label: 'Earnings', href: '/logistics/earnings', icon: '💰' },
          { label: 'Route Planner', href: '/logistics/routes', icon: '🗺️' },
        ];
      case 'admin':
        return [
          { label: 'Dashboard', href: '/admin/dashboard', icon: '👑' },
          { label: 'All Users', href: '/admin/users', icon: '👥' },
          { label: 'All Orders', href: '/admin/orders', icon: '📦' },
        ];
      default:
        return [{ label: 'Marketplace', href: '/marketplace', icon: '🛒' }];
    }
  };

  const userMenuItems = getUserMenuItems();

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          scrolled 
            ? 'bg-white/98 py-2 shadow-md backdrop-blur-lg' 
            : 'bg-white/90 py-3 shadow-sm backdrop-blur-md border-b border-border-100'
        }`}
      >
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6" aria-label="Main navigation">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-display text-xl md:text-2xl font-bold tracking-tight text-text-900" aria-label="AgriLink AI Home">
            <motion.div
              className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-lg text-white"
              initial={{ rotate: -90, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            >
              🌱
            </motion.div>
            <span>AgriLink<span className="text-primary-600">AI</span></span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-1">
            <Link
              to="/"
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors rounded-lg text-text-600 hover:text-primary-600 hover:bg-primary-50"
            >
              <span className="text-lg">🏠</span>
              <span className="hidden sm:inline">Home</span>
            </Link>

            <div className="hidden sm:block w-px h-6 mx-2 bg-border-200" />

            <Link
              to="/marketplace"
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors rounded-lg text-text-600 hover:text-primary-600 hover:bg-primary-50"
            >
              <span className="text-lg">🛒</span>
              <span className="hidden sm:inline">Market</span>
            </Link>

            <div className="hidden sm:block w-px h-6 mx-2 bg-border-200" />

            <Link
              to="/how-it-works"
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors rounded-lg text-text-600 hover:text-primary-600 hover:bg-primary-50"
            >
              <span className="text-lg">❓</span>
              <span className="hidden sm:inline">How It Works</span>
            </Link>

            {user && user.role === 'admin' && (
              <>
                <div className="hidden sm:block w-px h-6 mx-2 bg-border-200" />

                <Link
                  to="/admin/dashboard"
                  className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors rounded-lg text-text-600 hover:text-primary-600 hover:bg-primary-50"
                >
                  <span className="text-lg">👑</span>
                  <span className="hidden sm:inline">Admin</span>
                </Link>
              </>
            )}
          </div>

          {/* Right Side Actions */}
          <div className="hidden lg:flex lg:items-center lg:gap-3">
            {/* Cart */}
            {user && (user.role === 'buyer' || user.role === 'farmer') && (
              <Link to="/cart" className="relative">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 rounded-full transition-colors text-text-600 hover:text-primary-600 hover:bg-primary-50"
                  aria-label={`Cart${cartCount > 0 ? ` with ${cartCount} items` : ''}`}
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                  {cartCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary-500 text-xs font-bold text-white"
                    >
                      {cartCount > 99 ? '99+' : cartCount}
                    </motion.span>
                  )}
                </motion.button>
              </Link>
            )}

            {/* User Dropdown */}
            {isAuthenticated ? (
              <UserDropdown
                user={user}
                menuItems={userMenuItems}
                scrolled={false}
                onLogout={handleLogout}
              />
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="text-text-600 hover:text-primary-600 hover:bg-primary-50">
                    Login
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button size="sm" className="bg-primary-600 hover:bg-primary-700">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg transition-colors text-text-600 hover:bg-secondary-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden fixed top-full left-0 right-0 z-50 bg-white border-t border-border-200 py-4 px-6 max-h-[calc(100vh-80px)] overflow-y-auto"
          >
            <div className="flex flex-col gap-2">
              <Link to="/" className="font-semibold text-text-900 py-3" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link to="/marketplace" className="font-semibold text-text-900 py-3" onClick={() => setMobileMenuOpen(false)}>Marketplace</Link>

              {isAuthenticated ? (
                <>
                  <div className="border-t border-border-200 pt-4 mt-2">
                    <h4 className="font-semibold text-text-900 mb-3">My Account</h4>
                    {userMenuItems.map((item) => (
                      <Link key={item.href} to={item.href} className="flex items-center gap-3 text-text-600 hover:text-primary-600 py-2" onClick={() => setMobileMenuOpen(false)}>
                        <span className="text-xl">{item.icon}</span>
                        {item.label}
                      </Link>
                    ))}
                    <Button variant="ghost" className="w-full mt-2" onClick={handleLogout}>Logout</Button>
                  </div>
                </>
              ) : (
                <div className="border-t border-border-200 pt-4 mt-2 flex flex-col gap-2">
                  <Link to="/login" className="text-text-600 hover:text-primary-600 py-2" onClick={() => setMobileMenuOpen(false)}>Login</Link>
                  <Link to="/signup" className="text-primary-600 hover:text-primary-700 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Sign Up</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function UserDropdown({ user, menuItems, onLogout }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <button
        className="flex items-center gap-2 px-3 py-2 rounded-full transition-colors bg-secondary-100 text-text-600 hover:bg-primary-50 hover:text-primary-600"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-primary-600 text-white text-sm font-medium">
          {user?.name?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || 'U'}
        </div>
        <span className="hidden sm:block text-sm font-medium">{user?.name || 'Account'}</span>
        <motion.svg
          className="h-4 w-4 transition-transform"
          animate={{ rotate: isOpen ? 180 : 0 }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </motion.svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-border-200 py-2 z-50"
            role="menu"
          >
            <div className="px-3 py-2 border-b border-border-200">
              <p className="text-sm font-semibold text-text-900">{user?.name || 'User'}</p>
              <p className="text-xs text-text-500 capitalize">{user?.role}</p>
            </div>
            <nav className="py-1">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="flex items-center gap-3 px-3 py-2 text-sm text-text-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                  onClick={() => setIsOpen(false)}
                  role="menuitem"
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="border-t border-border-200 py-1">
              <Button 
                variant="ghost" 
                className="w-full justify-start px-3 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700"
                onClick={onLogout}
              >
                <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}