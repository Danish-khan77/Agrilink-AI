import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const products = [
  {
    name: 'CropTab™ NPK',
    description: 'PERFECT FOR COMPLETE NUTRIENT REPLACEMENT',
    specs: '0.13KG / 1.3 KG • shelf life – 2 years • x 10/100 tablets',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80&auto=format&fit=crop',
    link: '/products/croptab',
    badge: 'Flagship',
  },
  {
    name: 'NutriPeak™ Base',
    description: 'PERFECT FOR CROPS DEMANDING MICRONUTRIENTS',
    specs: '0.13KG / 1.3 KG • shelf life – 2 years • x 10/100 tablets',
    image: 'https://images.unsplash.com/photo-1593090997227-b5f2a1e5b4c1?w=600&q=80&auto=format&fit=crop',
    link: '/products/nutripeak',
    badge: 'Micronutrients',
  },
  {
    name: 'CropTab™ K',
    description: 'PERFECT FOR POTASSIUM-DEMANDING CROPS',
    specs: '0.13KG / 1.3 KG • shelf life – 2 years • x 10/100 tablets',
    image: 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=600&q=80&auto=format&fit=crop',
    link: '/products/croptab-k',
    badge: 'Potassium',
  },
  {
    name: 'CropTab™ N',
    description: 'PERFECT FOR NITROGEN-RESPONSIVE CROPS',
    specs: '0.13KG / 1.3 KG • shelf life – 2 years • x 10/100 tablets',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&q=80&auto=format&fit=crop',
    link: '/products/croptab-n',
    badge: 'Nitrogen',
  },
  {
    name: 'CropTab™ P',
    description: 'PERFECT FOR ROOT & EARLY SEASON DEVELOPMENT',
    specs: '0.13KG / 1.3 KG • shelf life – 2 years • x 10/100 tablets',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&q=80&auto=format&fit=crop',
    link: '/products/croptab-p',
    badge: 'Phosphorus',
  },
  {
    name: 'CropTab™ NPK+',
    description: 'PERFECT FOR HIGH-PERFORMANCE CROP SYSTEMS',
    specs: '0.13KG / 1.3 KG • shelf life – 2 years • x 10/100 tablets',
    image: 'https://images.unsplash.com/photo-1593090997227-b5f2a1e5b4c1?w=600&q=80&auto=format&fit=crop',
    link: '/products/croptab-npk-plus',
    badge: 'Premium',
  },
];

export default function ProductShowcase2() {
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
            Our Product Range
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 font-display text-4xl font-bold tracking-tight text-text-900 md:text-5xl"
          >
            Precision Nutrition in Every Tablet
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 max-w-2xl mx-auto text-lg text-text-600 leading-relaxed"
          >
            Precision-engineered tablets that replace bulk fertilizers with 99% uptake efficiency.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3"
        >
          {products.map((product, index) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card group relative overflow-hidden"
              whileHover={{ y: -8, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)' }}
            >
              <Link to={product.link}>
                <div className="relative aspect-[4/3] overflow-hidden bg-background-100">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-primary-100 text-primary-700">
                      {product.badge}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-text-900 group-hover:text-primary-900 transition-colors">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-primary-600 uppercase tracking-wide">
                    {product.description}
                  </p>
                  <p className="mt-2 text-xs text-text-500">{product.specs}</p>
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
          <Link to="/products" className="btn-secondary group">
            View All Products
            <motion.svg className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></motion.svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}