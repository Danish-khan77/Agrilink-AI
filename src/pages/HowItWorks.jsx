import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const steps = [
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
  {
    step: 5,
    title: 'Fair Payment',
    description: 'Farmer receives payment directly in bank within 24h. Consumer pays 17% less. Transparent pricing breakdown.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'from-amber-600 to-amber-800',
    bgColor: 'from-amber-50 to-amber-100',
    stats: { label: '24h payment', value: '17% less cost' },
    side: 'left',
  },
];

const advantages = [
  { title: 'Farmer Income', before: '20-30%', after: '60-70%', improvement: '+28%', icon: '💸', color: 'text-amber-500' },
  { title: 'Consumer Price', before: '2-3x', after: '-17%', improvement: '-17%', icon: '🛍️', color: 'text-primary-600' },
  { title: 'Freshness', before: '5-7 days', after: '24-48 hrs', improvement: '3-5x', icon: '🌿', color: 'text-emerald-600' },
  { title: 'Transparency', before: 'Opaque', after: '100%', improvement: '100%', icon: '🔍', color: 'text-blue-600' },
  { title: 'Food Waste', before: '30-40%', after: '-40%', improvement: '-40%', icon: '♻️', color: 'text-emerald-600' },
  { title: 'Carbon', before: 'High', after: '-60%', improvement: '-60%', icon: '🌍', color: 'text-teal-600' },
];

const getStartedCards = [
  { icon: '🌾', title: 'For Farmers', steps: ['Download app & register', 'List your harvest & price', 'Get matched with buyers', 'Receive direct payment'], cta: 'Register as Farmer', href: '/registration', color: 'from-amber-500 to-amber-700', bgColor: 'from-amber-50 to-amber-100' },
  { icon: '🛒', title: 'For Buyers', steps: ['Create account', 'Browse fresh produce', 'Place order online', 'Get farm-fresh delivery'], cta: 'Start Shopping', href: '/marketplace', color: 'from-primary-600 to-primary-800', bgColor: 'from-primary-50 to-primary-100' },
  { icon: '🚚', title: 'For Logistics', steps: ['Register as partner', 'Get optimized routes', 'Pickup & deliver', 'Earn per delivery'], cta: 'Join as Partner', href: '/signup?role=logistics', color: 'from-emerald-600 to-teal-700', bgColor: 'from-emerald-50 to-teal-100' },
];

const faqs = [
  { q: 'How does AgriLink AI ensure fair prices for farmers?', a: 'Our platform shows the complete price breakdown - what the farmer gets, logistics cost, and platform fee. Farmers set their own prices, and our AI suggests optimal pricing based on market demand.' },
  { q: 'Is the produce really fresher than supermarkets?', a: 'Yes! Traditional supply chains take 5-7 days. Our AI-optimized logistics deliver within 24-48 hours of harvest. We also have cold-chain partners for temperature-sensitive produce.' },
  { q: 'How do you verify farmer quality?', a: 'All farmers go through KYC verification. We have quality checks at pickup, and our rating system helps buyers choose the best producers. Organic certifications are verified.' },
  { q: 'What if produce arrives damaged?', a: "We offer a Freshness Guarantee. If produce doesn't meet quality standards, we provide a full refund or replacement within 24 hours. Farmer payments are protected too." },
  { q: 'Can I buy in bulk for my restaurant/business?', a: 'Absolutely! We serve restaurants, hotels, catering companies, and retailers. Bulk buyers get volume discounts and dedicated account managers for recurring orders.' },
];

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-background-100 pt-20">
{/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-white to-background-100 py-20 md:py-32">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1920&q=80&auto=format&fit=crop"
            alt="Golden wheat field at sunset - farm landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-900/80 via-primary-900/60 to-primary-900/80" />
        </div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%2316A34A%22 fill-opacity=%220.03%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2V6h4V4H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mx-auto max-w-7xl px-6 md:px-10 text-center"
        >
          <motion.span
            className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white border border-white/30 backdrop-blur-sm"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <span className="relative flex h-2 w-2">
              <motion.span className="absolute inset-0 rounded-full bg-primary-400" animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
              <span className="relative rounded-full bg-primary-400 h-2 w-2" />
            </span>
            How AgriLink AI Works
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 font-display text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl"
          >
            From Farm to Table in{' '}
            <span className="gradient-text">4 Simple Steps</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 max-w-3xl mx-auto text-lg text-white/90 leading-relaxed md:text-xl"
          >
            We eliminate 4-5 layers of middlemen. Farmers earn more, consumers pay less, and produce reaches you days fresher.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/signup" className="btn-primary group">
              Join as Farmer
              <motion.svg className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></motion.svg>
            </Link>
            <Link to="/marketplace" className="btn-secondary">Browse Marketplace</Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Vertical Flow Timeline */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-5xl px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center mb-16"
          >
            <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide">The AgriLink AI Journey</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-text-900 md:text-5xl">
              From Farm to Table in 5 Steps
            </h2>
            <p className="mt-4 text-lg text-text-600">
              Each step is powered by AI to ensure fairness, speed, and freshness.
            </p>
          </motion.div>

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
              {steps.map((step, index) => (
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
                    {index < steps.length - 1 && (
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
                      <span className={`px-3 py-1.5 rounded-full bg-white/80 backdrop-blur text-text-700 font-medium border border-primary-100`}>{step.stats.value}</span>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Impact Comparison */}
      <section className="py-24 bg-background-100">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center mb-16"
          >
            <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide">Measurable Impact</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-text-900 md:text-5xl">
              Measurable Impact for Everyone
            </h2>
            <p className="mt-4 text-lg text-text-600">
              Real numbers from our network of 2,500+ farmers and 50,000+ customers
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
                    <div className="pt-2 border-t border-background-200">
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

      {/* Get Started */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center mb-16"
          >
            <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide">Get Started</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-text-900 md:text-5xl">
              Ready to Join the Revolution?
            </h2>
            <p className="mt-4 text-lg text-text-600">
              Whether you're a farmer, buyer, or logistics partner - getting started takes minutes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {getStartedCards.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.1 }}
                className="card group relative overflow-hidden"
                whileHover={{ y: -4 }}
              >
                <div className={`absolute top-0 right-0 h-32 w-32 bg-gradient-to-bl ${item.bgColor} rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity`} />
                <div className="relative">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white mb-4`}>
                    <span className="text-3xl">{item.icon}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-text-900">{item.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {item.steps.map((step, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-text-600 group-hover:text-text-900 transition-colors">
                        <motion.span
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-600 text-xs font-bold"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          {i + 1}
                        </motion.span>
                        {step}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={item.href}
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-sm transition-colors"
                    style={{ color: item.color.split(' ')[1] }}
                  >
                    {item.cta}
                    <motion.svg
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </motion.svg>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-background-100">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide">FAQ</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-text-900 md:text-5xl">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.details
                key={faq.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card group"
              >
                <summary className="flex items-center justify-between p-4 cursor-pointer list-none">
                  <span className="font-semibold text-text-900">{faq.q}</span>
                  <motion.svg
                    className="h-5 w-5 text-text-400 transition-transform duration-300 group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </motion.svg>
                </summary>
                <div className="px-4 pb-4 text-text-600 leading-relaxed">{faq.a}</div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-24">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, ease: 'linear' }}
        >
          <img
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1920&q=80&auto=format&fit=crop"
            alt="Farm landscape"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-900/70 to-primary-900/80" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 mx-auto max-w-4xl px-6 text-center"
        >
          <motion.h2 className="font-display text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            Join the{' '}
            <span className="gradient-text">AgriLink AI</span>{' '}
            Movement Today
          </motion.h2>

          <motion.p className="mt-6 max-w-2xl mx-auto text-lg text-primary-100 leading-relaxed">
            Be part of a fairer, fresher, and more sustainable food system. Whether you grow it, sell it, or eat it — AgriLink AI connects you to a better future.
          </motion.p>

          <motion.div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/signup" className="btn-primary group">
              Get Started Free
              <motion.svg className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></motion.svg>
            </Link>
            <Link to="/marketplace" className="btn-secondary border-white/30 text-white hover:bg-white/10">
              Explore Marketplace
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}