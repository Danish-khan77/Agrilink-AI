import { motion } from 'framer-motion';

const stats = [
  { value: 2500, suffix: '+', label: 'Partner Farmers', icon: '👨‍🌾', color: 'text-primary-600' },
  { value: 50, suffix: 'K+', label: 'Happy Customers', icon: '😊', color: 'text-accent-600' },
  { value: 120, suffix: '+', label: 'Products Available', icon: '📦', color: 'text-emerald-600' },
  { value: 98, suffix: '%', label: 'Satisfaction Rate', icon: '⭐', color: 'text-amber-600' },
];

export default function Stats() {
  return (
    <section className="py-24 bg-background-100">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center mb-16"
        >
          <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide">Real Impact</p>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-text-900 md:text-5xl">
            Numbers That Matter
          </h2>
          <p className="mt-4 text-lg text-earth-600">
            Every stat tells the story of farmers earning more and families eating better.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <motion.div
                className={`text-4xl font-display font-bold text-text-900 ${stat.color}`}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
              >
                {stat.icon}
              </motion.div>
              <div className="mt-3 flex items-end justify-center">
                <motion.span
                  className="font-display text-4xl font-bold text-text-900 md:text-5xl"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  {stat.value}
                </motion.span>
                <span className="font-display text-4xl font-bold text-text-900 md:text-5xl">{stat.suffix}</span>
              </div>
              <p className="mt-3 text-sm font-medium text-text-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}