import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import ProblemSection from '../components/ProblemSection';
import ProductShowcase from '../components/ProductShowcase';
import BenefitsSection from '../components/BenefitsSection';
import CarbonSection from '../components/CarbonSection';
import CTA from '../components/CTA';
import FinalCTA from '../components/FinalCTA';

export default function Home() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Hero />
      <ProblemSection />
      <ProductShowcase />
      <BenefitsSection />
      <CarbonSection />
      <CTA />
      <FinalCTA />
    </motion.div>
  );
}