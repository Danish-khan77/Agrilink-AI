import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import ScrollToTop from '../components/ScrollToTop';

const faqGroups = [
  {
    id: 'general',
    title: 'General',
    icon: '❓',
    color: 'from-primary-50 to-primary-100',
    borderColor: 'border-primary-200',
    textColor: 'text-primary-700',
    bg: 'bg-primary-50',
    faqs: [
      {
        q: 'What is AgriLink AI?',
        a: 'AgriLink AI is a farm-to-table marketplace that connects farmers directly with consumers. We use AI for quality grading, pricing, and logistics optimization to ensure fair prices and fresh produce.',
      },
      {
        q: 'Who can use AgriLink AI?',
        a: 'Anyone can use AgriLink AI. Buyers can purchase fresh produce, farmers can sell their products, and logistics partners can handle deliveries.',
      },
      {
        q: 'Is AgriLink AI available in my area?',
        a: 'We currently operate in select regions of Madhya Pradesh, India, and are expanding rapidly. Enter your pincode on the marketplace to check availability.',
      },
      {
        q: 'How do I contact customer support?',
        a: 'You can reach us at support@agrilink.ai, through the Contact Us page, or via the Help Center. We respond within 24 hours.',
      },
    ],
  },
  {
    id: 'buying',
    title: 'Buying & Orders',
    icon: '🛒',
    color: 'from-blue-50 to-blue-100',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-700',
    bg: 'bg-blue-50',
    faqs: [
      {
        q: 'How do I place an order?',
        a: 'Browse the marketplace, add items to your cart, and proceed to checkout. You will receive an order confirmation via email and SMS.',
      },
      {
        q: 'Can I cancel my order?',
        a: 'You can cancel an order before it is shipped. Go to My Orders and select Cancel Order, or contact support for assistance.',
      },
      {
        q: 'How do I track my order?',
        a: 'Visit My Orders in your account dashboard. Each order shows its status and expected delivery date, with tracking updates via SMS and email.',
      },
      {
        q: 'What are the delivery charges?',
        a: 'Delivery charges depend on your location and order size. The exact fee is shown at checkout before you confirm the order.',
      },
      {
        q: 'Can I change my delivery address?',
        a: 'You can update the delivery address before the order is shipped. Edit it in My Orders or contact support.',
      },
      {
        q: 'What if I receive a damaged product?',
        a: 'Contact us within 48 hours of delivery with photos of the damaged item. We will arrange a replacement or refund.',
      },
    ],
  },
  {
    id: 'selling',
    title: 'Selling & Farmers',
    icon: '🌾',
    color: 'from-green-50 to-green-100',
    borderColor: 'border-green-200',
    textColor: 'text-green-700',
    bg: 'bg-green-50',
    faqs: [
      {
        q: 'How do I become a seller?',
        a: 'Sign up and select the Farmer role. Complete your farm profile with size, location, and crops. Our team will verify your account before you can list products.',
      },
      {
        q: 'What documents are needed?',
        a: 'Identity proof, land ownership or lease documents, and bank account details for payment disbursement may be required for verification.',
      },
      {
        q: 'How do I list a product?',
        a: 'From your farmer dashboard, go to My Products and click Add Product. Fill in details, price, stock quantity, and upload images.',
      },
      {
        q: 'How are farmers paid?',
        a: 'Payments are disbursed to your registered bank account after order delivery is confirmed, minus any platform commission.',
      },
      {
        q: 'Can I set my own prices?',
        a: 'Yes. Farmers control their product pricing. We provide market-based suggestions to stay competitive.',
      },
    ],
  },
  {
    id: 'payments',
    title: 'Payments & Refunds',
    icon: '💳',
    color: 'from-purple-50 to-purple-100',
    borderColor: 'border-purple-200',
    textColor: 'text-purple-700',
    bg: 'bg-purple-50',
    faqs: [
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
        a: 'Refunds are processed to your original payment method once the return is approved, typically within 5-10 business days.',
      },
    ],
  },
  {
    id: 'account',
    title: 'Account & Profile',
    icon: '👤',
    color: 'from-indigo-50 to-indigo-100',
    borderColor: 'border-indigo-200',
    textColor: 'text-indigo-700',
    bg: 'bg-indigo-50',
    faqs: [
      {
        q: 'How do I reset my password?',
        a: 'Click Forgot Password on the login page, enter your email, and follow the reset link sent to your inbox.',
      },
      {
        q: 'How do I update my profile?',
        a: 'Go to your Profile page from the account menu and edit your name, phone, address, and other details.',
      },
      {
        q: 'Can I change my account role?',
        a: 'Each account has one role (buyer, farmer, or logistics). Contact support if you need to change your role.',
      },
      {
        q: 'How do I delete my account?',
        a: 'Contact support at support@agrilink.ai to request account deletion per our privacy policy.',
      },
    ],
  },
];

export default function FAQs() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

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
              Frequently Asked Questions
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mt-6 font-display text-5xl md:text-6xl font-bold tracking-tight text-text-900 leading-tight"
            >
              Find Answers{' '}
              <span className="gradient-text">Fast.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-6 max-w-2xl mx-auto text-lg text-text-600 leading-relaxed"
            >
              Browse our most common questions about buying, selling, payments, and account management.
            </motion.p>
          </div>
        </section>

        {/* FAQ Groups */}
        <section className="py-24">
          <div className="mx-auto max-w-4xl px-6 md:px-10">
            {faqGroups.map((group) => (
              <motion.section
                key={group.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-16"
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${group.color} ${group.textColor} font-bold`}>
                    {group.icon}
                  </div>
                  <motion.h2
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="font-display text-2xl font-bold tracking-tight text-text-900"
                  >
                    {group.title}
                  </motion.h2>
                </div>
                <div className="space-y-3">
                  {group.faqs.map((faq, i) => {
                    const isOpen = openFaq === `${group.id}-${i}`;
                    return (
                      <motion.div
                        key={`${group.id}-${i}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05, duration: 0.3 }}
                        className="rounded-3xl bg-white border border-border-200 shadow-sm overflow-hidden"
                      >
                        <motion.button
                          whileHover={{ scale: 1.01 }}
                          onClick={() => toggleFaq(`${group.id}-${i}`)}
                          className="flex w-full items-center justify-between px-6 py-4 text-left transition-all"
                        >
                          <motion.h4
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="font-display text-lg font-bold text-text-900"
                          >
                            {faq.q}
                          </motion.h4>
                          <svg
                            className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''} ${group.textColor}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </motion.button>
                        <AnimatePresence mode="wait">
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="px-6 pb-4 text-text-600 leading-relaxed border-t border-border-100"
                            >
                              {faq.a}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.section>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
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
              Still Have Questions?
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight"
            >
              Get in Touch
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
              <a
                href="mailto:support@agrilink.ai"
                className="group btn-primary text-lg px-8 py-4 shadow-xl shadow-white/20"
              >
                Email Support
              </a>
              <button
                className="group btn-secondary bg-white text-primary-900 hover:bg-primary-50 text-lg px-8 py-4 font-semibold shadow-lg"
              >
                Visit Help Center
              </button>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
