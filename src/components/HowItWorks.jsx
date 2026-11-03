import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Farmer Lists Produce',
    description: 'Farmer uploads harvest details, price & quantity directly on AgriLink AI app in 2 minutes.',
    icon: <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 01-14 0 7 7 0 0114 0z" /></svg>,
    color: 'from-primary-400 to-primary-600',
    bgColor: 'from-primary-50 to-primary-100',
  },
  {
    number: '02',
    title: 'AI Matches & Optimizes',
    description: 'Our intelligent platform matches supply with demand, predicts optimal harvest times, and calculates the most efficient delivery routes.',
    icon: <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    color: 'from-accent-600 to-accent-800',
    bgColor: 'from-accent-50 to-accent-100',
  },
  {
    number: '03',
    title: 'Smart Route Optimization',
    description: 'AI-powered logistics groups nearby pickups, reduces empty return trips by 60% and ensures faster, fresher delivery.',
    icon: <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1M7 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1M3 7h18M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7" /></svg>,
    color: 'from-emerald-600 to-teal-600',
    bgColor: 'from-emerald-50 to-teal-50',
  },
  {
    number: '04',
    title: 'Fair Prices for All',
    description: 'Farmers earn 28% more while consumers pay 17% less. Transparent pricing with no hidden middleman markups.',
    icon: <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    color: 'from-amber-600 to-amber-800',
    bgColor: 'from-amber-50 to-amber-100',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide">How It Works</p>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-text-900 md:text-5xl">
            From Farm to Table in Four Steps
          </h2>
          <p className="mt-4 text-lg text-text-600">
            Simple, transparent, and powered by AI to ensure freshness and fairness.
          </p>
        </motion.div>

        <div className="relative">
          <motion.div
            className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-primary-400 via-primary-600 to-primary-600"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
          />

          <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="relative">
                  <div className={`absolute left-1/2 top-10 -translate-x-1/2 z-10 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${step.color} text-white font-display text-2xl font-bold z-10 shadow-lg shadow-primary-900/25`}>
                    {step.number}
                  </div>
                  <div className={`relative mt-16 rounded-2xl p-6 bg-gradient-to-br ${step.bgColor} border border-earth-200`}>
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br ${step.color} text-white mx-auto mb-4">
                      {step.icon}
                    </div>
                    <h3 className="font-display text-xl font-bold text-text-900 text-center">{step.title}</h3>
                    <p className="mt-3 text-sm text-text-600 text-center">{step.description}</p>
                  </div>
                </div>

                {index < steps.length - 1 && (
                  <motion.div
                    className="absolute left-[50%] top-10 h-8 w-full -translate-x-1/2 bg-gradient-to-b from-primary-300 to-primary-600"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.2 + 0.3 }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}