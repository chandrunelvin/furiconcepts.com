import { SiteFooter, SiteHeader } from '../components/Home2Chrome.jsx';
import { OFFICES } from '../data/contact.js';
import { useReveal } from '../lib/reveal.js';
import { Link } from '../router.jsx';
import { Hero } from './ProfileLibrary.jsx';
import '../styles/home2.css';

/**
 * The Privacy Policy (/privacy-policy). It describes what this site actually
 * collects: the contact, careers, newsletter and catalogue download forms,
 * Google Analytics / Tag Manager and the Meta Pixel in index.html.
 */
export const PRIVACY_UPDATED = '18 December 2026';
const EMAIL = 'letstalk@furniconcepts.com';

const REVEAL_GROUPS = [
  '.privacy-body > *',
  '.newsletter-media, .newsletter-body',
  'footer .footer-brand, footer .footer-col, footer .footer-bottom',
];

const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

export default function PrivacyPolicy() {
  useReveal(REVEAL_GROUPS);

  return (
    <div className="home2 blog-page privacy-page">
      <SiteHeader onHome={false} active="" />
      <Hero
        image="/images/about-us/about-hero-bg.webp"
        crumbs={[['Home', '/']]}
        title="Privacy Policy"
        text="How Furniconcepts collects, uses and protects your personal information."
      />

      <section className="blog-main">
        <div className="wrap">
          <article className="post privacy-body">
            <div className="post-body">
              <p><strong>Last updated: {PRIVACY_UPDATED}</strong></p>
              <p>
                This policy explains how Furniconcepts (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) handles personal
                information collected through www.furniconcepts.com and when you contact us. By using this website you
                agree to the practices described here.
              </p>

              <h2>1. Who We Are</h2>
              <p>The website is operated by the Furniconcepts group of companies:</p>
              <ul>
                {OFFICES.filter((o) => o.id !== 'factory').map((o) => (
                  <li key={o.id}><strong>{o.company}</strong>, {o.address}</li>
                ))}
              </ul>
              <p>For any privacy question, write to <Mail />.</p>

              <h2>2. Information We Collect</h2>
              <h3>Information you give us</h3>
              <ul>
                <li><strong>Contact and quotation forms:</strong> your name, email address, phone number, company, country, subject and message.</li>
                <li><strong>Career applications:</strong> your name, contact details, message and the CV you upload.</li>
                <li><strong>Newsletter sign-up:</strong> your email address.</li>
                <li><strong>Catalogue and profile downloads:</strong> the details you enter in the download form. These are also saved in your own browser so you do not have to type them again next time.</li>
                <li><strong>Email, phone and WhatsApp:</strong> anything you choose to share when you contact us directly.</li>
              </ul>
              <h3>Information collected automatically</h3>
              <p>
                When you visit the site, we and our analytics partners collect technical information such as your IP
                address, browser and device type, the pages you visit, how long you stay and the website that referred
                you. This is collected through cookies and similar technologies, described in section 4.
              </p>

              <h2>3. How We Use Your Information</h2>
              <ul>
                <li>To reply to your enquiries and prepare quotations, designs and proposals.</li>
                <li>To supply, deliver, install and support the furniture you order.</li>
                <li>To consider your job application.</li>
                <li>To send our Furnijournal newsletter and product news, if you subscribed. You can unsubscribe at any time.</li>
                <li>To understand how visitors use the site so we can improve it and measure our advertising.</li>
                <li>To keep the site secure and to meet our legal and accounting obligations.</li>
              </ul>
              <p>We do not sell your personal information.</p>

              <h2>4. Cookies and Analytics</h2>
              <p>This site uses the following third-party tools, which may set cookies on your device:</p>
              <ul>
                <li><strong>Google Analytics and Google Tag Manager</strong>, to measure visits and how pages are used.</li>
                <li><strong>Meta Pixel</strong> (Facebook and Instagram), to measure and improve our advertising.</li>
                <li><strong>Google Maps</strong>, to show our office locations on the Contact page.</li>
              </ul>
              <p>
                You can block or delete cookies in your browser settings. You can also opt out of Google Analytics with
                the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics opt-out add-on</a>,
                and manage Meta ads in your <a href="https://www.facebook.com/adpreferences" target="_blank" rel="noopener noreferrer">Facebook ad preferences</a>.
                Some parts of the site may not work as well if cookies are blocked.
              </p>

              <h2>5. Sharing Your Information</h2>
              <p>We share personal information only when needed, with:</p>
              <ul>
                <li>Our group companies in the UAE, India and Singapore, so the right team can help you.</li>
                <li>Brand partners, manufacturers, delivery and installation teams working on your project.</li>
                <li>Service providers who host the website, send our emails and provide analytics, under contract to protect your information.</li>
                <li>Authorities, where the law requires it.</li>
              </ul>

              <h2>6. International Transfers</h2>
              <p>
                Because we operate in several countries and use international service providers, your information may be
                processed outside the country where you live. We take reasonable steps to make sure it stays protected
                wherever it is handled.
              </p>

              <h2>7. How Long We Keep It</h2>
              <p>
                We keep personal information only as long as we need it for the purposes above, or as long as the law
                requires, for example for accounting and tax records. Job applications we do not take forward are deleted
                within 12 months unless you ask us to keep them on file.
              </p>

              <h2>8. Keeping It Safe</h2>
              <p>
                The site is served over a secure HTTPS connection, and access to the information you send us is limited to
                the staff who need it. No method of sending or storing data is completely secure, but we work to protect it.
              </p>

              <h2>9. Your Rights</h2>
              <p>Depending on where you live, you may have the right to:</p>
              <ul>
                <li>Ask for a copy of the personal information we hold about you.</li>
                <li>Ask us to correct or delete it.</li>
                <li>Withdraw your consent or object to marketing at any time.</li>
                <li>Complain to the data protection authority in your country.</li>
              </ul>
              <p>To make a request, email <Mail />. We will reply within 30 days.</p>

              <h2>10. Links to Other Websites</h2>
              <p>
                Our site links to brand partners, social networks and other websites. We are not responsible for their
                privacy practices, so please read their policies.
              </p>

              <h2>11. Children</h2>
              <p>This website is meant for businesses and adults. We do not knowingly collect information from children under 16.</p>

              <h2>12. Changes to This Policy</h2>
              <p>
                We may update this policy from time to time. The new version will be posted on this page with a new
                &quot;Last updated&quot; date.
              </p>

              <h2>13. Contact Us</h2>
              <p>
                Questions about this policy or your information? Email <Mail />, call +971 4 257 9447, or
                visit our <Link to="/contact">Contact page</Link>.
              </p>
            </div>
          </article>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
