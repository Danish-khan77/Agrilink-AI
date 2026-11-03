import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Footer() {
  const footerLinks = {
    explore: [
      { label: 'Marketplace', href: '/marketplace' },
      { label: 'Grains', href: '/marketplace?category=grains' },
      { label: 'Vegetables', href: '/marketplace?category=vegetables' },
      { label: 'Organic', href: '/marketplace?organic=true' },
      { label: 'How It Works', href: '/#how-it-works' },
    ],
    support: [
      { label: 'Help Center', href: '/help' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'FAQs', href: '/faqs' },
      { label: 'Shipping Info', href: '/shipping' },
      { label: 'Returns', href: '/returns' },
    ],
    company: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Farmers', href: '/farmers' },
      { label: 'Sustainability', href: '/sustainability' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press', href: '/press' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
    ],
  };

  const socialLinks = [
    { name: 'Twitter', icon: '𝕏', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
    { name: 'Facebook', icon: 'f', href: '#' },
    { name: 'LinkedIn', icon: 'in', href: '#' },
  ];

  return (
    <footer className="bg-[#0f172a] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight" aria-label="AgriLink AI Home">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary-500 text-lg text-white">🌱</div>
              <span>AgriLink<span className="text-primary-400">AI</span></span>
            </Link>
            <p className="mt-4 text-sm text-[#94a3b8] leading-relaxed">
              Connecting farmers directly with consumers. Fresh, fair, and sustainable agriculture powered by AI.
            </p>
            <div className="mt-6 flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="grid h-10 w-10 place-items-center rounded-xl bg-[#1e293b] text-sm font-bold text-[#94a3b8] hover:bg-primary-900 hover:text-white transition-all duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-extrabold text-lg !text-[#E0FFFF] uppercase tracking-wider mb-4 relative inline-block after:content-[''] after:absolute after:bottom-[-6px] after:left-0 after:w-3/4 after:h-1 after:bg-primary-500 after:rounded-full">Explore</h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-[#cbd5e1] hover:text-primary-300 transition-colors duration-200 flex items-center gap-2 group">
                    <svg className="w-4 h-4 text-primary-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-extrabold text-lg !text-[#E0FFFF] uppercase tracking-wider mb-4 relative inline-block after:content-[''] after:absolute after:bottom-[-6px] after:left-0 after:w-3/4 after:h-1 after:bg-primary-500 after:rounded-full">Support</h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-[#cbd5e1] hover:text-primary-300 transition-colors duration-200 flex items-center gap-2 group">
                    <svg className="w-4 h-4 text-primary-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-extrabold text-lg !text-[#E0FFFF] uppercase tracking-wider mb-4 relative inline-block after:content-[''] after:absolute after:bottom-[-6px] after:left-0 after:w-3/4 after:h-1 after:bg-primary-500 after:rounded-full">Company</h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-[#cbd5e1] hover:text-primary-300 transition-colors duration-200 flex items-center gap-2 group">
                    <svg className="w-4 h-4 text-primary-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-extrabold text-lg !text-[#E0FFFF] uppercase tracking-wider mb-4 relative inline-block after:content-[''] after:absolute after:bottom-[-6px] after:left-0 after:w-3/4 after:h-1 after:bg-primary-500 after:rounded-full">Legal</h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-[#cbd5e1] hover:text-primary-300 transition-colors duration-200 flex items-center gap-2 group">
                    <svg className="w-4 h-4 text-primary-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#374151] pt-8 md:flex-row"
        >
          <p className="text-sm text-[#94a3b8]">
            © {new Date().getFullYear()} AgriLink AI. All rights reserved. Built for a sustainable future.
          </p>
          <div className="flex items-center gap-4 text-sm text-[#94a3b8]">
            <span>Made with 💚 for farmers everywhere</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-primary-400"
            >
              🌱
            </motion.div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}