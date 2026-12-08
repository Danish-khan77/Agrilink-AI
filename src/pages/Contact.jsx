import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ScrollToTop from '../components/ScrollToTop';
import { toast } from 'react-hot-toast';
import Button from '../components/ui/Button';

const contactInfo = [
  {
    icon: '📧',
    title: 'Email',
    value: 'support@agrilink.ai',
    subtitle: 'Get a response within 24 hours',
  },
  {
    icon: '📞',
    title: 'Phone',
    value: '+91-XXXXXXXXXX',
    subtitle: 'Mon - Sat, 9 AM to 6 PM IST',
  },
  {
    icon: '📍',
    title: 'Office',
    value: 'Vidisha, Madhya Pradesh, India',
    subtitle: 'Visit us by appointment',
  },
];

const faqs = [
  {
    q: 'How do I place an order?',
    a: 'Browse the marketplace, add items to your cart, and checkout. You will receive an order confirmation via email and SMS.',
  },
  {
    q: 'How are products delivered?',
    a: 'We partner with local logistics providers to deliver fresh produce directly from the farm to your doorstep.',
  },
  {
    q: 'Can I return a product?',
    a: 'Yes. If you are not satisfied with the quality, you can request a return within 48 hours of delivery.',
  },
  {
    q: 'How do I become a seller?',
    a: 'Sign up as a farmer, complete your farm profile, and list your products. Our team will verify your account before you start selling.',
  },
  {
    q: 'Is my payment secure?',
    a: 'Yes. All payments are processed through secure, encrypted gateways. We do not store your card details.',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      toast.success('Message sent successfully! We will get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <ScrollToTop />
      <main className="min-h-screen bg-background-100">
        {/* Hero */}
        <section className="relative py-20 md:py-28 bg-gradient-to-br from-earth-50 via-white to-primary-50 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute rounded-full blur-3xl opacity-15"
              style={{ width: '500px', height: '500px', top: '-150px', left: '-100px', background: '#43a047' }}
              animate={{ scale: [1, 1.1, 1], translateY: [0, -20, 0] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute rounded-full blur-3xl opacity-10"
              style={{ width: '400px', height: '400px', bottom: '-100px', right: '-100px', background: '#10b981' }}
              animate={{ scale: [1, 1.05, 1], translateY: [0, 20, 0] }}
              transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm text-primary-700 text-sm font-semibold border border-primary-200 shadow-lg"
            >
              <span className="relative flex h-2 w-2"><motion.span className="absolute inset-0 rounded-full bg-primary-400 animate-pulse" /><span className="relative rounded-full bg-primary-400 h-2 w-2" /></span>
              Get in Touch
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mt-6 font-display text-5xl md:text-6xl font-bold tracking-tight text-text-900 leading-tight"
            >
              Have Questions?{' '}
              <span className="gradient-text">We’re Here to Help.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-6 max-w-2xl mx-auto text-lg text-text-600 leading-relaxed"
            >
              Whether you’re a farmer, buyer, or logistics partner — drop us a message and our team will respond as soon as possible.
            </motion.p>
          </div>
        </section>

        {/* Contact Info Grid */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid gap-6 md:grid-cols-3 text-center"
            >
              {contactInfo.map((info, i) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="p-8 rounded-3xl bg-white shadow-sm border border-border-200 hover:shadow-md transition-shadow"
                >
                  <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-xl text-primary-600">
                    {info.icon}
                  </div>
                  <h3 className="font-display text-xl font-bold text-text-900">{info.title}</h3>
                  <p className="mt-2 text-text-600 font-medium">{info.value}</p>
                  <p className="mt-1 text-sm text-text-500">{info.subtitle}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Form + FAQ */}
        <section className="py-24 bg-white">
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <div className="grid gap-12 md:grid-cols-2">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-5"
              >
                <div className="text-left">
                  <h2 className="font-display text-3xl font-bold tracking-tight text-text-900 md:text-4xl">Send us a message</h2>
                  <p className="mt-3 text-text-600">Fill out the form below and we’ll get back to you shortly.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-700">Full Name</label>
                      <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-background-50 border border-border-200 text-text-900 placeholder-text-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-700">Email Address</label>
                      <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-background-50 border border-border-200 text-text-900 placeholder-text-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-text-700">Subject</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-background-50 border border-border-200 text-text-900 placeholder-text-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="farmers">For Farmers & Sellers</option>
                      <option value="buyers">For Buyers</option>
                      <option value="logistics">Logistics & Delivery</option>
                      <option value="partnership">Partnership</option>
                      <option value="support">Technical Support</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-text-700">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl bg-background-50 border border-border-200 text-text-900 placeholder-text-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                        placeholder="Tell us how we can help..."
                      />
                  </div>
                  <Button type="submit" size="lg" disabled={submitting} className="w-full">
                    {submitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </motion.div>

              {/* FAQ */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <div className="text-left">
                  <h2 className="font-display text-3xl font-bold tracking-tight text-text-900 md:text-4xl">Frequently Asked Questions</h2>
                  <p className="mt-3 text-text-600">Quick answers to common questions.</p>
                </div>
                <div className="space-y-3">
                  {faqs.map((faq, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05, duration: 0.3 }}
                      className="rounded-3xl bg-background-50 border border-border-200 p-5"
                    >
                      <h4 className="font-display text-lg font-bold text-text-900">{faq.q}</h4>
                      <p className="mt-2 text-text-600 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-emerald-900" />
          <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-semibold border border-white/20 backdrop-blur-sm mb-6"
            >
              <span className="relative flex h-2 w-2"><motion.span className="absolute inset-0 rounded-full bg-primary-300 animate-pulse" /><span className="relative rounded-full bg-primary-300 h-2 w-2" /></span>
              Ready to Start?
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight"
            >
              Join AgriLink AI today
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-8 flex flex-wrap items-center justify-center gap-4"
            >
              <Link to="/signup" className="btn-primary group text-lg px-8 py-4 shadow-xl shadow-white/20">
                Create Account
                <motion.svg className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></motion.svg>
              </Link>
              <Link to="/marketplace" className="group btn-secondary bg-white text-primary-900 hover:bg-primary-50 text-lg px-8 py-4 font-semibold shadow-lg">
                Browse Marketplace
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
