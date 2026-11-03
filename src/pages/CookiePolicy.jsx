import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import ScrollToTop from '../components/ScrollToTop';

export default function CookiePolicy() {
  const lastUpdated = 'December 2024';

  const sections = [
    {
      id: 'introduction',
      title: '1. Introduction',
      content: `This Cookie Policy explains how AgriLink AI ("we," "our," "us") uses cookies and similar tracking technologies on our website and mobile application. It explains what these technologies are, why we use them, and your rights to control their use.`
    },
    {
      id: 'what-are-cookies',
      title: '2. What Are Cookies?',
      content: `Cookies are small text files stored on your device (computer, tablet, mobile) when you visit a website. They allow the website to recognize your device and remember information about your visit. Cookies can be "session cookies" (deleted when you close your browser) or "persistent cookies" (remain until they expire or you delete them).`
    },
    {
      id: 'types',
      title: '3. Types of Cookies We Use',
      content: `<strong>Essential Cookies (Strictly Necessary):</strong>
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Authentication cookies: Keep you logged in during your session</li>
        <li>Security cookies: Detect fraudulent activity and protect accounts</li>
        <li>Session cookies: Maintain cart contents and form data</li>
        <li>Load balancing cookies: Distribute traffic across servers</li>
      </ul>
      These cookies cannot be disabled as they are required for the Platform to function.

      <strong>Performance & Analytics Cookies:</strong>
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Google Analytics: Track page views, user flow, and engagement</li>
        <li>Error tracking: Monitor and diagnose technical issues</li>
        <li>Performance metrics: Measure page load times and responsiveness</li>
      </ul>
      These help us improve the Platform. You can opt out.

      <strong>Functional & Preference Cookies:</strong>
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Language and region preferences</li>
        <li>Display preferences (theme, layout)</li>
        <li>Notification settings</li>
        <li>Recently viewed products</li>
      </ul>
      These enhance your experience. You can opt out.

      <strong>Marketing & Advertising Cookies:</strong>
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Personalized product recommendations</li>
        <li>Targeted promotions and offers</li>
        <li>Social media integration (share buttons)</li>
        <li>Retargeting ads on third-party platforms</li>
      </ul>
      These require your explicit consent.`
    },
    {
      id: 'third-party',
      title: '4. Third-Party Cookies',
      content: `We may allow third-party services to set cookies on your device:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li><strong>Google Analytics:</strong> Website analytics and reporting</li>
        <li><strong>Payment Processors (Razorpay, Stripe):</strong> Secure payment processing</li>
        <li><strong>Social Media (Facebook, Twitter, LinkedIn):</strong> Sharing and login integration</li>
        <li><strong>Email Service (SendGrid):</strong> Transactional and marketing emails</li>
        <li><strong>Error Tracking (Sentry):</strong> Application monitoring</li>
      </ul>
      These third parties have their own privacy policies. We encourage you to review them.`
    },
    {
      id: 'purposes',
      title: '5. Purposes of Cookie Usage',
      content: `We use cookies for:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Providing and maintaining the Platform</li>
        <li>Remembering your preferences and settings</li>
        <li>Understanding how you use the Platform (analytics)</li>
        <li>Improving functionality and user experience</li>
        <li>Delivering relevant marketing and personalized content</li>
        <li>Security and fraud prevention</li>
        <li>Processing payments securely</li>
      </ul>`
    },
    {
      id: 'consent',
      title: '6. Your Consent and Control',
      content: `When you first visit our Platform, you'll see a cookie consent banner. You can:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li><strong>Accept All:</strong> Allow all cookie categories</li>
        <li><strong>Reject Non-Essential:</strong> Only allow essential cookies</li>
        <li><strong>Customize:</strong> Choose specific categories to enable/disable</li>
      </ul>
      <p className="mt-2">You can change your preferences at any time by clicking the "Cookie Settings" link in the footer or clearing your browser cookies.</p>`
    },
    {
      id: 'browser-settings',
      title: '7. Managing Cookies via Browser Settings',
      content: `You can control cookies through your browser:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Chrome: Settings → Privacy and security → Cookies and other site data</li>
        <li>Firefox: Options → Privacy & Security → Cookies and Site Data</li>
        <li>Safari: Preferences → Privacy → Cookies and website data</li>
        <li>Edge: Settings → Cookies and site permissions → Cookies and site data</li>
      </ul>
      <p className="mt-2">Blocking essential cookies may cause the Platform to malfunction.</p>`
    },
    {
      id: 'cookie-details',
      title: '8. Specific Cookies We Use',
      content: '<div style="overflow-x:auto; margin-top:1rem; border-radius:0.75rem; border:1px solid #e5e7eb; background:#fff;">' +
        '<table style="width:100%; font-size:0.875rem; border-collapse:collapse;">' +
          '<thead style="background:#f0fdf4; border-bottom:1px solid #e5e7eb;">' +
            '<tr>' +
              '<th style="text-align:left; padding:1rem; font-weight:600; color:#1e293b; border-right:1px solid #e5e7eb;">Cookie Name</th>' +
              '<th style="text-align:left; padding:1rem; font-weight:600; color:#1e293b; border-right:1px solid #e5e7eb;">Category</th>' +
              '<th style="text-align:left; padding:1rem; font-weight:600; color:#1e293b; border-right:1px solid #e5e7eb;">Purpose</th>' +
              '<th style="text-align:left; padding:1rem; font-weight:600; color:#1e293b;">Expiry</th>' +
            '</tr>' +
          '</thead>' +
          '<tbody>' +
            '<tr style="border-bottom:1px solid #f3f4f6;">' +
              '<td style="padding:1rem; font-family:monospace; color:#1e293b; border-right:1px solid #f3f4f6;">auth_token</td>' +
              '<td style="padding:1rem; border-right:1px solid #f3f4f6;"><span style="display:inline-flex; align-items:center; padding:0.25rem 0.625rem; border-radius:9999px; font-size:0.75rem; font-weight:500; background:#dcfce7; color:#166534;">Essential</span></td>' +
              '<td style="padding:1rem; color:#4b5563; border-right:1px solid #f3f4f6;">User authentication session</td>' +
              '<td style="padding:1rem; color:#4b5563;">7 days</td>' +
            '</tr>' +
            '<tr style="border-bottom:1px solid #f3f4f6;">' +
              '<td style="padding:1rem; font-family:monospace; color:#1e293b; border-right:1px solid #f3f4f6;">cart_id</td>' +
              '<td style="padding:1rem; border-right:1px solid #f3f4f6;"><span style="display:inline-flex; align-items:center; padding:0.25rem 0.625rem; border-radius:9999px; font-size:0.75rem; font-weight:500; background:#dcfce7; color:#166534;">Essential</span></td>' +
              '<td style="padding:1rem; color:#4b5563; border-right:1px solid #f3f4f6;">Shopping cart persistence</td>' +
              '<td style="padding:1rem; color:#4b5563;">30 days</td>' +
            '</tr>' +
            '<tr style="border-bottom:1px solid #f3f4f6;">' +
              '<td style="padding:1rem; font-family:monospace; color:#1e293b; border-right:1px solid #f3f4f6;">_ga</td>' +
              '<td style="padding:1rem; border-right:1px solid #f3f4f6;"><span style="display:inline-flex; align-items:center; padding:0.25rem 0.625rem; border-radius:9999px; font-size:0.75rem; font-weight:500; background:#fef3c7; color:#92400e;">Analytics</span></td>' +
              '<td style="padding:1rem; color:#4b5563; border-right:1px solid #f3f4f6;">Google Analytics tracking</td>' +
              '<td style="padding:1rem; color:#4b5563;">2 years</td>' +
            '</tr>' +
            '<tr style="border-bottom:1px solid #f3f4f6;">' +
              '<td style="padding:1rem; font-family:monospace; color:#1e293b; border-right:1px solid #f3f4f6;">_gid</td>' +
              '<td style="padding:1rem; border-right:1px solid #f3f4f6;"><span style="display:inline-flex; align-items:center; padding:0.25rem 0.625rem; border-radius:9999px; font-size:0.75rem; font-weight:500; background:#fef3c7; color:#92400e;">Analytics</span></td>' +
              '<td style="padding:1rem; color:#4b5563; border-right:1px solid #f3f4f6;">Google Analytics session</td>' +
              '<td style="padding:1rem; color:#4b5563;">24 hours</td>' +
            '</tr>' +
            '<tr style="border-bottom:1px solid #f3f4f6;">' +
              '<td style="padding:1rem; font-family:monospace; color:#1e293b; border-right:1px solid #f3f4f6;">preferences</td>' +
              '<td style="padding:1rem; border-right:1px solid #f3f4f6;"><span style="display:inline-flex; align-items:center; padding:0.25rem 0.625rem; border-radius:9999px; font-size:0.75rem; font-weight:500; background:#d1fae5; color:#065f46;">Functional</span></td>' +
              '<td style="padding:1rem; color:#4b5563; border-right:1px solid #f3f4f6;">User UI preferences</td>' +
              '<td style="padding:1rem; color:#4b5563;">1 year</td>' +
            '</tr>' +
            '<tr>' +
              '<td style="padding:1rem; font-family:monospace; color:#1e293b; border-right:1px solid #f3f4f6;">marketing_consent</td>' +
              '<td style="padding:1rem; border-right:1px solid #f3f4f6;"><span style="display:inline-flex; align-items:center; padding:0.25rem 0.625rem; border-radius:9999px; font-size:0.75rem; font-weight:500; background:#f3e8ff; color:#7c3aed;">Marketing</span></td>' +
              '<td style="padding:1rem; color:#4b5563; border-right:1px solid #f3f4f6;">Cookie consent preference</td>' +
              '<td style="padding:1rem; color:#4b5563;">1 year</td>' +
            '</tr>' +
          '</tbody>' +
        '</table>' +
      '</div>'
    },
    {
      id: 'children',
      title: '9. Children\'s Privacy',
      content: `Our Platform is not directed to children under 13. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us and we will delete it.`
    },
    {
      id: 'changes',
      title: '10. Changes to This Policy',
      content: `We may update this Cookie Policy to reflect changes in technology, legislation, or our practices. The updated version will be indicated by the "Last Updated" date. We encourage you to review this policy periodically.`
    },
    {
      id: 'contact',
      title: '11. Contact Us',
      content: `If you have questions about our use of cookies, contact us:
      <ul className="list-disc pl-6 mt-2 space-y-1">
        <li>Email: privacy@agrilink.ai</li>
        <li>Subject line: "Cookie Policy Inquiry"</li>
        <li>Address: AgriLink AI, Vidisha, Madhya Pradesh, India</li>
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
              Cookie Policy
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