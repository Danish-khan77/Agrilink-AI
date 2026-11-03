import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function SolutionSection() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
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
            The Solution
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 font-display text-4xl font-bold tracking-tight text-text-900 md:text-5xl lg:text-6xl"
          >
            We found a{' '}
            <span className="gradient-text">better way</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 max-w-3xl mx-auto text-lg text-text-600 leading-relaxed md:text-xl"
          >
            Meet AgriLink AI. Powered by precision-engineered carbon capsules, it marks the first major innovation in fertilizers in over 35 years.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/science/croptab" className="btn-primary group">
              Learn More
              <motion.svg className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></motion.svg>
            </Link>
            <Link to="/marketplace" className="btn-secondary">Request Sample</Link>
          </motion.div>
        </motion.div>

        {/* How It Works - 4 Steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <div className="relative">
            {/* Central Timeline Line */}
            <motion.div
              className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-primary-200 via-primary-400 to-primary-200"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.5, delay: 0.2, ease: 'easeOut' }}
            />

            {/* Steps */}
            <div className="relative space-y-20 md:space-y-24">
              {[
                {
                  step: 1,
                  title: 'Farmer Lists Produce',
                  description: 'Farmer uploads harvest details, price & quantity directly on AgriLink AI app in 2 minutes. No middlemen, full price control.',
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  ),
                  color: 'from-primary-600 to-primary-800',
                  bgColor: 'from-primary-50 to-primary-100',
                  stats: { label: '2 min setup', value: 'Zero fees' },
                  side: 'left',
                },
                {
                  step: 2,
                  title: 'AI Matches Buyers',
                  description: 'Our AI instantly matches supply with verified buyers based on location, quality needs & volume. No middlemen, direct connections.',
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                  color: 'from-emerald-600 to-teal-700',
                  bgColor: 'from-emerald-50 to-teal-100',
                  stats: { label: 'Instant match', value: 'Verified buyers' },
                  side: 'right',
                },
                {
                  step: 3,
                  title: 'Smart Logistics',
                  description: 'AI optimizes routes, groups nearby pickups, reduces empty return trips by 60%. Freshness guaranteed with cold-chain.',
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1M7 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1M3 7h18M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7" />
                    </svg>
                  ),
                  color: 'from-emerald-600 to-teal-700',
                  bgColor: 'from-emerald-50 to-teal-100',
                  stats: { label: '60% fewer trips', value: 'Cold-chain ready' },
                  side: 'left',
                },
                {
                  step: 4,
                  title: 'Direct Delivery',
                  description: 'Produce moves farm → consumer in 24-48 hours, not 5-7 days. Freshness guaranteed or money back.',
                  icon: (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  ),
                  color: 'from-primary-600 to-primary-800',
                  bgColor: 'from-primary-50 to-primary-100',
                  stats: { label: '24-48 hrs', value: 'Freshness guaranteed' },
                  side: 'right',
                },
              ].map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 50, x: step.side === 'left' ? -60 : 60 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, delay: index * 0.2, type: 'spring', stiffness: 80, damping: 15 }}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${step.side === 'left' ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline Dot & Line */}
                  <motion.div
                    className="relative flex-shrink-0 w-16 md:w-20"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.2 + 0.3, type: 'spring', stiffness: 100, damping: 12 }}
                  >
                    {/* Connecting line to next step */}
                    {index < 3 && (
                      <motion.div
                        className="absolute left-1/2 top-10 w-px h-full -translate-x-1/2 bg-gradient-to-b from-primary-300 to-primary-400"
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ delay: index * 0.2 + 0.5, duration: 0.8 }}
                      />
                    )}
                    {/* Step Number Circle */}
                    <div className={`relative flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-full bg-gradient-to-br ${step.color} text-white font-display text-2xl md:text-3xl font-bold z-10 shadow-lg shadow-primary-500/25`}>
                      {step.step}
                    </div>
                    {/* Pulse ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-primary-300"
                      animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.3 }}
                    />
                  </motion.div>

                  {/* Step Content Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ delay: index * 0.2 + 0.1 }}
                    className={`flex-1 max-w-md p-6 md:p-8 rounded-2xl bg-gradient-to-br ${step.bgColor} border border-primary-100 shadow-lg shadow-primary-500/10`}
                    whileHover={{ y: -4, boxShadow: '0 25px 50px -12px rgba(27, 94, 32, 0.15)' }}
                  >
                    <div className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${step.color} text-white mb-5`}>
                      {step.icon}
                    </div>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-text-900">{step.title}</h3>
                    <p className="mt-3 text-text-600 leading-relaxed">{step.description}</p>
                    <div className="mt-5 flex items-center justify-center gap-4 text-sm">
                      <span className={`px-3 py-1.5 rounded-full bg-gradient-to-r ${step.color} text-white font-medium`}>{step.stats.label}</span>
                      <span className="px-3 py-1.5 rounded-full bg-white/80 backdrop-blur text-text-700 font-medium border border-primary-100">{step.stats.value}</span>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}