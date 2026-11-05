import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { productsApi } from '../services/api';
import ProductCard from '../components/ProductCard';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import toast from 'react-hot-toast';

const categories = [
  { id: 'all', label: 'All Products', icon: '📦' },
  { id: 'grains', label: 'Grains', icon: '🌾' },
  { id: 'vegetables', label: 'Vegetables', icon: '🥬' },
  { id: 'organic', label: 'Organic', icon: '🌱' },
];

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
];

export default function Marketplace() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [organicOnly, setOrganicOnly] = useState(searchParams.get('organic') === 'true');
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    const params = new URLSearchParams();
    if (category !== 'all') params.set('category', category);
    if (search) params.set('search', search);
    if (sort !== 'newest') params.set('sort', sort);
    if (organicOnly) params.set('organic', 'true');
    setSearchParams(params, { replace: true });
  }, [category, search, sort, organicOnly, setSearchParams]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = { category, search, sort, organic: organicOnly };
        const response = await productsApi.getAll(params);
        // Transform backend response to frontend format
        const transformedProducts = (response.data || []).map(product => ({
          ...product,
          image: product.images?.[0],
          category: product.category?.name || product.category,
          isOrganic: product.is_organic,
          originalPrice: product.original_price,
          discount: product.original_price && product.price ? Math.round((1 - product.price / product.original_price) * 100) : 0
        }));
        setProducts(transformedProducts);
      } catch (error) {
        toast.error('Failed to load products');
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category, search, sort, organicOnly]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(e.target.search.value);
  };

  return (
    <div className="min-h-screen bg-earth-50 pt-20">
      <section className="bg-white border-b border-earth-200 py-8">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="font-display text-4xl font-bold text-earth-900">Marketplace</h1>
            <p className="mt-2 text-earth-600">Fresh produce directly from farmers to your table</p>
          </motion.div>

          <form onSubmit={handleSearch} className="relative max-w-md">
            <Input
              name="search"
              placeholder="Search products... (e.g., basmati rice, organic tomato)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pr-12"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-earth-400 hover:text-primary-600">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
          </form>
        </div>
      </section>

      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex flex-wrap gap-2" role="tablist">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={category === cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    category === cat.id
                      ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                      : 'bg-white text-earth-600 hover:bg-primary-50 hover:text-primary-600 border border-earth-200'
                  }`}
                >
                  <span className="flex items-center gap-1.5">{cat.icon} {cat.label}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={organicOnly}
                  onChange={(e) => setOrganicOnly(e.target.checked)}
                  className="h-4 w-4 rounded border-earth-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm font-medium text-earth-700">Organic Only</span>
              </label>

              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="appearance-none bg-white border border-earth-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-earth-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="h-4 w-4 text-earth-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>

              <div className="flex border border-earth-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-primary-500 text-white' : 'text-earth-400 hover:text-earth-600'}`}
                  aria-label="Grid view"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-primary-500 text-white' : 'text-earth-400 hover:text-earth-600'}`}
                  aria-label="List view"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                </button>
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : ''}`}
              >
                {[...Array(8)].map((_, i) => (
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
              </motion.div>
            ) : (
              <motion.div
                key="products"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}
              >
                {products.length === 0 ? (
                  <div className="col-span-full text-center py-16">
                    <motion.div
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      className="text-6xl mb-4"
                    >
                      🔍
                    </motion.div>
                    <h3 className="font-display text-xl font-bold text-earth-900">No products found</h3>
                    <p className="mt-2 text-earth-600">Try adjusting your filters or search terms</p>
                  </div>
                ) : (
                  products.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {products.length > 0 && !loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-10 flex justify-center"
            >
              <Button variant="secondary" size="lg">Load More Products</Button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}