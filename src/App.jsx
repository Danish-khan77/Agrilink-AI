import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Registration from './pages/Registration';
import Marketplace from './pages/Marketplace';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import HowItWorks from './pages/HowItWorks';
import About from './pages/About';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import CookiePolicy from './pages/CookiePolicy';
import Contact from './pages/Contact';
import HelpCenter from './pages/HelpCenter';
import FAQs from './pages/FAQs';
import BuyerOrders from './pages/buyer/Orders';
import FarmerDashboard from './pages/farmer/Dashboard';
import AdminDashboard from './pages/admin/Dashboard';
import FarmerProducts from './pages/farmer/Products';
import FarmerOrders from './pages/farmer/Orders';
import FarmLocation from './pages/farmer/FarmLocation';
import LogisticsDashboard from './pages/logistics/Dashboard';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute, RoleRoute } from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <div className="min-w-0 flex-1 pt-20 lg:pt-16">
          <main style={{ minHeight: '100vh', width: '100%' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/registration" element={<Registration />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/help" element={<HelpCenter />} />
              <Route path="/faqs" element={<FAQs />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/cookies" element={<CookiePolicy />} />
              <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/orders" element={<RoleRoute role="buyer"><BuyerOrders /></RoleRoute>} />
              <Route path="/farmer/dashboard" element={<RoleRoute role="farmer"><FarmerDashboard /></RoleRoute>} />
              <Route path="/farmer/products" element={<RoleRoute role="farmer"><FarmerProducts /></RoleRoute>} />
              <Route path="/farmer/orders" element={<RoleRoute role="farmer"><FarmerOrders /></RoleRoute>} />
              <Route path="/farmer/products/new" element={<RoleRoute role="farmer"><FarmerProducts /></RoleRoute>} />
              <Route path="/farmer/products/edit/:id" element={<RoleRoute role="farmer"><FarmerProducts /></RoleRoute>} />
              <Route path="/farmer/farm-location" element={<RoleRoute role="farmer"><FarmLocation /></RoleRoute>} />
              <Route path="/admin/dashboard" element={<RoleRoute role="admin"><AdminDashboard /></RoleRoute>} />
              <Route path="/logistics/dashboard" element={<RoleRoute role="logistics"><LogisticsDashboard /></RoleRoute>} />
              <Route path="/logistics/assigned" element={<RoleRoute role="logistics"><LogisticsDashboard /></RoleRoute>} />
            </Routes>
          </main>
          <Footer />
        </div>
        <Toaster position="top-right" toastOptions={{ duration: 4000, style: { background: '#153F2C', color: '#fff' }, success: { iconTheme: { primary: '#B8EF73', secondary: '#153F2C' }, style: { background: '#153F2C', color: '#fff' } }, error: { iconTheme: { primary: '#EF4444', secondary: '#fff' }, style: { background: '#153F2C', color: '#fff' } } }} />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;