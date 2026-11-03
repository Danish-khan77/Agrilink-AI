import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function FinalCTA() {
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
        <motion.h2 className="font-display text-4xl font-bold tracking-tight !text-white md:text-5xl lg:text-6xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
          Start Eating{' '}
          <span className="gradient-text">Fresher Today</span>
        </motion.h2>

        <motion.p className="mt-6 max-w-2xl mx-auto text-lg !text-white leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
          Buy directly from farmers. Fresher produce, fair prices, no middlemen. Your table deserves the best.
        </motion.p>

        <motion.div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/marketplace" className="btn-primary group">
            Shop Fresh Produce
            <motion.svg className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></motion.svg>
          </Link>
          <Link to="/signup" className="btn-secondary border-white/30 !text-white hover:bg-white/10">
            Become a Seller
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}