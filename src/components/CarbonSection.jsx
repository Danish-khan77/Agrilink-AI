import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function CarbonSection() {
  return (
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

      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/85" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
      >
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold !text-white border border-white/30 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <motion.span className="absolute inset-0 rounded-full bg-primary-400" animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
            <span className="relative rounded-full bg-primary-400 h-2 w-2" />
          </span>
          Fresher for You, Better for the Planet
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-6 font-display text-4xl font-bold tracking-tight !text-white md:text-5xl lg:text-6xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]"
        >
          Local Produce — <span className="gradient-text">Zero Carbon Waste</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-6 max-w-2xl mx-auto text-lg !text-white leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]"
        >
          When produce travels 50km instead of 5000km, everyone wins. Fresher food, lower emissions, and farmers who can focus on quality over shelf life.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/marketplace" className="btn-primary group">
            Shop Local Produce
            <motion.svg className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></motion.svg>
          </Link>
          <Link to="/how-it-works" className="btn-secondary border-white/30 !text-white hover:bg-white/10">
            Learn More
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}