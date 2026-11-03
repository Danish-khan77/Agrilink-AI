import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '@context/AuthContext';
import { productsApi } from '@services/api';
import toast from 'react-hot-toast';
import Button from '@components/ui/Button';
import Input from '@components/ui/Input';
import Card from '@components/ui/Card';

const categories = [
  { value: 'grains', label: 'Grains & Cereals' },
  { value: 'vegetables', label: 'Fresh Vegetables' },
  { value: 'organic', label: 'Organic Produce' },
  { value: 'staples', label: 'Kitchen Staples' },
];

const units = ['kg', 'quintal', 'ton', 'piece', 'dozen', 'bag'];

export default function FarmerProducts() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const params = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'grains',
    description: '',
    price: '',
    originalPrice: '',
    unit: 'kg',
    stock: '',
    minOrder: '1',
    isOrganic: false,
    isFeatured: false,
  });
  const [formErrors, setFormErrors] = useState({});

  // Check for edit mode from URL parameter
  useEffect(() => {
    if (params.id) {
      const product = products.find(p => p.id === parseInt(params.id));
      if (product) {
        handleEdit(product);
      }
    }
  }, [params.id, products]);

  useEffect(() => {
    if (!isAuthenticated || user.role !== 'farmer') {
      navigate('/');
      return;
    }
    fetchProducts();
  }, [isAuthenticated, user, navigate]);

  const fetchProducts = async () => {
    try {
      // In real app, this would be an API call to get farmer's products
      // For now, simulate with mock data
      setProducts([
        { id: 1, name: 'Basmati Rice', category: 'grains', description: 'Premium aged basmati rice', price: 85, originalPrice: 95, unit: 'kg', stock: 500, minOrder: 5, isOrganic: false, isFeatured: true, status: 'active', orders: 23 },
        { id: 2, name: 'Organic Wheat', category: 'grains', description: 'Certified organic whole wheat', price: 42, originalPrice: 48, unit: 'kg', stock: 300, minOrder: 10, isOrganic: true, isFeatured: true, status: 'active', orders: 18 },
        { id: 3, name: 'Fresh Tomatoes', category: 'vegetables', description: 'Vine-ripened local tomatoes', price: 35, originalPrice: 40, unit: 'kg', stock: 150, minOrder: 2, isOrganic: false, isFeatured: false, status: 'low', orders: 31 },
        { id: 4, name: 'Red Onions', category: 'vegetables', description: 'Fresh red onions from Nashik', price: 28, originalPrice: 32, unit: 'kg', stock: 0, minOrder: 5, isOrganic: false, isFeatured: false, status: 'out', orders: 12 },
      ]);
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Product name is required';
    if (!formData.category) errors.category = 'Category is required';
    if (!formData.price || parseFloat(formData.price) <= 0) errors.price = 'Valid price is required';
    if (!formData.stock || parseInt(formData.stock) < 0) errors.stock = 'Valid stock quantity required';
    if (!formData.unit) errors.unit = 'Unit is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : null,
        stock: parseInt(formData.stock),
        minOrder: parseInt(formData.minOrder) || 1,
      };

      if (editingProduct) {
        // Update existing product
        toast.success('Product updated successfully!');
      } else {
        // Create new product
        toast.success('Product added successfully!');
      }
      setShowModal(false);
      resetForm();
      navigate('/farmer/products');
      fetchProducts();
    } catch (error) {
      toast.error('Failed to save product');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      description: product.description,
      price: product.price.toString(),
      originalPrice: product.originalPrice?.toString() || '',
      unit: product.unit,
      stock: product.stock.toString(),
      minOrder: product.minOrder.toString(),
      isOrganic: product.isOrganic,
      isFeatured: product.isFeatured,
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      toast.success('Product deleted!');
      fetchProducts();
    } catch (error) {
      toast.error('Failed to delete product');
    }
  };

  const resetForm = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      category: 'grains',
      description: '',
      price: '',
      originalPrice: '',
      unit: 'kg',
      stock: '',
      minOrder: '1',
      isOrganic: false,
      isFeatured: false,
    });
    setFormErrors({});
  };

  const openAddModal = () => {
    resetForm();
    setShowModal(true);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active': return <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">Active</span>;
      case 'low': return <span className="px-2 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700">Low Stock</span>;
      case 'out': return <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">Out of Stock</span>;
      default: return <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">{status}</span>;
    }
  };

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
            <h1 className="font-display text-3xl font-bold text-earth-900">My Products</h1>
            <p className="mt-1 text-earth-600">Manage your crop listings and inventory</p>
          </div>
          <Button onClick={openAddModal}>
            + Add New Product
          </Button>
        </motion.div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="card p-0 overflow-hidden"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
              >
                <div className="h-48 bg-earth-100 animate-pulse" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-earth-200 rounded w-3/4 animate-pulse" />
                  <div className="h-4 bg-earth-200 rounded w-1/2 animate-pulse" />
                  <div className="h-6 bg-earth-200 rounded w-1/3 animate-pulse" />
                </div>
              </motion.div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card text-center py-16"
          >
            <div className="text-5xl mb-4">🌱</div>
            <h2 className="font-display text-xl font-bold text-earth-900">No products yet</h2>
            <p className="mt-2 text-earth-600">Start by adding your first crop listing</p>
            <Button className="mt-4" onClick={openAddModal}>Add Your First Product</Button>
          </motion.div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {products.map((product) => (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                  className="card p-0 overflow-hidden"
                  whileHover={{ y: -4 }}
                >
                  <div className="relative aspect-[4/3] bg-earth-100 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-4xl">
                      {product.category === 'grains' && '🌾'}
                      {product.category === 'vegetables' && '🥬'}
                      {product.category === 'organic' && '🌱'}
                      {product.category === 'staples' && '🍚'}
                    </div>
                    {product.isFeatured && (
                      <span className="absolute top-2 right-2 px-2 py-1 bg-amber-500 text-white text-xs font-bold rounded">Featured</span>
                    )}
                    {product.isOrganic && (
                      <span className="absolute top-2 left-2 px-2 py-1 bg-emerald-500 text-white text-xs font-bold rounded">Organic</span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-bold text-earth-900 truncate">{product.name}</h3>
                    <p className="mt-1 text-xs text-earth-500 capitalize">{product.category}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div>
                        <span className="font-display text-lg font-bold text-primary-600">₹{product.price}</span>
                        {product.originalPrice && (
                          <span className="ml-2 text-sm text-earth-400 line-through">₹{product.originalPrice}</span>
                        )}
                        <span className="text-sm text-earth-500">/ {product.unit}</span>
                      </div>
                      {getStatusBadge(product.status)}
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-earth-500">
                      <span>Stock: {product.stock} {product.unit}</span>
                      <span>Orders: {product.orders}</span>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="flex-1"
                      >
                        <Button variant="secondary" size="sm" className="flex-1">Edit</Button>
                      </button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="flex-1 text-red-600 hover:bg-red-50"
                        onClick={() => handleDelete(product.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            {/* Add/Edit Modal */}
            <AnimatePresence>
              {showModal && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto"
                  onClick={() => { setShowModal(false); resetForm(); }}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="w-full max-w-2xl bg-white rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto"
                    onClick={e => e.stopPropagation()}
                  >
                    <div className="sticky top-0 bg-white border-b border-earth-200 p-4 flex items-center justify-between">
                      <h3 className="font-display text-xl font-bold text-earth-900">
                        {editingProduct ? 'Edit Product' : 'Add New Product'}
                      </h3>
                      <button
                        onClick={() => { setShowModal(false); resetForm(); }}
                        className="text-earth-400 hover:text-earth-600 text-2xl leading-none"
                      >
                        ×
                      </button>
                    </div>
                    <form onSubmit={handleSubmit} className="p-4 space-y-4">
                      <Input
                        label="Product Name"
                        name="name"
                        value={formData.name}
                        onChange={e => setFormData(p => ({ ...p, [e.target.name]: e.target.value }))}
                        error={formErrors.name}
                        placeholder="e.g., Premium Basmati Rice"
                        required
                      />
                      <div>
                        <label className="block text-sm font-semibold text-earth-800 mb-2">Category *</label>
                        <select
                          value={formData.category}
                          onChange={e => setFormData(p => ({ ...p, category: e.target.value }))}
                          className="input-field"
                          required
                        >
                          {categories.map(c => (
                            <option key={c.value} value={c.value}>{c.label}</option>
                          ))}
                        </select>
                        {formErrors.category && <p className="mt-1.5 text-sm text-red-600">{formErrors.category}</p>}
                      </div>
                      <Input
                        label="Description"
                        name="description"
                        value={formData.description}
                        onChange={e => setFormData(p => ({ ...p, [e.target.name]: e.target.value }))}
                        placeholder="Describe your product quality, variety, etc."
                        required
                        as="textarea"
                        rows={3}
                      />
                      <div className="grid gap-4 md:grid-cols-3">
                        <Input
                          label="Price (₹)"
                          name="price"
                          type="number"
                          step="0.01"
                          min="0"
                          value={formData.price}
                          onChange={e => setFormData(p => ({ ...p, [e.target.name]: e.target.value }))}
                          error={formErrors.price}
                          placeholder="85"
                          required
                        />
                        <Input
                          label="Original Price (₹)"
                          name="originalPrice"
                          type="number"
                          step="0.01"
                          min="0"
                          value={formData.originalPrice}
                          onChange={e => setFormData(p => ({ ...p, [e.target.name]: e.target.value }))}
                          placeholder="95"
                        />
                        <div>
                          <label className="block text-sm font-semibold text-earth-800 mb-2">Unit *</label>
                          <select
                            value={formData.unit}
                            onChange={e => setFormData(p => ({ ...p, unit: e.target.value }))}
                            className="input-field"
                            required
                          >
                            {units.map(u => (
                              <option key={u} value={u}>{u}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <Input
                          label="Stock Quantity"
                          name="stock"
                          type="number"
                          min="0"
                          value={formData.stock}
                          onChange={e => setFormData(p => ({ ...p, [e.target.name]: e.target.value }))}
                          error={formErrors.stock}
                          placeholder="500"
                          required
                        />
                        <Input
                          label="Min Order Qty"
                          name="minOrder"
                          type="number"
                          min="1"
                          value={formData.minOrder}
                          onChange={e => setFormData(p => ({ ...p, [e.target.name]: e.target.value }))}
                          placeholder="1"
                        />
                      </div>
                      <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.isOrganic}
                            onChange={e => setFormData(p => ({ ...p, isOrganic: e.target.checked }))}
                            className="h-4 w-4 rounded border-earth-300 text-primary-600 focus:ring-primary-500"
                          />
                          <span className="text-sm text-earth-700">Certified Organic</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.isFeatured}
                            onChange={e => setFormData(p => ({ ...p, isFeatured: e.target.checked }))}
                            className="h-4 w-4 rounded border-earth-300 text-primary-600 focus:ring-primary-500"
                          />
                          <span className="text-sm text-earth-700">Featured Product</span>
                        </label>
                      </div>
                      <div className="flex gap-3 pt-4 border-t border-earth-200">
                        <Button variant="secondary" type="button" className="flex-1" onClick={() => { setShowModal(false); resetForm(); }}>
                          Cancel
                        </Button>
                        <Button type="submit" className="flex-1">
                          {editingProduct ? 'Update Product' : 'Add Product'}
                        </Button>
                      </div>
                    </form>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </div>
  );
}