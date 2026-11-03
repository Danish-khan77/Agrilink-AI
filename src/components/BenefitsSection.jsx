import { motion } from 'framer-motion';

const advantages = [
  { title: 'Farmer Income', before: '20-30%', after: '60-70%', improvement: '+28%', icon: '💸', color: 'text-amber-500' },
  { title: 'Consumer Price', before: '2-3x', after: '-17%', improvement: '-17%', icon: '🛍️', color: 'text-primary-600' },
  { title: 'Freshness', before: '5-7 days', after: '24-48 hrs', improvement: '3-5x', icon: '🌿', color: 'text-emerald-600' },
  { title: 'Transparency', before: 'Opaque', after: '100%', improvement: '100%', icon: '🔍', color: 'text-blue-600' },
  { title: 'Food Waste', before: '30-40%', after: '-40%', improvement: '-40%', icon: '♻️', color: 'text-emerald-600' },
  { title: 'Carbon', before: 'High', after: '-60%', improvement: '-60%', icon: '🌍', color: 'text-teal-600' },
];

export default function BenefitsSection() {
  return (
    <section className="py-24 bg-background-100">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center mb-16"
        >
          <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide">Why Choose Us</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-text-900 md:text-5xl">
            Direct from Farm to You
          </h2>
          <p className="mt-4 text-lg text-text-600">
            Cutting out middlemen means better prices for everyone
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {advantages.map((adv, index) => (
            <motion.article
              key={adv.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1 }}
              className="card group relative overflow-hidden"
              whileHover={{ y: -4 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/80 backdrop-blur-sm mb-4 group-hover:scale-110 transition-transform">
                  <span className={`text-3xl ${adv.color}`}>{adv.icon}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-text-900">{adv.title}</h3>
                <div className="mt-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-500">Traditional</span>
                    <span className="font-medium text-text-900">{adv.before}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-primary-600">AgriLink AI</span>
                    <span className="font-bold text-primary-700">{adv.after}</span>
                  </div>
                  <div className="pt-2 border-t border-border-200">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${adv.color} bg-opacity-10`}>
                      {adv.improvement}
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}