import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ScrollToTop from '../components/ScrollToTop';
import Button from '../components/ui/Button';

const categories = [
  {
    id: 'orders',
    title: 'Orders & Delivery',
    icon: '📦',
    color: 'from-blue-50 to-blue-100',
    textColor: 'text-blue-700',
    borderColor: 'border-blue-200',
    bg: 'bg-blue-50',
    questions: 12,
  },
  {
    id: 'farmers',
    title: 'For Farmers & Sellers',
    icon: '🌾',
    color: 'from-green-50 to-green-100',
    textColor: 'text-green-700',
    borderColor: 'border-green-200',
    bg: 'bg-green-50',
    questions: 8,
  },
  {
    id: 'payments',
    title: 'Payments & Billing',
    icon: '💳',
    color: 'from-purple-50 to-purple-100',
    textColor: 'text-purple-700',
    borderColor: 'border-purple-200',
    bg: 'bg-purple-50',
    questions: 6,
  },
  {
    id: 'account',
    title: 'Account & Profile',
    icon: '👤',
    color: 'from-indigo-50 to-indigo-100',
    textColor: 'text-indigo-700',
    borderColor: 'border-indigo-200',
    bg: 'bg-indigo-50',
    questions: 7,
  },
  {
    id: 'returns',
    title: 'Returns & Refunds',
    icon: '🔄',
    color: 'from-orange-50 to-orange-100',
    textColor: 'text-orange-700',
    borderColor: 'border-orange-200',
    bg: 'bg-orange-50',
    questions: 5,
  },
  {
    id: 'technical',
    title: 'Technical Support',
    icon: '🔧',
    color: 'from-rose-50 to-rose-100',
    textColor: 'text-rose-700',
    borderColor: 'border-rose-200',
    bg: 'bg-rose-50',
    questions: 4,
  },
];

const faqs = {
  orders: [
    {
      q: 'How do I place an order?',
      a: 'Browse the marketplace, select products, add them to your cart, and proceed to checkout. You will receive an order confirmation via email and SMS once the order is placed.',
    },
    {
      q: 'How can I track my order?',
      a: 'Go to My Orders in your account dashboard. Each order shows its current status and expected delivery date. You will also receive tracking updates via SMS and email.',
    },
    {
      q: 'What are the delivery charges?',
      a: 'Delivery charges depend on your location and order size. The exact fee is shown at checkout before you confirm the order.',
    },
    {
      q: 'How long does delivery take?',
      a: 'Most orders are delivered within 2-5 business days, depending on the farmer location and your delivery address.',
    },
    {
      q: 'Can I change my delivery address after ordering?',
      a: 'You can update the delivery address before the order is shipped. Contact support or edit it in My Orders if the option is still available.',
    },
    {
      q: 'What if no one is available to receive the delivery?',
      a: 'The delivery partner will attempt delivery twice. If unsuccessful, the order will be returned to the nearest hub and you can reschedule delivery.',
    },
  ],
  farmers: [
    {
      q: 'How do I register as a farmer?',
      a: 'Sign up and select the "Farmer" role. Complete your farm profile with details like farm size, location, and crops. Our team will verify your account before you can list products.',
    },
    {
      q: 'What documents are needed for verification?',
      a: 'You may need to provide identity proof, land ownership or lease documents, and bank account details for payment disbursement.',
    },
    {
      q: 'How do I list a product?',
      a: 'From your farmer dashboard, go to My Products and click Add Product. Fill in the product details, price, stock quantity, and upload images.',
    },
    {
      q: 'How are payments settled to farmers?',
      a: 'Payments are disbursed to your registered bank account after order delivery is confirmed, minus any platform commission.',
    },
    {
      q: 'Can I set my own prices?',
      a: 'Yes. As a farmer, you control the pricing for your products. We suggest competitive rates based on market trends.',
    },
  ],
  payments: [
    {
      q: 'Which payment methods are accepted?',
      a: 'We accept UPI, credit/debit cards, net banking, and wallets. Cash on delivery is available for select orders.',
    },
    {
      q: 'Is my payment information secure?',
      a: 'Yes. All payments are processed through secure, encrypted gateways. We do not store your card details on our servers.',
    },
    {
      q: 'When will I be charged?',
      a: 'You are charged when you place the order. For cash on delivery, payment is collected at the time of delivery.',
    },
    {
      q: 'How do I get a refund?',
      a: 'Refunds are processed to your original payment method once the return is approved. It typically takes 5-10 business days to reflect.',
    },
  ],
  account: [
    {
      q: 'How do I reset my password?',
      a: 'Click Forgot Password on the login page, enter your email, and follow the reset link sent to your inbox.',
    },
    {
      q: 'How do I update my profile?',
      a: 'Go to your Profile page from the account menu and edit your name, phone, address, and other details.',
    },
    {
      q: 'Can I have multiple roles?',
      a: 'Currently, each account has one role (buyer, farmer, or logistics). Contact support if you need to change your role.',
    },
    {
      q: 'How do I delete my account?',
      a: 'Contact support at support@agrilink.ai to request account deletion. All personal data will be removed per our privacy policy.',
    },
  ],
  returns: [
    {
      q: 'Can I return a product?',
      a: 'Yes. If you are not satisfied with the quality, you can request a return within 48 hours of delivery.',
    },
    {
      q: 'How do I initiate a return?',
      a: 'Go to My Orders, select the order, and click Request Return. Provide a reason and photos if required.',
    },
    {
      q: 'Who bears the return shipping cost?',
      a: 'If the product is damaged or incorrect, we cover the return shipping. For other reasons, the return shipping may be deducted from your refund.',
    },
    {
      q: 'How long does a refund take?',
      a: 'Once the return is received and inspected, refunds are processed within 5-10 business days.',
    },
  ],
  technical: [
    {
      q: 'The app is not loading. What should I do?',
      a: 'Try refreshing the page, clearing your browser cache, or using a different browser. Ensure you have a stable internet connection.',
    },
    {
      q: 'I am not receiving OTPs. What should I do?',
      a: 'Check your SMS inbox and spam folder. Ensure your phone number is correct. You can request a new OTP after 60 seconds.',
    },
    {
      q: 'Images are not uploading. What should I do?',
      a: 'Ensure the image is under 5MB and in JPG or PNG format. Try a smaller file size if the issue persists.',
    },
  ],
};

export default function HelpCenter() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const allFaqs = Object.values(faqs).flat();

  const searchResults = allFaqs.filter(
    (faq) =>
      !search ||
      faq.q.toLowerCase().includes(search.toLowerCase()) ||
      faq.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <ScrollToTop />
      <main className="min-h-screen bg-background-100">
        {/* Hero */}
        <section className="relative py-20 md:py-28 bg-gradient-to-br from-primary-50 via-white to-primary-100 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute rounded-full blur-3xl opacity-15"
              style={{ width: '500px', height: '500px', top: '-150px', left: '-100px', background: '#43a047' }}
              animate={{ scale: [1, 1.1, 1], translateY: [0, -20, 0] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm text-primary-700 text-sm font-semibold border border-primary-200 shadow-lg"
            >
              <span className="relative flex h-2 w-2"><motion.span className="absolute inset-0 rounded-full bg-primary-400 animate-pulse" /><span className="relative rounded-full bg-primary-400 h-2 w-2" /></span>
              Help Center
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mt-6 font-display text-5xl md:text-6xl font-bold tracking-tight text-text-900 leading-tight"
            >
              Need Help?{' '}
              <span className="gradient-text">We’ve Got Answers.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-6 max-w-2xl mx-auto text-lg text-text-600 leading-relaxed"
            >
              Search our knowledge base or browse categories to find answers about orders, payments, farming, and more.
            </motion.p>

            {/* Search */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-10 relative w-full max-w-2xl mx-auto"
            >
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-text-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search help articles..."
                className="block w-full pl-10 pr-4 py-4 rounded-3xl bg-white border border-border-200 text-text-900 placeholder-text-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none shadow-sm"
              />
              {search && (
                <Button
                  variant="outline"
                  className="absolute right-2 top-2 h-10 px-3 text-sm"
                  onClick={() => setSearch('')}
                >
                  Clear
                </Button>
              )}
            </motion.div>
          </div>
        </section>

        {/* Search Results */}
        {search && (
          <section className="py-12">
            <div className="mx-auto max-w-4xl px-6 md:px-10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-2xl font-bold text-text-900">Search Results</h2>
                <p className="text-text-500">{searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found for "{search}"</p>
              </div>
              <div className="space-y-3">
                {searchResults.length > 0 ? (
                  searchResults.map((faq, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-3xl bg-white p-5 border border-border-200 shadow-sm"
                    >
                      <h4 className="font-display text-lg font-bold text-text-900">{faq.q}</h4>
                      <p className="mt-2 text-text-600 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-16"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-text-100 text-text-400">
                      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 11l3 3m0 0l3-3m-3 3v-6m-4 6v-6m-4 6v-6M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-text-900">No results found</h3>
                    <p className="mt-2 text-text-500">Try searching with different keywords.</p>
                  </motion.div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Categories */}
        {!search && (
          <>
            <section className="py-16">
              <div className="mx-auto max-w-7xl px-6 md:px-10">
                <div className="text-center mb-16">
                  <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-text-900">Browse by Category</h2>
                  <p className="mt-4 text-text-600">Select a topic to see frequently asked questions.</p>
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
                >
                  {categories.map((cat, i) => (
                    <motion.button
                      key={cat.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05, duration: 0.4 }}
                      whileHover={{ y: -6 }}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`group relative p-8 rounded-3xl ${cat.bg} border ${cat.borderColor} text-left hover:border-primary-300 hover:shadow-md transition-all cursor-pointer`}
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl ${cat.color} ${cat.textColor} mb-5 group-hover:scale-110 transition-transform">
                        {cat.icon}
                      </div>
                      <h3 className="font-display text-lg font-bold text-text-900 group-hover:text-primary-600 transition-colors">{cat.title}</h3>
                      <p className="mt-1 text-sm text-text-500">{cat.questions} common questions</p>
                      <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.button>
                  ))}
                </motion.div>
              </div>
            </section>

            {/* Category FAQs */}
            <section className="py-24 bg-white">
              <div className="mx-auto max-w-4xl px-6 md:px-10">
                <div className="flex items-center justify-between mb-10">
                  <div>
                    <motion.h2
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="font-display text-3xl font-bold tracking-tight text-text-900"
                    >
                      {activeCategory === 'all' ? 'All Articles' : categories.find((c) => c.id === activeCategory)?.title || 'All Articles'}
                    </motion.h2>
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="mt-3 text-text-500"
                    >
                      Frequently asked questions
                    </motion.p>
                  </div>
                </div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-3"
                >
                  {Object.entries(faqs).flatMap(([catId, items]) =>
                    activeCategory !== 'all' && catId !== activeCategory ? [] : items.map((faq, i) => (
                      <motion.div
                        key={`${catId}-${i}`}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05, duration: 0.3 }}
                        className="rounded-3xl bg-background-50 border border-border-200 p-5"
                      >
                        <h4 className="font-display text-lg font-bold text-text-900">{faq.q}</h4>
                        <p className="mt-2 text-text-600 leading-relaxed">{faq.a}</p>
                      </motion.div>
                    ))
                  )}
                </motion.div>
              </div>
            </section>
          </>
        )}

        {/* Contact CTA */}
        {!search && (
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
                Still Need Help?
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight"
              >
                Contact Our Support Team
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-6 text-lg text-white/95 leading-relaxed max-w-xl mx-auto"
              >
                Couldn't find what you're looking for? Our support team is ready to help you.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-10 flex flex-wrap items-center justify-center gap-4"
              >
                <Link to="/contact" className="btn-primary group text-lg px-8 py-4 shadow-xl shadow-white/20">
                  Send a Message
                  <motion.svg className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></motion.svg>
                </Link>
                <a
                  href="mailto:support@agrilink.ai"
                  className="group btn-secondary bg-white text-primary-900 hover:bg-primary-50 text-lg px-8 py-4 font-semibold shadow-lg"
                >
                  Email Us
                </a>
              </motion.div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
