import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function Registration() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    // Step 2: Farm Details
    farmName: '',
    farmAddress: '',
    farmSize: '',
    crops: '',
    certifications: '',
    // Step 3: Banking
    bankName: '',
    accountNumber: '',
    ifscCode: '',
    panNumber: '',
    gstNumber: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateStep = () => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = 'Full name is required';
      if (!formData.email) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
      if (!formData.phone) newErrors.phone = 'Phone number is required';
      else if (!/^[6-9]\d{9}$/.test(formData.phone)) newErrors.phone = 'Enter valid 10-digit Indian mobile number';
      if (!formData.password) newErrors.password = 'Password is required';
      else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    } else if (step === 2) {
      if (!formData.farmName.trim()) newErrors.farmName = 'Farm name is required';
      if (!formData.farmAddress.trim()) newErrors.farmAddress = 'Farm address is required';
      if (!formData.farmSize) newErrors.farmSize = 'Farm size is required';
      if (!formData.crops.trim()) newErrors.crops = 'Primary crops are required';
    } else if (step === 3) {
      if (!formData.bankName.trim()) newErrors.bankName = 'Bank name is required';
      if (!formData.accountNumber) newErrors.accountNumber = 'Account number is required';
      if (!formData.ifscCode) newErrors.ifscCode = 'IFSC code is required';
      else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(formData.ifscCode)) newErrors.ifscCode = 'Invalid IFSC code format';
      if (!formData.panNumber) newErrors.panNumber = 'PAN number is required';
      else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.panNumber)) newErrors.panNumber = 'Invalid PAN format';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    if (step < 3) {
      setStep(prev => prev + 1);
      return;
    }

    setLoading(true);
    try {
      const result = await register({
        user_data: {
          full_name: formData.name.trim(),
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          role: 'farmer',
        },
        farmer_data: {
          farm_name: formData.farmName.trim(),
          farm_address: formData.farmAddress.trim(),
          farm_size_acres: formData.farmSize,
          crops: formData.crops.split(',').map(c => c.trim()).filter(Boolean),
          certifications: formData.certifications.split(',').map(c => c.trim()).filter(Boolean),
          bank_name: formData.bankName.trim(),
          account_number: formData.accountNumber,
          ifsc_code: formData.ifscCode.toUpperCase(),
          pan_number: formData.panNumber.toUpperCase(),
          gst_number: formData.gstNumber?.toUpperCase() || '',
        },
      });
      if (result.success) {
        toast.success('Farmer registration successful! Welcome to AgriLink AI.');
        navigate('/farmer/dashboard');
      } else {
        toast.error(result.error || 'Registration failed. Please try again.');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const steps = [
    { num: 1, title: 'Basic Info', desc: 'Your personal details' },
    { num: 2, title: 'Farm Details', desc: 'About your farm' },
    { num: 3, title: 'Banking', desc: 'Payment information' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-earth-50 px-4 pt-20 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 font-display text-3xl font-bold tracking-tight text-earth-900 mb-6">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary-500 text-xl text-white">🌱</span>
            AgriLink<span className="text-primary-500">AI</span>
          </Link>
          <h1 className="font-display text-3xl font-bold text-earth-900">Farmer Registration</h1>
          <p className="mt-2 text-earth-600">Join our network of 2500+ verified farmers</p>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between">
            {steps.map((s, index) => (
              <motion.div
                key={s.num}
                className="flex flex-col items-center relative flex-1"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className={`relative flex h-12 w-12 items-center justify-center rounded-full font-display text-xl font-bold ${
                    index + 1 < step ? 'bg-primary-500 text-white' :
                    index + 1 === step ? 'bg-primary-500 text-white ring-4 ring-primary-500/20' :
                    'bg-earth-200 text-earth-400'
                  }`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1, type: 'spring' }}
                >
                  {index + 1 < step ? (
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  ) : s.num}
                </motion.div>
                <div className="mt-2 text-center">
                  <p className={`font-semibold text-sm ${index + 1 <= step ? 'text-earth-900' : 'text-earth-500'}`}>{s.title}</p>
                  <p className="text-xs text-earth-500">{s.desc}</p>
                </div>
                {index < steps.length - 1 && (
                  <motion.div
                    className="absolute top-6 left-1/2 w-full h-0.5 -translate-x-1/2 -translate-y-1/2"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: index + 1 < step ? 1 : 0 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  >
                    <div className="h-full bg-gradient-to-r from-primary-400 to-primary-600" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-5">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="font-display text-lg font-bold text-earth-900 mb-4">Personal Information</h3>
                <Input label="Full Name" name="name" value={formData.name} onChange={handleChange} onBlur={validateStep} error={errors.name} placeholder="John Doe" required autoComplete="name" />
                <Input label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} onBlur={validateStep} error={errors.email} placeholder="you@example.com" required autoComplete="email" />
                <Input label="Phone Number" name="phone" type="tel" value={formData.phone} onChange={handleChange} onBlur={validateStep} error={errors.phone} placeholder="9876543210" required autoComplete="tel" />
                <Input label="Password" name="password" type="password" value={formData.password} onChange={handleChange} onBlur={validateStep} error={errors.password} placeholder="••••••••" required autoComplete="new-password" />
                <Input label="Confirm Password" name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange} onBlur={validateStep} error={errors.confirmPassword} placeholder="••••••••" required autoComplete="new-password" />
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="font-display text-lg font-bold text-earth-900 mb-4">Farm Details</h3>
                <Input label="Farm Name" name="farmName" value={formData.farmName} onChange={handleChange} onBlur={validateStep} error={errors.farmName} placeholder="Green Valley Farm" required />
                <Input label="Farm Address" name="farmAddress" value={formData.farmAddress} onChange={handleChange} onBlur={validateStep} error={errors.farmAddress} placeholder="Village, District, State, PIN" required />
                <Input label="Farm Size (acres)" name="farmSize" type="number" value={formData.farmSize} onChange={handleChange} onBlur={validateStep} error={errors.farmSize} placeholder="10" required />
                <Input label="Primary Crops" name="crops" value={formData.crops} onChange={handleChange} onBlur={validateStep} error={errors.crops} placeholder="Rice, Wheat, Barley, Potato" required />
                <Input label="Certifications (Optional)" name="certifications" value={formData.certifications} onChange={handleChange} placeholder="Organic, Fair Trade, ISO" />
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="font-display text-lg font-bold text-earth-900 mb-4">Banking Information</h3>
                <p className="text-sm text-earth-600 mb-4">For direct payments to your account</p>
                <Input label="Bank Name" name="bankName" value={formData.bankName} onChange={handleChange} onBlur={validateStep} error={errors.bankName} placeholder="State Bank of India" required />
                <Input label="Account Number" name="accountNumber" value={formData.accountNumber} onChange={handleChange} onBlur={validateStep} error={errors.accountNumber} placeholder="123456789012" required />
                <Input label="IFSC Code" name="ifscCode" value={formData.ifscCode} onChange={handleChange} onBlur={validateStep} error={errors.ifscCode} placeholder="SBIN0001234" required />
                <Input label="PAN Number" name="panNumber" value={formData.panNumber} onChange={handleChange} onBlur={validateStep} error={errors.panNumber} placeholder="ABCDE1234F" required />
                <Input label="GST Number (Optional)" name="gstNumber" value={formData.gstNumber} onChange={handleChange} placeholder="29ABCDE1234F1Z5" />
              </motion.div>
            )}

            <div className="flex justify-between pt-4">
              {step > 1 && (
                <Button type="button" variant="secondary" onClick={() => setStep(prev => prev - 1)}>
                  ← Back
                </Button>
              )}
              {step < 3 ? (
                <Button type="submit" className="ml-auto">Next →</Button>
              ) : (
                <Button type="submit" loading={loading} className="ml-auto">
                  Complete Registration
                </Button>
              )}
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-earth-600">
            Already registered?{' '}
            <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-700">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}