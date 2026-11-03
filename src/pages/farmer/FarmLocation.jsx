import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { usersApi } from '../../services/api';
import toast from 'react-hot-toast';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';

export default function FarmLocation() {
  const { user, isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [farmData, setFarmData] = useState({
    farm_name: '',
    farm_address: '',
    farm_size_acres: '',
    crops: [],
    certifications: [],
    bank_name: '',
    account_number: '',
    ifsc_code: '',
    pan_number: '',
    gst_number: '',
  });

  useEffect(() => {
    if (isAuthenticated && user?.role === 'farmer') {
      fetchFarmProfile();
    }
  }, [isAuthenticated, user]);

  const fetchFarmProfile = async () => {
    try {
      const response = await usersApi.getFarmerProfile();
      const data = response.data;
      setFarmData({
        farm_name: data.farm_name || '',
        farm_address: data.farm_address || '',
        farm_size_acres: data.farm_size_acres || '',
        crops: data.crops || [],
        certifications: data.certifications || [],
        bank_name: data.bank_name || '',
        account_number: data.account_number || '',
        ifsc_code: data.ifsc_code || '',
        pan_number: data.pan_number || '',
        gst_number: data.gst_number || '',
      });
    } catch (error) {
      console.error('Failed to fetch farm profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'crops' || name === 'certifications') {
      setFarmData(prev => ({
        ...prev,
        [name]: value.split(',').map(c => c.trim()).filter(Boolean),
      }));
    } else {
      setFarmData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await usersApi.updateFarmerProfile(farmData);
      toast.success('Farm location updated successfully!');
    } catch (error) {
      toast.error('Failed to update farm location');
    } finally {
      setSaving(false);
    }
  };

  if (!isAuthenticated || user?.role !== 'farmer') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-earth-50 px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="text-6xl mb-4">🚫</div>
          <h1 className="font-display text-3xl font-bold text-earth-900">Access Denied</h1>
          <p className="mt-2 text-earth-600">Only farmers can access farm location management</p>
        </motion.div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-earth-50 pt-20 pb-8">
        <div className="mx-auto max-w-3xl px-6">
          <div className="space-y-6">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="card p-6"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
              >
                <div className="h-6 bg-earth-200 rounded w-1/4 animate-pulse mb-4" />
                <div className="space-y-3">
                  <div className="h-4 bg-earth-200 rounded w-full animate-pulse" />
                  <div className="h-4 bg-earth-200 rounded w-3/4 animate-pulse" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-earth-50 pt-20 pb-8">
      <div className="mx-auto max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-display text-3xl font-bold text-earth-900">Farm Location & Details</h1>
          <p className="mt-2 text-earth-600">
            Manage your farm location and details. This information is only visible to logistics partners 
            when they are assigned to pick up your products.
          </p>
        </motion.div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="border-b border-earth-200 pb-6">
              <h2 className="font-display text-xl font-bold text-earth-900 mb-4 flex items-center gap-2">
                <span className="text-2xl">📍</span>
                Farm Location
              </h2>
              <p className="text-sm text-earth-500 mb-4">
                This address will be shared with logistics partners only when they are assigned to pick up your orders.
              </p>
              <Input
                label="Farm Name"
                name="farm_name"
                value={farmData.farm_name}
                onChange={handleChange}
                placeholder="Green Valley Farm"
                required
              />
              <Input
                label="Farm Address (Full Address)"
                name="farm_address"
                value={farmData.farm_address}
                onChange={handleChange}
                placeholder="Village, District, State, PIN"
                required
              />
              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  label="Farm Size (acres)"
                  name="farm_size_acres"
                  type="number"
                  step="0.1"
                  value={farmData.farm_size_acres}
                  onChange={handleChange}
                  placeholder="10.5"
                  required
                />
                <Input
                  label="Primary Crops (comma separated)"
                  name="crops"
                  value={farmData.crops.join(', ')}
                  onChange={handleChange}
                  placeholder="Rice, Wheat, Barley"
                />
              </div>
              <Input
                label="Certifications (Optional, comma separated)"
                name="certifications"
                value={farmData.certifications.join(', ')}
                onChange={handleChange}
                placeholder="Organic, Fair Trade, ISO"
              />
            </div>

            <div className="border-b border-earth-200 pb-6">
              <h2 className="font-display text-xl font-bold text-earth-900 mb-4 flex items-center gap-2">
                <span className="text-2xl">🏦</span>
                Banking Information
              </h2>
              <p className="text-sm text-earth-500 mb-4">
                For direct payments to your account when products are sold.
              </p>
              <Input
                label="Bank Name"
                name="bank_name"
                value={farmData.bank_name}
                onChange={handleChange}
                placeholder="State Bank of India"
              />
              <Input
                label="Account Number"
                name="account_number"
                value={farmData.account_number}
                onChange={handleChange}
                placeholder="123456789012"
              />
              <Input
                label="IFSC Code"
                name="ifsc_code"
                value={farmData.ifsc_code}
                onChange={handleChange}
                placeholder="SBIN0001234"
              />
              <Input
                label="PAN Number"
                name="pan_number"
                value={farmData.pan_number}
                onChange={handleChange}
                placeholder="ABCDE1234F"
              />
              <Input
                label="GST Number (Optional)"
                name="gst_number"
                value={farmData.gst_number}
                onChange={handleChange}
                placeholder="29ABCDE1234F1Z5"
              />
            </div>

            <div className="bg-primary-50 border border-primary-200 rounded-xl p-4">
              <h3 className="font-semibold text-primary-800 mb-2 flex items-center gap-2">
                <span>🔒</span> Privacy Note
              </h3>
              <p className="text-sm text-primary-700">
                Your farm location and banking details are <strong>never publicly visible</strong>. 
                They are only shared with assigned logistics partners when they are picking up your products for delivery.
              </p>
            </div>

            <Button type="submit" fullWidth loading={saving} className="pt-4">
              Save Farm Details
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}