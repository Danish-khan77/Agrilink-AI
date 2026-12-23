import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'buyer',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    else if (formData.name.trim().length < 2) newErrors.name = 'Name must be at least 2 characters';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (formData.phone && !/^[6-9]\d{9}$/.test(formData.phone)) newErrors.phone = 'Enter valid 10-digit Indian mobile number';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    else if (!/[A-Z]/.test(formData.password)) newErrors.password = 'Password must contain at least one uppercase letter';
    else if (!/[a-z]/.test(formData.password)) newErrors.password = 'Password must contain at least one lowercase letter';
    else if (!/[0-9]/.test(formData.password)) newErrors.password = 'Password must contain at least one number';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const result = await signup({
        full_name: formData.name.trim(),
        email: formData.email,
        phone: formData.phone || undefined,
        password: formData.password,
        role: formData.role,
      });
      if (result.success) {
        toast.success('Account created successfully!');
        // Redirect based on role
        const role = result.user?.role;
        if (role === 'admin') navigate('/admin/dashboard');
        else if (role === 'farmer') navigate('/farmer/dashboard');
        else if (role === 'logistics') navigate('/logistics/dashboard');
        else navigate('/marketplace');
      } else {
        toast.error(result.error || 'Signup failed. Please try again.');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const passwordStrength = () => {
    let strength = 0;
    if (formData.password.length >= 8) strength++;
    if (/[A-Z]/.test(formData.password)) strength++;
    if (/[a-z]/.test(formData.password)) strength++;
    if (/[0-9]/.test(formData.password)) strength++;
    if (/[^A-Za-z0-9]/.test(formData.password)) strength++;
    return strength;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-earth-50 via-white to-earth-50 px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Back Link */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-text-500 hover:text-text-700 mb-8 transition-colors"
          onClick={(e) => { e.preventDefault(); navigate('/'); }}
        >
          <motion.svg 
            whileHover={{ x: -4 }} 
            className="h-5 w-5" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </motion.svg>
          Back to Home
        </Link>

        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 font-display text-3xl font-bold tracking-tight text-text-900 mb-6">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-xl text-white">
              🌱
            </span>
            AgriLink<span className="text-primary-500">AI</span>
          </Link>
          <h1 className="font-display text-3xl font-bold text-text-900">Create Your Account</h1>
          <p className="mt-2 text-text-600">Join thousands of farmers and buyers</p>
        </div>

        <div className="card bg-white/90 backdrop-blur-sm shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Full Name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              onBlur={validate}
              error={errors.name}
              placeholder="John Doe"
              required
              autoComplete="name"
              leftIcon={<motion.svg className="h-5 w-5 text-text-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></motion.svg>}
            />

            <Input
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={validate}
              error={errors.email}
              placeholder="you@example.com"
              required
              autoComplete="email"
              leftIcon={<motion.svg className="h-5 w-5 text-text-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></motion.svg>}
            />

            <Input
              label="Phone Number (Optional)"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              onBlur={validate}
              error={errors.phone}
              placeholder="9876543210"
              autoComplete="tel"
              leftIcon={<motion.svg className="h-5 w-5 text-text-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></motion.svg>}
            />

            <div className="relative">
              <Input
                label="Password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
                onBlur={validate}
                error={errors.password}
                placeholder="••••••••"
                required
                autoComplete="new-password"
                leftIcon={<motion.svg className="h-5 w-5 text-text-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></motion.svg>}
              />
              <button
                type="button"
                className="absolute right-4 top-[38px] text-text-400 hover:text-text-600 transition-colors"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>

            {formData.password && (
              <div className="space-y-2">
                <div className="flex gap-1" role="progressbar" aria-valuenow={passwordStrength()} aria-valuemin={0} aria-valuemax={5}>
                  {[1, 2, 3, 4, 5].map((level) => (
                    <motion.div
                      key={level}
                      className={`h-1.5 flex-1 rounded-full transition-colors ${
                        level <= passwordStrength()
                          ? level <= 2 ? 'bg-red-500' : level <= 4 ? 'bg-amber-500' : 'bg-primary-500'
                          : 'bg-border-200'
                      }`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: level <= passwordStrength() ? 1 : 0 }}
                      transition={{ duration: 0.3, delay: level * 0.05 }}
                    />
                  ))}
                </div>
                <p className="text-xs text-text-500">
                  {['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'][passwordStrength() - 1] || 'Enter password'}
                </p>
              </div>
            )}

            <Input
              label="Confirm Password"
              name="confirmPassword"
              type={showPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={validate}
              error={errors.confirmPassword}
              placeholder="••••••••"
              required
              autoComplete="new-password"
              leftIcon={<motion.svg className="h-5 w-5 text-text-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></motion.svg>}
            />

            <div>
              <label className="block text-sm font-semibold text-text-800 mb-2">I am a *</label>
              <div className="grid grid-cols-3 gap-3">
                {['buyer', 'farmer', 'logistics'].map((role) => (
                  <label
                    key={role}
                    className={`relative cursor-pointer rounded-xl border-2 p-4 text-center transition-all ${
                      formData.role === role
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-border-200 hover:border-primary-300'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={role}
                      checked={formData.role === role}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <div className="text-3xl mb-2">
                      {role === 'buyer' && '🛒'}
                      {role === 'farmer' && '🌾'}
                      {role === 'logistics' && '🚚'}
                    </div>
                    <span className="font-medium capitalize text-text-700">{role}</span>
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-400 to-primary-600 rounded-b-xl"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: formData.role === role ? 1 : 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="terms"
                required
                className="mt-1 h-4 w-4 rounded border-border-300 text-primary-600 focus:ring-primary-500"
              />
              <label htmlFor="terms" className="text-sm text-text-600">
                I agree to the{' '}
                <Link to="/terms" className="text-primary-600 hover:underline">Terms of Service</Link>{' '}
                and{' '}
                <Link to="/privacy" className="text-primary-600 hover:underline">Privacy Policy</Link>
              </label>
            </div>

            <Button type="submit" fullWidth loading={loading} className="mt-2" style={{ background: 'linear-gradient(135deg, #43A047, #1B5E20)' }}>
              Create Account
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-text-600">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-700">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}