import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import ScrollToTop from '../components/ScrollToTop';

export default function PrivacyPolicy() {
  const lastUpdated = 'December 2024';

  const sections = [
    {
      id: 'introduction',
      title: '1. Introduction',
      content: `Welcome to AgriLink AI ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services. Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.`
    },
    {
      id: 'information-collection',
      title: '2. Information We Collect',
      content: `We collect personal information that you voluntarily provide to us when you register on the Site, express an interest in obtaining information about us or our products and services, when you participate in activities on the Site, or otherwise when you contact us.

      <strong>Personal Information Provided by You:</strong>
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Name and Contact Data (name, email, phone, address)</li>
        <li>Account Credentials (username, password)</li>
        <li>Payment Data (bank details, IFSC, PAN, GST for farmers)</li>
        <li>Farm Information (farm name, size, location, crops, certifications)</li>
        <li>Communication Preferences</li>
      </ul>

      <strong>Automatically Collected Information:</strong>
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>IP Address and Device Information</li>
        <li>Browser Type and Version</li>
        <li>Operating System</li>
        <li>Usage Data (pages visited, time spent, clicks)</li>
        <li>Location Data (with consent)</li>
      </ul>`
    },
    {
      id: 'usage',
      title: '3. How We Use Your Information',
      content: `We use the information we collect or receive:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>To facilitate account creation and logon process</li>
        <li>To send administrative information (order confirmations, updates)</li>
        <li>To fulfill and manage orders (buyers and farmers)</li>
        <li>To enable farmer-to-buyer connections</li>
        <li>To process payments and manage financial transactions</li>
        <li>To send marketing communications (with consent)</li>
        <li>To improve our platform and user experience</li>
        <li>To comply with legal obligations</li>
        <li>To protect our legal rights and prevent fraud</li>
      </ul>`
    },
    {
      id: 'sharing',
      title: '4. Sharing Your Information',
      content: `We only share information with your consent, to comply with laws, to provide services, to protect rights, or to fulfill business obligations:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li><strong>Logistics Partners:</strong> Delivery address and contact info for order fulfillment (only when assigned)</li>
        <li><strong>Payment Processors:</strong> Payment details for transaction processing</li>
        <li><strong>Legal Authorities:</strong> When required by law or to protect rights</li>
        <li><strong>Business Transfers:</strong> In case of merger, acquisition, or sale of assets</li>
        <li><strong>Service Providers:</strong> Third-party services that help operate our platform</li>
      </ul>
      <p className="mt-2">We do not sell your personal information to third parties.</p>`
    },
    {
      id: 'farmer-data',
      title: '5. Farmer Data Privacy',
      content: `Farm location, banking details, and farm information are strictly confidential:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Farm address is only shared with assigned logistics partners during active delivery</li>
        <li>Banking details are encrypted and only used for payment disbursement</li>
        <li>Farm size, crops, and certifications are visible to buyers on the marketplace</li>
        <li>Personal contact information is never publicly displayed</li>
      </ul>`
    },
    {
      id: 'security',
      title: '6. Data Security',
      content: `We implement appropriate technical and organizational security measures to protect your personal information:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Encryption (TLS 1.3) for data in transit</li>
        <li>AES-256 encryption for sensitive data at rest</li>
        <li>Regular security audits and penetration testing</li>
        <li>Access controls and authentication (JWT tokens)</li>
        <li>Secure password hashing (bcrypt)</li>
      </ul>
      However, no electronic transmission over the internet is 100% secure.`
    },
    {
      id: 'rights',
      title: '7. Your Rights',
      content: `Depending on your location, you may have the following rights:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Access and receive a copy of your personal data</li>
        <li>Request correction of inaccurate data</li>
        <li>Request deletion of your data (right to be forgotten)</li>
        <li>Restrict or object to processing</li>
        <li>Data portability</li>
        <li>Withdraw consent at any time</li>
        <li>Lodge a complaint with a supervisory authority</li>
      </ul>
      To exercise these rights, contact us at privacy@agrilink.ai`
    },
    {
      id: 'cookies',
      title: '8. Cookies and Tracking',
      content: `We use cookies and similar tracking technologies to:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Essential cookies: Required for site functionality (authentication, cart)</li>
        <li>Analytics cookies: Help us understand site usage (Google Analytics)</li>
        <li>Preference cookies: Remember your settings and choices</li>
        <li>Marketing cookies: Show relevant ads (with consent)</li>
      </ul>
      You can manage cookie preferences in your browser settings.`
    },
    {
      id: 'retention',
      title: '9. Data Retention',
      content: `We retain your personal information only as long as necessary:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Account data: Until account deletion</li>
        <li>Order history: 7 years (legal requirement)</li>
        <li>Payment records: 7 years (tax compliance)</li>
        <li>Communication logs: 2 years</li>
        <li>Analytics data: 26 months</li>
      </ul>`
    },
    {
      id: 'changes',
      title: '10. Changes to This Policy',
      content: `We may update this Privacy Policy from time to time. The updated version will be indicated by an updated "Last Updated" date. We encourage you to review this policy periodically.`
    },
    {
      id: 'contact',
      title: '11. Contact Us',
      content: `If you have questions or comments about this policy, you may contact us:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Email: privacy@agrilink.ai</li>
        <li>Address: AgriLink AI, Vidisha, Madhya Pradesh, India</li>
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
              Privacy Policy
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