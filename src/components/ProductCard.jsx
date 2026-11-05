import { motion } from 'framer-motion';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { cartApi } from '../services/api';
import toast from 'react-hot-toast';
import Button from './ui/Button';
import Card from './ui/Card';

export default function ProductCard({ product, onAddToCart }) {
  const { isAuthenticated } = useAuth();
  const [adding, setAdding] = useState(false);

  // Handle backend field mapping
  const productImage = product.images?.[0] || `https://picsum.photos/seed/${product.id}/400/300`;
  const productCategory = product.category?.name || product.category || 'Unknown';
  const isOrganic = product.is_organic || product.isOrganic || false;
  const originalPrice = product.original_price || product.originalPrice;
  const discount = product.discount || (originalPrice && product.price ? Math.round((1 - product.price / originalPrice) * 100) : 0);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      return;
    }
    setAdding(true);
    try {
      await cartApi.add(product.id, 1);
      toast.success(`${product.name} added to cart!`);
      onAddToCart?.();
    } catch (error) {
      toast.error('Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  const categoryColors = {
    grains: 'bg-primary-100 text-primary-700',
    vegetables: 'bg-accent-100 text-accent-700',
    fruits: 'bg-pink-100 text-pink-700',
    organic: 'bg-emerald-100 text-emerald-700',
  };

  return (
    <Card hover variant="elevated" className="group overflow-hidden p-0">
      <motion.div
        className="relative aspect-[4/3] overflow-hidden bg-earth-100"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <img
          src={productImage}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${categoryColors[productCategory.toLowerCase()] || 'bg-earth-100 text-earth-700'}`}>
            {productCategory}
          </span>
          {isOrganic && (
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">Organic</span>
          )}
        </div>
        {discount && (
          <div className="absolute top-3 right-3 bg-accent-500 text-white px-2.5 py-1 rounded-full text-xs font-bold">
            -{discount}%
          </div>
        )}
      </motion.div>
      <div className="p-5">
        <motion.h3
          className="font-display text-lg font-bold text-text-900 group-hover:text-primary-600 transition-colors"
          whileHover={{ x: 4 }}
        >
          {product.name}
        </motion.h3>
        <p className="mt-1 text-sm text-earth-500 line-clamp-2">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <span className="font-display text-xl font-bold text-primary-600">
              ₹{product.price.toFixed(2)}
            </span>
            {originalPrice && (
              <span className="ml-2 text-sm text-earth-400 line-through">₹{originalPrice.toFixed(2)}</span>
            )}
          </div>
          <span className="text-sm text-earth-500">/ {product.unit}</span>
        </div>
        <Button
          fullWidth
          className="mt-4"
          onClick={handleAddToCart}
          loading={adding}
          variant="primary"
        >
          Add to Cart
        </Button>
      </div>
    </Card>
  );
}