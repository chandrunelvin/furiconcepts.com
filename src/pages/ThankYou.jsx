import { Arrow, SiteFooter, SiteHeader } from '../components/Home2Chrome.jsx';
import { CONTACT_METHODS } from '../data/contact.js';
import { Link } from '../router.jsx';
import { Icon } from './Contact.jsx';
import '../styles/home2.css';

const STEPS = [
  ['We review your details', 'Our team reads your enquiry and looks at what your space needs.'],
  ['We get in touch', 'We call or email you if we need sizes, quantities or drawings.'],
  ['You get options and a quote', 'We send you suitable products with a quote for your project.'],
];

/** Where a sent category enquiry lands (/thank-you). Kept out of search engines. */
export default function ThankYou() {
  return (
    <div className="home2 thanks-page">
      <SiteHeader onHome={false} active="" />

      <section className="thanks-hero">
        <img src="/images/about-us/about-hero-bg.webp" alt="" aria-hidden="true" />
        <div className="wrap">
          <div className="thanks-tick" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path pathLength="1" d="M5 12.5l4.6 4.6L19 7.5" />
            </svg>
          </div>
          <h1>Thank You</h1>
          <p>We have received your enquiry. Our team will come back to you with options and a quote.</p>
          <div className="thanks-actions">
            <Link to="/categories" className="btn-primary">Browse Categories <Arrow size={14} /></Link>
            <Link to="/projects" className="btn-ghost">See Our Projects</Link>
          </div>
        </div>
      </section>

      <section className="thanks-main">
        <div className="wrap">
          <div className="thanks-panel">
            <h2>What Happens Next</h2>
            <ol className="thanks-steps">
              {STEPS.map(([title, text], i) => (
                <li key={title}>
                  <span className="num">Step {i + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <div className="thanks-contact">
              <span>Need us sooner?</span>
              <ul>
                {CONTACT_METHODS.filter((m) => /^(phone|mail|whatsapp)$/.test(m.icon)).map((m) => (
                  <li key={m.label}>
                    <a href={m.href} {...(m.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                      <Icon name={m.icon} />{m.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
