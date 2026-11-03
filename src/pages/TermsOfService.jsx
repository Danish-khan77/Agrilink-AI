import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import ScrollToTop from '../components/ScrollToTop';

export default function TermsOfService() {
  const lastUpdated = 'December 2024';

  const sections = [
    {
      id: 'acceptance',
      title: '1. Acceptance of Terms',
      content: `By accessing and using AgriLink AI ("the Platform"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use the Platform. We reserve the right to modify these Terms at any time. Your continued use of the Platform after any changes constitutes acceptance of the new Terms.`
    },
    {
      id: 'definitions',
      title: '2. Definitions',
      content: `<ul className="list-disc pl-6 mt-2 space-y-1">
        <li><strong>Platform:</strong> AgriLink AI website, mobile app, and services</li>
        <li><strong>Buyer:</strong> User purchasing agricultural products</li>
        <li><strong>Farmer:</strong> User selling agricultural products</li>
        <li><strong>Logistics Partner:</strong> User providing delivery services</li>
        <li><strong>Products:</strong> Agricultural goods listed on the Platform</li>
        <li><strong>Order:</strong> A confirmed purchase transaction</li>
        <li><strong>Content:</strong> All text, images, data, and materials on the Platform</li>
      </ul>`
    },
    {
      id: 'accounts',
      title: '3. User Accounts',
      content: `To use certain features, you must create an account. You agree to:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Provide accurate, current, and complete information</li>
        <li>Maintain and update your information promptly</li>
        <li>Keep your password confidential</li>
        <li>Accept responsibility for all activities under your account</li>
        <li>Notify us immediately of any unauthorized use</li>
      </ul>
      We reserve the right to suspend or terminate accounts that violate these Terms.`
    },
    {
      id: 'farmer-terms',
      title: '4. Farmer-Specific Terms',
      content: `<ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Farmers must provide accurate farm information, certifications, and product details</li>
        <li>Products must match descriptions; misleading listings will be removed</li>
        <li>Farmers set their own prices; AgriLink AI takes a commission on each sale</li>
        <li>Farmers are responsible for product quality, packaging, and timely handover to logistics</li>
        <li>Payments are processed after confirmed delivery (minus commission and fees)</li>
        <li>Farmers must comply with all applicable agricultural and food safety laws</li>
        <li>Banking details must be accurate for payment disbursement</li>
      </ul>`
    },
    {
      id: 'buyer-terms',
      title: '5. Buyer-Specific Terms',
      content: `<ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Orders are confirmed upon payment authorization</li>
        <li>Cancellations allowed only before farmer confirms the order</li>
        <li>Quality issues must be reported within 24 hours of delivery with photos</li>
        <li>Refunds for quality issues are processed after verification</li>
        <li>Delivery addresses must be accurate; re-delivery fees may apply</li>
        <li>Buyers must comply with platform communication guidelines</li>
      </ul>`
    },
    {
      id: 'logistics-terms',
      title: '6. Logistics Partner Terms',
      content: `<ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Logistics partners must maintain valid licenses and insurance</li>
        <li>Assigned orders must be picked up within the agreed timeframe</li>
        <li>Products must be handled with care; damage liability rests with logistics partner</li>
        <li>Real-time tracking must be enabled during transit</li>
        <li>Delivery confirmation (OTP/signature) is mandatory</li>
        <li>Payment is released after successful delivery confirmation</li>
      </ul>`
    },
    {
      id: 'orders-payments',
      title: '7. Orders and Payments',
      content: `<ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Prices are in Indian Rupees (INR) and include applicable taxes</li>
        <li>Payment methods: UPI, Cards, Net Banking, Wallet</li>
        <li>Payment is held in escrow until delivery confirmation</li>
        <li>Platform commission is deducted before farmer payout</li>
        <li>Refunds are processed to original payment method within 5-7 business days</li>
        <li>Disputes are resolved per our Dispute Resolution Policy</li>
      </ul>`
    },
    {
      id: 'intellectual-property',
      title: '8. Intellectual Property',
      content: `All content on the Platform (text, graphics, logos, images, software) is owned by AgriLink AI or licensed to us. You may not reproduce, distribute, modify, or create derivative works without written permission. Farmer product images and descriptions are licensed to AgriLink AI for platform display and marketing.`
    },
    {
      id: 'prohibited',
      title: '9. Prohibited Activities',
      content: `You agree not to:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Violate any laws or regulations</li>
        <li>Infringe on intellectual property rights</li>
        <li>Transmit viruses, malware, or harmful code</li>
        <li>Interfere with platform security or functionality</li>
        <li>Impersonate others or provide false information</li>
        <li>Engage in fraud, spam, or abusive behavior</li>
        <li>Sell prohibited items (contraband, illegal substances)</li>
        <li>Manipulate ratings, reviews, or search rankings</li>
      </ul>`
    },
    {
      id: 'disclaimers',
      title: '10. Disclaimers and Limitation of Liability',
      content: `THE PLATFORM IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND. AGRILINK AI DOES NOT WARRANT:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Uninterrupted or error-free service</li>
        <li>Accuracy of farmer-provided product information</li>
        <li>Specific quality outcomes (nature of agricultural products varies)</li>
      </ul>
      AGRILINK AI'S LIABILITY IS LIMITED TO THE AMOUNT PAID FOR THE RELEVANT ORDER. WE ARE NOT LIABLE FOR INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES.`
    },
    {
      id: 'indemnification',
      title: '11. Indemnification',
      content: `You agree to indemnify and hold harmless AgriLink AI, its officers, directors, employees, and agents from any claims, damages, losses, liabilities, and expenses (including attorney fees) arising from your use of the Platform, violation of these Terms, or infringement of third-party rights.`
    },
    {
      id: 'termination',
      title: '12. Termination',
      content: `We may terminate or suspend your account immediately, without prior notice, for conduct that violates these Terms or is harmful to other users or the Platform. Upon termination, your right to use the Platform ceases immediately. Provisions that should survive termination (IP, disclaimers, indemnification, limitation of liability) will survive.`
    },
    {
      id: 'governing-law',
      title: '13. Governing Law and Dispute Resolution',
      content: `These Terms are governed by the laws of India. Disputes will be resolved through:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Good faith negotiation between parties</li>
        <li>Mediation in Bangalore, Karnataka</li>
        <li>Binding arbitration in Bangalore under the Arbitration and Conciliation Act, 1996</li>
        <li>Exclusive jurisdiction of Bangalore courts</li>
      </ul>`
    },
    {
      id: 'contact',
      title: '14. Contact Us',
      content: `For questions about these Terms, contact us:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Email: legal@agrilink.ai</li>
        <li>Address: AgriLink AI, Bangalore, Karnataka, India</li>
        <li>Phone: +91-XXXXXXXXXX</li>
      </ul>`
    }
  ];

  return (
    <>
      <Navbar />
      <ScrollToTop />
      <main className="min-h-screen bg-background-100">
        <section className="py-20 bg-primary-900 text-white">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight"
            >
              Terms of Service
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-4 text-lg text-primary-200"
            >
              Last updated: {lastUpdated}
            </motion.p>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-4xl px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="prose prose-gray max-w-none"
            >
              {sections.map((section, index) => (
                <motion.article
                  key={section.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="mb-12"
                >
                  <h2 className="font-display text-2xl font-bold text-text-900 mb-4">{section.title}</h2>
                  <div className="text-text-600 leading-relaxed space-y-4" dangerouslySetInnerHTML={{ __html: section.content }} />
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

      </main>
    </>
  );
}