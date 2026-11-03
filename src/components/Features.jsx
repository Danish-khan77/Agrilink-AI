import { motion } from 'framer-motion';

const features = [
  {
    title: 'Direct Farmer Connection',
    description: 'Buy directly from verified farmers and FPOs. No middlemen, no hidden markups.',
    icon: '🌱',
    color: 'text-primary-600',
  },
  {
    title: 'AI Demand Forecasting',
    description: 'AI models predict crop demand, optimize harvest timing, and reduce food waste by up to 40%.',
    icon: '🤖',
    color: 'text-emerald-600',
  },
  {
    title: 'Smart Route Optimization',
    description: 'AI-powered logistics groups nearby pickups, cutting empty return trips by 60%.',
    icon: '🚚',
    color: 'text-emerald-600',
  },
  {
    title: 'Quality Guaranteed',
    description: 'Every product undergoes strict quality checks. Freshness guaranteed.',
    icon: '🌿',
    color: 'text-emerald-600',
  },
  {
    title: 'Transparent Pricing',
    description: 'See exactly what farmers earn and what you pay. No hidden costs.',
    icon: '💰',
    color: 'text-amber-600',
  },
  {
    title: 'Sustainable Farming',
    description: 'Promote regenerative agriculture. Track carbon footprint of your purchases.',
    icon: '🌍',
    color: 'text-teal-600',
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-background-100">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide">Why Choose Us</p>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-text-900 md:text-5xl">
            Built for Farmers, Designed for You
          </h2>
          <p className="mt-4 text-lg text-earth-600">
            Every feature is crafted to make farm-to-table simple, fair, and sustainable.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative rounded-2xl bg-white/80 p-6 border border-border-200 shadow-lg shadow-primary-900/5 transition-all duration-300 hover:shadow-xl hover:shadow-primary-900/10`}
              whileHover={{ y: -4 }}
            >
              <div className="flex h-12 w-14 items-center justify-center rounded-xl bg-white/80 backdrop-blur-sm mb-4">
                <span className={`text-3xl ${feature.color}`}>{feature.icon}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-text-900">{feature.title}</h3>
              <p className="mt-3 text-sm text-earth-600 leading-relaxed">{feature.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}