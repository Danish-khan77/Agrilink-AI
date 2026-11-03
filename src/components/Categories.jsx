import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';

const categories = [
  { id: 'grains', name: 'Grains & Cereals', description: 'Premium rice, wheat, barley, millets & more', image: 'https://images.unsplash.com/photo-1586201375761-83865011e358?w=600&q=80&auto=format&fit=crop', products: 45, color: 'from-amber-400 to-amber-600', icon: '🌾' },
  { id: 'vegetables', name: 'Fresh Vegetables', description: 'Potato, tomato, onion, ginger, garlic & seasonal produce', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80&auto=format&fit=crop', products: 38, color: 'from-emerald-400 to-emerald-600', icon: '🥬' },
  { id: 'organic', name: 'Organic Produce', description: 'Certified organic grains & vegetables', image: 'https://images.unsplash.com/photo-1618897996318-5a901fa6ca71?w=600&q=80&auto=format&fit=crop', products: 28, color: 'from-emerald-400 to-emerald-600', icon: '🌱' },
  { id: 'staples', name: 'Kitchen Staples', description: 'Flours, pulses, spices & everyday essentials', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80&auto=format&fit=crop', products: 32, color: 'from-orange-400 to-orange-600', icon: '🍚' },
];

export default function Categories() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide">Shop by Category</p>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-text-900 md:text-5xl">
            Fresh Categories for Every Kitchen
          </h2>
          <p className="mt-4 text-lg text-earth-600">
            Handpicked from trusted farmers across India. Quality you can taste.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-2xl bg-earth-100"
            >
              <Link to={`/marketplace?category=${category.id}`}>
                <motion.div
                  className="absolute inset-0"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-56 object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent ${category.color}`} />
                </motion.div>

                <div className="relative z-10 p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-3xl">{category.icon}</span>
                    <h3 className="font-display text-xl font-bold text-text-900">{category.name}</h3>
                  </div>
                  <p className="mt-1 text-sm text-earth-500 line-clamp-2">{category.description}</p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm font-medium text-primary-600">{category.products} products</span>
                    <motion.span
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-1 text-sm font-semibold text-white"
                    >
                      Explore
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </motion.span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}