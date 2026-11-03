import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const crops = [
  {
    name: 'Fresh Rice',
    description: 'Premium basmati & sona masuri',
    specs: 'Chemical-free • Direct from farm',
    image: 'https://images.unsplash.com/photo-1586201375761-83865011e358?w=800&q=80&auto=format&fit=crop',
    link: '/marketplace?category=rice',
    badge: 'Staple',
  },
  {
    name: 'Fresh Wheat',
    description: 'Whole wheat & multigrain flour',
    specs: 'Stone-ground • No preservatives',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=80&auto=format&fit=crop',
    link: '/marketplace?category=wheat',
    badge: 'Staple',
  },
  {
    name: 'Fresh Potatoes',
    description: 'Farm-fresh table & seed potatoes',
    specs: 'Chemical-free • Cold stored',
    image: 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=800&q=80&auto=format&fit=crop',
    link: '/marketplace?category=potato',
    badge: 'Vegetable',
  },
  {
    name: 'Fresh Tomatoes',
    description: 'Vine-ripened cherry & beefsteak',
    specs: 'Pesticide-free • Vine ripened',
    image: 'https://images.unsplash.com/photo-1546470427-e518b2e1a4c3?w=800&q=80&auto=format&fit=crop',
    link: '/marketplace?category=tomato',
    badge: 'Vegetable',
  },
  {
    name: 'Fresh Onions',
    description: 'Red, white & yellow onions',
    specs: 'Sun-dried • Long shelf life',
    image: 'https://images.unsplash.com/photo-1618512459972-a4c9b6ce9560?w=800&q=80&auto=format&fit=crop',
    link: '/marketplace?category=onion',
    badge: 'Vegetable',
  },
  {
    name: 'Leafy Greens',
    description: 'Spinach, methi, coriander, mint',
    specs: 'Harvested daily • Pesticide-free',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=800&q=80&auto=format&fit=crop',
    link: '/marketplace?category=greens',
    badge: 'Greens',
  },
];

export default function ProductShowcase() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <motion.span
            className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-700 border border-primary-200"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <span className="relative flex h-2 w-2">
              <motion.span className="absolute inset-0 rounded-full bg-primary-400" animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
              <span className="relative rounded-full bg-primary-400 h-2 w-2" />
            </span>
            Our Fresh Produce
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 font-display text-4xl font-bold tracking-tight text-text-900 md:text-5xl"
          >
            Fresh from Farm to Your Table
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 max-w-2xl mx-auto text-lg text-text-600 leading-relaxed"
          >
            Chemical-free, pesticide-free vegetables & crops delivered straight from our farmer partners.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {crops.map((crop, index) => (
            <motion.article
              key={crop.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card group relative overflow-hidden"
              whileHover={{ y: -8, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)' }}
            >
              <Link to={crop.link}>
                <motion.div
                  className="relative aspect-[4/3] overflow-hidden bg-background-100"
                  whileHover={{ scale: 1.02 }}
                >
                  <img
                    src={crop.image}
                    alt={crop.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-primary-100 text-primary-700">
                      {crop.badge}
                    </span>
                  </div>
                </motion.div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-text-900 group-hover:text-primary-900 transition-colors">
                    {crop.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-primary-600 uppercase tracking-wide">
                    {crop.description}
                  </p>
                  <p className="mt-2 text-xs text-text-500">{crop.specs}</p>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Link to="/marketplace" className="btn-secondary group">
            View All Produce
            <motion.svg className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></motion.svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}