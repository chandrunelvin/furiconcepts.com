import { useEffect, useRef, useState } from 'react';
import { SiteFooter, SiteHeader } from '../components/Home2Chrome.jsx';
import { SOCIAL_URLS } from '../data/contact.js';
import { useReveal } from '../lib/reveal.js';
import { Link } from '../router.jsx';
import '../styles/home2.css';
import '../styles/brandGuide.css';

/**
 * The Furniconcepts brand guidelines (/brand), following "Furniconcepts Brand
 * Guidelines 2026, Version 10.0" chapter by chapter: the same numbering,
 * titles and copy. Text, colours and type are live HTML; the logo, layout,
 * people, application and showcase plates are the pages of that PDF
 * (/images/brand-guide/pNN.webp, cropped below each page title).
 */

const KIT = '/brand-kit';
const kit = (file) => `${KIT}/${file}`;
const plate = (page) => `/images/brand-guide/p${String(page).padStart(2, '0')}.webp`;
const SITE_URL = 'https://www.furniconcepts.com';

const SECTIONS = [
  ['glance', '00', 'At a glance'],
  ['foundation', '01', 'Brand Foundation'],
  ['logo', '02', 'Logo & Marque'],
  ['colour', '03', 'Colour'],
  ['typography', '04', 'Typography'],
  ['layout', '05', 'Layout, Graphics & Imagery'],
  ['people', '06', 'People & Characters'],
  ['applications', '07', 'Applications'],
  ['showcase', '08', 'Brand Showcase'],
  ['checklist', '09', 'Brand Checklist'],
  ['downloads', '10', 'Downloads'],
  ['contact', '11', 'Let’s talk'],
];

const REVEAL_GROUPS = [
  '.bgx-chapter',
  '.bgx-sub',
  'footer .footer-brand, footer .footer-col, footer .footer-bottom',
];

/* ---------- icons (Lucide, the guide's base library: 5.3) ---------- */

const ICONS = {
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  wrench: <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />,
  check: <><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></>,
  leaf: <><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></>,
  bulb: <><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6M10 22h4" /></>,
  armchair: <><path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" /><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" /><path d="M5 18v2M19 18v2" /></>,
  handshake: <><path d="m11 17 2 2a1 1 0 1 0 3-3" /><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" /><path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8" /></>,
  shield: <><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></>,
  hourglass: <path d="M5 22h14M5 2h14M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2" />,
  heart: <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />,
  eye: <><path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0" /><circle cx="12" cy="12" r="3" /></>,
  pen: <><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="M2 2l7.586 7.586" /><circle cx="11" cy="11" r="2" /></>,
  infinity: <path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z" />,
  download: <path d="M12 15V3M7 10l5 5 5-5M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />,
  x: <path d="M18 6 6 18M6 6l12 12" />,
};

const Icon = ({ name, size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>
);

/* ---------- small parts ---------- */

function CopyValue({ value, label = value }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1400);
    } catch { /* clipboard blocked: the value is still selectable */ }
  };
  return (
    <button type="button" className="bgx-copy" onClick={copy} aria-label={`Copy ${value}`}>
      {done ? 'Copied' : label}
    </button>
  );
}

function DownloadLink({ file, children }) {
  return <a className="bgx-dl" href={kit(file)} download><Icon name="download" size={14} />{children}</a>;
}

/** A chapter opener, like the guide's Teal divider pages. */
function Chapter({ id, num, title, intro, items }) {
  return (
    <header className="bgx-chapter" id={id}>
      <img src={kit('furniconcepts-marque-white.png')} alt="" className="bgx-chapter-f" aria-hidden="true" />
      <div className="bgx-chapter-copy">
        <h2>{title}</h2>
        <p>{intro}</p>
        {items && (
          <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
        )}
      </div>
      <span className="bgx-chapter-num">{num}</span>
    </header>
  );
}

/** A numbered subsection: Teal eyebrow, Grey title. */
function Sub({ eyebrow, title, children, className = '' }) {
  return (
    <section className={`bgx-sub ${className}`.trim()}>
      <span className="bgx-eyebrow">{eyebrow}</span>
      <h3 className="bgx-title">{title}</h3>
      {children}
    </section>
  );
}

/** A page of the PDF, cropped below its title. Opens full size on click. */
function Plate({ page, alt, mockup }) {
  return (
    <figure className="bgx-plate">
      {mockup && <span className="bgx-mockup">Illustrative mock-up</span>}
      <a href={plate(page)} target="_blank" rel="noopener noreferrer" aria-label={`${alt}, open full size`}>
        <img src={plate(page)} alt={alt} width="2501" height="1079" loading="lazy" decoding="async" />
      </a>
      <figcaption>Tap to view full size</figcaption>
    </figure>
  );
}

/* ---------- navigation ---------- */

function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0][0]);
  useEffect(() => {
    const els = SECTIONS.map(([id]) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return undefined;
    // the active section is the last one whose top has passed a line a third
    // of the way down the screen; at the very bottom it is the last section
    const update = () => {
      const line = window.innerHeight / 3;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = els[0];
      if (atBottom) current = els[els.length - 1];
      else els.forEach((el) => { if (el.getBoundingClientRect().top <= line) current = el; });
      setActive(current.id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return active;
}

function Index({ active }) {
  const ref = useRef(null);
  // on phones the index is a sideways strip: keep the active chip centred in it
  useEffect(() => {
    const strip = ref.current;
    const chip = strip?.querySelector('a.active');
    if (!chip || strip.scrollWidth <= strip.clientWidth) return;
    strip.scrollTo({ left: chip.offsetLeft - (strip.clientWidth - chip.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);
  return (
    <nav className="bgx-index" aria-label="Brand guidelines contents" ref={ref}>
      <span className="bgx-index-title">Contents</span>
      <ol>
        {SECTIONS.map(([id, num, label]) => (
          <li key={id}>
            <a href={`#${id}`} className={active === id ? 'active' : undefined}>
              <span>{num}</span>{label}
            </a>
          </li>
        ))}
      </ol>
      <a className="bgx-index-kit" href={kit('furniconcepts-brand-kit.zip')} download>
        <Icon name="download" size={14} /> Brand kit (.zip)
      </a>
    </nav>
  );
}

/* ---------- hero (the guide's cover) ---------- */

function Cover() {
  return (
    <section className="bgx-cover">
      <img src="/images/brand-guide/wave-burst.png" alt="" className="bgx-cover-wave" aria-hidden="true" />
      <div className="wrap bgx-cover-inner">
        <nav className="bgx-crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span>
          <Link to="/about">About Us</Link><span aria-hidden="true">/</span>
          <span aria-current="page">Brand Guidelines</span>
        </nav>
        <img src={kit('furniconcepts-logo-white.png')} alt="Furniconcepts" className="bgx-cover-logo" />
        <h1>Brand<br />Guidelines</h1>
        <p>Identity, voice, visual system and applications</p>
        <span className="bgx-cover-edition">Edition 2026 · Version 10.0</span>
      </div>
    </section>
  );
}

/* ---------- 00 at a glance ---------- */

function Glance() {
  return (
    <section className="bgx-glance" id="glance">
      <span className="bgx-eyebrow">Brand essentials</span>
      <h2 className="bgx-title">Furniconcepts on one page</h2>
      <div className="bgx-glance-grid">
        <div className="bgx-glance-logos">
          <div className="bgx-tile panel wide"><img src={kit('furniconcepts-logo-color.png')} alt="Furniconcepts logo in full colour" /></div>
          <div className="bgx-tile grey"><img src={kit('furniconcepts-wordmark-white.png')} alt="Furniconcepts logo in white on Grey" /></div>
          <div className="bgx-tile grey square"><img src={kit('furniconcepts-marque-white.png')} alt="F marque, white on Grey" /></div>
          <div className="bgx-tile teal square"><img src={kit('furniconcepts-marque-white.png')} alt="F marque, white on Teal" /></div>
          <p className="bgx-small"><strong>Logo</strong> Full colour on light backgrounds; white on Grey or Teal. Clear space 0.5x; minimum 45 mm with tagline, 25 mm without (2.5).</p>
        </div>
        <div className="bgx-glance-side">
          <span className="bgx-label">Colour</span>
          <ul className="bgx-glance-colours">
            {[['Teal', '#22AD89', 'CMYK 77/7/60/0'], ['Grey', '#656A6C', 'CMYK 61/50/49/18'], ['White', '#FFFFFF', ''], ['Mint', '#E2F4ED', 'CMYK 12/0/8/0']].map(([n, h, c]) => (
              <li key={n}><span className="bgx-chip" style={{ background: h }} /><strong>{n}</strong><CopyValue value={h} /><em>{c}</em></li>
            ))}
          </ul>
          <span className="bgx-label">Typeface</span>
          <div className="bgx-glance-type">
            <span>Aa</span>
            <p><strong>Euclid Circular B</strong> · primary<br />Montserrat · secondary, tagline and supporting text.</p>
          </div>
        </div>
      </div>
      <p className="bgx-golden"><strong>Golden rules</strong> Use master artwork only · dark means Grey, never black · one graphic element per layout · real Furniconcepts spaces in photography · spell it Furniconcepts</p>
    </section>
  );
}

/* ---------- 01 brand foundation ---------- */

const VALUES = [
  ['users', 'Client centric'], ['wrench', 'Craft excellence'], ['check', 'Quality driven'], ['leaf', 'Sustainability'],
  ['bulb', 'Innovation'], ['armchair', 'Comfort first'], ['handshake', 'Partnership'], ['shield', 'Accountability'],
  ['hourglass', 'Timeless design'], ['heart', 'Respect'], ['eye', 'Transparency'],
];

const TRAITS = ['Bold', 'Crafted', 'Functional', 'Design driven', 'Elegant', 'Grounded', 'Innovative', 'Considered', 'Timeless', 'Detail oriented', 'Reliable'];
const TRAITS_NOT = [['Bold', 'not loud'], ['Crafted', 'not fussy'], ['Functional', 'not utilitarian'], ['Elegant', 'not ornate'], ['Innovative', 'not gimmicky'], ['Grounded', 'not dull'], ['Reliable', 'not rigid']];

const VOICE = [
  { title: 'Clear, not clever', text: 'Say what the product does and what happens next.', do: 'Choose the chairs. We handle delivery, assembly and installation.', dont: 'Revolutionary seating paradigms for tomorrow’s spaces.' },
  { title: 'Confident, not loud', text: 'Let facts and finish carry the message. No exclamation marks.', do: 'Built for demanding commercial environments.', dont: 'The BEST furniture in the world!!!' },
  { title: 'Specific, not generic', text: 'Name the space, the use and the benefit.', do: 'Telescopic seating that folds away when the hall needs its floor back.', dont: 'Innovative solutions for every need.' },
  { title: 'Warm, not casual', text: 'Friendly and direct, still professional.', do: 'Let’s talk about your space.', dont: 'Dear Valued Customer, kindly revert at the earliest.' },
];

function Foundation() {
  return (
    <>
      <Chapter id="foundation" num="01" title="Brand Foundation"
        intro="Who Furniconcepts is, why it exists and what it stands for."
        items={['1.1 About', '1.2 Tagline, purpose & promise', '1.3 Vision & mission', '1.4 Philosophy', '1.5 Brand values', '1.6 Brand personality', '1.7 Voice principles']} />

      <Sub eyebrow="1.1 About" title="Furniture, built with intent" className="bgx-about">
        <div className="bgx-split">
          <p className="bgx-lead">Furniconcepts designs functional, contemporary furniture for modern living. We combine thoughtful craftsmanship with accessible design, creating pieces that balance form and function, built to last, made to inspire everyday spaces.</p>
          <figure className="bgx-photo">
            <img src="/images/brand-guide/about-showroom.webp" alt="Furniconcepts showroom" loading="lazy" />
            <figcaption>Furniconcepts showroom</figcaption>
          </figure>
        </div>
      </Sub>

      <Sub eyebrow="1.2 Tagline, purpose & promise" title="Furniture designed with style" className="bgx-mint-panel">
        <p className="bgx-small">Tagline. Appears in the logo lockup as FURNITURE DESIGNED WITH STYLE, set in Montserrat Light capitals.</p>
        <div className="bgx-cards two">
          <div className="bgx-card">
            <span className="bgx-label teal">Purpose</span>
            <p>The workplace is where people spend a third of their day. We believe that makes it our responsibility to make that time comfortable, inspiring and well spent.</p>
          </div>
          <div className="bgx-card">
            <span className="bgx-label teal">Brand promise</span>
            <p>Your One-Stop Solution: We help you choose, ship it with care, deliver it on time and install it to perfection.</p>
          </div>
        </div>
      </Sub>

      <Sub eyebrow="1.3 Vision & mission" title="Where we are going, and how" className="bgx-grey-panel">
        <div className="bgx-cards two">
          <div className="bgx-card dark">
            <span className="bgx-label">Vision</span>
            <p>To be the trusted furniture solutions partner for enterprises across every sector.</p>
          </div>
          <div className="bgx-card dark">
            <span className="bgx-label">Mission</span>
            <p>RELIABLE, DURABLE, SUSTAINABLE furniture, delivered on time and on budget.</p>
          </div>
        </div>
      </Sub>

      <Sub eyebrow="1.4 Philosophy" title="Function first, always">
        <div className="bgx-split">
          <div>
            <p className="bgx-lead strong">Every product begins with a simple question: how will it perform in the real world, every day, for years to come?</p>
            <p className="bgx-body">At Furniconcepts, every solution begins with purpose. We design products that perform effortlessly in real spaces and build them with materials and craftsmanship that stand the test of time.</p>
            <p className="bgx-accent">Every Furniconcepts solution is engineered where purposeful design meets lasting craftsmanship.</p>
          </div>
          <div className="bgx-pillars">
            {[['pen', 'Design'], ['wrench', 'Engineering'], ['infinity', 'Longevity']].map(([i, l]) => (
              <div className="bgx-pillar" key={l}><span className="bgx-icon-circle"><Icon name={i} size={26} /></span>{l}</div>
            ))}
          </div>
        </div>
      </Sub>

      <Sub eyebrow="1.5 Brand values" title="The principles behind every decision">
        <div className="bgx-values">
          {VALUES.map(([i, l]) => (
            <div className="bgx-value" key={l}><Icon name={i} size={20} />{l}</div>
          ))}
          <div className="bgx-value teal">Eleven values that guide every decision</div>
        </div>
      </Sub>

      <Sub eyebrow="1.6 Brand personality" title="Furniconcepts is" className="bgx-grey-panel">
        <div className="bgx-split">
          <ul className="bgx-traits">{TRAITS.map((t) => <li key={t}>{t}</li>)}</ul>
          <div>
            <span className="bgx-label">How each trait shows up</span>
            <table className="bgx-not">
              <tbody>{TRAITS_NOT.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </Sub>

      <Sub eyebrow="1.7 Voice principles" title="Four principles, drawn from our personality">
        <div className="bgx-cards two">
          {VOICE.map((v) => (
            <div className="bgx-card panel" key={v.title}>
              <h4>{v.title}</h4>
              <p className="bgx-small">{v.text}</p>
              <p className="bgx-do"><span className="ok"><Icon name="check" size={16} /></span>{v.do}</p>
              <p className="bgx-do"><span className="no"><Icon name="x" size={12} /></span>{v.dont}</p>
            </div>
          ))}
        </div>
        <p className="bgx-small">Check every product or service claim against real project facts before publishing.</p>
      </Sub>
    </>
  );
}

/* ---------- 02 logo & marque ---------- */

const LOGO_PAGES = [
  [13, '2.1 Primary logo', 'The Furniconcepts logo'],
  [14, '2.2 Logo with tagline', 'Two lockups, two jobs'],
  [15, '2.3 The “F” marque', 'F, on its own'],
  [16, '2.4 Colour variants & backgrounds', 'Colour variants for every background'],
  [17, '2.5 Clear space & minimum size', 'Room to breathe, size to read'],
  [18, '2.6 Placement & lockups', 'Where the logo sits'],
  [19, '2.7 Logo misuse', 'Never alter the master artwork'],
];

function LogoMarque() {
  return (
    <>
      <Chapter id="logo" num="02" title="Logo & Marque"
        intro="The master artwork and the rules that keep it consistent everywhere it appears."
        items={LOGO_PAGES.map(([, e]) => e)} />
      {LOGO_PAGES.map(([page, eyebrow, title]) => (
        <Sub eyebrow={eyebrow} title={title} key={page}>
          <Plate page={page} alt={`${eyebrow}: ${title}`} />
        </Sub>
      ))}
    </>
  );
}

/* ---------- 03 colour ---------- */

const PRIMARY = [
  { name: 'Furniconcepts Teal', hex: '#22AD89', rgb: '34 / 173 / 137', cmyk: '77 / 7 / 60 / 0' },
  { name: 'Furniconcepts Grey', hex: '#656A6C', rgb: '101 / 106 / 108', cmyk: '61 / 50 / 49 / 18' },
];

const NEUTRALS = [
  { name: 'White', hex: '#FFFFFF', rgb: '255 / 255 / 255', cmyk: '0 / 0 / 0 / 0' },
  { name: 'Panel Grey', hex: '#F4F5F5', rgb: '244 / 245 / 245', cmyk: 'Screen only' },
  { name: 'Light Grey', hex: '#E7E8E8', rgb: '231 / 232 / 232', cmyk: '14 / 11 / 11 / 0' },
  { name: 'Silver', hex: '#BDBCBC', rgb: '189 / 188 / 188', cmyk: '27 / 20 / 20 / 0' },
  { name: 'Mint Tint', hex: '#E2F4ED', rgb: '226 / 244 / 237', cmyk: '12 / 0 / 8 / 0' },
  { name: 'Light Mint', hex: '#EEF9F4', rgb: '238 / 249 / 244', cmyk: '7 / 0 / 4 / 0' },
];

const CONTRAST = [
  ['#656A6C', '#FFFFFF', 'Grey on White', '5.5 : 1', 'All text sizes'],
  ['#FFFFFF', '#656A6C', 'White on Grey', '5.5 : 1', 'All text sizes'],
  ['#656A6C', '#EEF9F4', 'Grey on Light Mint', '5.1 : 1', 'All text sizes'],
  ['#656A6C', '#E7E8E8', 'Grey on Light Grey', '4.5 : 1', 'Large text only (≥ 18 pt)'],
  ['#22AD89', '#FFFFFF', 'Teal on White', '2.8 : 1', 'Accents & large display only'],
  ['#FFFFFF', '#22AD89', 'White on Teal', '2.8 : 1', 'Accents & large display only'],
];

/** A tint of a colour mixed with white, as the guide's tint scales. */
function tint(hex, pct) {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c) => Math.round(255 - (255 - c) * pct / 100);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(mix);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1).toUpperCase()}`;
}

function Colour() {
  return (
    <>
      <Chapter id="colour" num="03" title="Colour"
        intro="Teal and Grey lead. White and light neutrals give them room."
        items={['3.1 Primary colours', '3.2 Secondary & neutral palette', '3.3 Proportion & accessible pairings', '3.4 Backgrounds, do’s & don’ts']} />

      <Sub eyebrow="3.1 Primary colours" title="Teal & Grey">
        <div className="bgx-primary">
          <div className="bgx-primary-copy">
            <p className="bgx-body">Teal and Grey come directly from the logo. Teal signals the brand: the marque, “concepts”, highlights and section moments. Grey carries text, structure and every dark background.</p>
            <span className="bgx-label teal">Using the values</span>
            <p className="bgx-small">HEX and RGB for screens; CMYK for print. Values are taken from the master logo artwork and printed stationery. Never pick the colours by eye.</p>
          </div>
          {PRIMARY.map((c) => (
            <div className="bgx-primary-swatch" style={{ background: c.hex }} key={c.hex}>
              <span className="bgx-label">Primary</span>
              <strong>{c.name}</strong>
              <dl>
                <div><dt>HEX</dt><dd><CopyValue value={c.hex} /></dd></div>
                <div><dt>RGB</dt><dd><CopyValue value={c.rgb} /></dd></div>
                <div><dt>CMYK</dt><dd><CopyValue value={c.cmyk} /></dd></div>
              </dl>
            </div>
          ))}
        </div>
      </Sub>

      <Sub eyebrow="3.2 Secondary & neutral palette" title="Supporting colours and tints">
        <div className="bgx-neutrals">
          {NEUTRALS.map((c) => (
            <div className="bgx-neutral" key={c.hex}>
              <span className="bgx-neutral-chip" style={{ background: c.hex }} />
              <strong>{c.name}</strong>
              <CopyValue value={c.hex} />
              <span>RGB {c.rgb}</span>
              <span>CMYK {c.cmyk}</span>
            </div>
          ))}
        </div>
        <span className="bgx-label">Tint scales (charts, tables and UI states only)</span>
        {PRIMARY.map((c, row) => (
          <div className="bgx-tints" key={c.hex}>
            <span className="bgx-tints-name">{row ? 'Grey' : 'Teal'}</span>
            {[100, 80, 60, 40, 20, 10].map((p) => (
              <div className={`bgx-tint${p >= 60 ? ' dark' : ''}`} style={{ background: tint(c.hex, p) }} key={p}>
                <span>{p}%</span><CopyValue value={tint(c.hex, p)} />
              </div>
            ))}
          </div>
        ))}
        <p className="bgx-note"><strong>Note</strong> Neutral RGB/HEX values are converted from CMYK. Check them against printed proofs. Functional red #C61E25 (CMYK 15/100/100/6) is used only on “don’t” markers, never as a brand colour.</p>
      </Sub>

      <Sub eyebrow="3.3 Proportion & accessible pairings" title="Mostly light, Grey to structure, Teal to signal">
        <div className="bgx-proportion" role="img" aria-label="White and light neutrals 50%, Grey 25%, Teal 15%, Mint 10%">
          <span style={{ flex: 50, background: '#FFFFFF', color: '#656A6C' }}><b>50%</b>White & light neutrals</span>
          <span style={{ flex: 25, background: '#656A6C' }}><b>25%</b>Grey</span>
          <span style={{ flex: 15, background: '#22AD89' }}><b>15%</b>Teal</span>
          <span style={{ flex: 10, background: '#E2F4ED', color: '#656A6C' }}><b>10%</b>Mint</span>
        </div>
        <p className="bgx-small">Indicative share of a typical layout. Dividers and campaign moments may flip to a full Teal or Grey field.</p>
        <span className="bgx-label">Contrast checks (WCAG 2.x)</span>
        <div className="bgx-contrast">
          {CONTRAST.map(([fg, bg, label, ratio, use]) => (
            <div className="bgx-contrast-row" key={label}>
              <span className="bgx-aa" style={{ color: fg, background: bg }}>Aa</span>
              <span className="bgx-contrast-label">{label}</span>
              <strong>{ratio}</strong>
              <span className={`bgx-contrast-use${use.startsWith('All') ? '' : ' warn'}`}>{use}</span>
            </div>
          ))}
        </div>
        <p className="bgx-small">Teal fails WCAG AA for text. Keep it for the logo, eyebrows paired with a Grey heading, icons and large display words.</p>
      </Sub>

      <Sub eyebrow="3.4 Backgrounds, do’s & don’ts" title="Dark means Grey, never black">
        <Plate page={24} alt="Backgrounds: White, Light Mint, Teal and Grey. Never black, colour logo on Grey, Teal text on Grey or warm accent colours." />
      </Sub>
    </>
  );
}

/* ---------- 04 typography ---------- */

const HIERARCHY = [
  ['Display', 'Brand Guidelines', 'Regular', '54 pt', '36 pt', '56 px', '1.0', 'Grey / White', { fontSize: 'clamp(30px,4vw,56px)', lineHeight: 1 }],
  ['Title (H1)', 'Furniture, built with intent', 'Regular', '28 pt', '22 pt', '36 px', '1.1', 'Grey / White', { fontSize: 'clamp(22px,2.6vw,36px)', lineHeight: 1.1 }],
  ['Subhead (H2)', 'Function first, always', 'Medium', '18 pt', '13 pt', '22 px', '1.2', 'Grey', { fontSize: 22, fontWeight: 500 }],
  ['Eyebrow', '1.1 Primary logo', 'Regular', '15 pt', '10 pt', '14 px', '1.2', 'Teal accent', { fontSize: 14, color: '#22AD89' }],
  ['Body', 'Each product is engineered around real use.', 'Regular', '14–16 pt', '9.5 pt', '16 px', '1.35', 'Grey', { fontSize: 16, lineHeight: 1.35 }],
  ['Caption', 'Furniconcepts showroom', 'Regular', '10–11 pt', '7.5 pt', '13 px', '1.3', 'Grey', { fontSize: 13 }],
  ['Label', 'FURNITURE DESIGNED WITH STYLE', 'SemiBold caps +5%', '9 pt', '7 pt', '11 px', '1.2', 'Grey / White', { fontSize: 11, fontWeight: 600, letterSpacing: '.05em' }],
];

function Typography() {
  return (
    <>
      <Chapter id="typography" num="04" title="Typography"
        intro="One family, used with restraint, across print and screen."
        items={['4.1 Typefaces', '4.2 Type hierarchy']} />

      <Sub eyebrow="4.1 Typefaces" title="Euclid Circular B">
        <div className="bgx-type">
          <div className="bgx-specimen">
            <span className="bgx-aa-big">Aa</span>
            <p>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />1234567890 !@#$%&amp;*()</p>
            <div className="bgx-weights">
              <span style={{ fontWeight: 400 }}>Regular</span><span style={{ fontWeight: 500 }}>Medium</span>
              <span style={{ fontWeight: 600 }}>SemiBold</span><span style={{ fontWeight: 700 }}>Bold</span>
            </div>
          </div>
          <div className="bgx-faces">
            <div className="bgx-face">
              <div><strong>Euclid Circular B</strong><span className="bgx-tag">Primary typeface</span></div>
              <p>Regular, Medium, SemiBold, Bold. Regular and SemiBold are embedded in the 2026 slides and cards. Use for everything typeset.</p>
            </div>
            <div className="bgx-face mont">
              <div><strong>Montserrat</strong><span className="bgx-tag">Secondary typeface</span></div>
              <p>Sets the tagline FURNITURE DESIGNED WITH STYLE and supports Euclid Circular B in secondary text: captions, labels and small print.</p>
            </div>
            <div className="bgx-face">
              <div><strong>Geom Regular</strong><span className="bgx-tag">Wordmark only</span></div>
              <p>Embedded where the logo appears. Part of the artwork. Never typeset the name.</p>
            </div>
            <p className="bgx-note">Euclid Circular B is a licensed font and Montserrat is free (<a href="https://fonts.google.com/specimen/Montserrat" target="_blank" rel="noopener noreferrer">Google Fonts</a>). Install both on every design workstation.</p>
          </div>
        </div>
      </Sub>

      <Sub eyebrow="4.2 Type hierarchy" title="A clear, quiet scale">
        <div className="bgx-table-wrap">
          <table className="bgx-hier">
            <thead>
              <tr><th>Level</th><th>Sample</th><th>Weight</th><th>Slides</th><th>Print</th><th>Web</th><th>Leading</th><th>Colour</th></tr>
            </thead>
            <tbody>
              {HIERARCHY.map(([level, sample, weight, slides, print, web, lead, colour, style]) => (
                <tr key={level}>
                  <td>{level}</td>
                  <td><span className="bgx-hier-sample" style={style}>{sample}</span></td>
                  <td>{weight}</td><td>{slides}</td><td>{print}</td><td>{web}</td><td>{lead}</td><td>{colour}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="bgx-small">Tracking 0 for all text except labels (+5%). Kerning: metric/optical on. Sizes set for 16:9 slides, A4 print and 1440 px desktop.</p>
      </Sub>
    </>
  );
}

/* ---------- 05 + 06: plates ---------- */

const LAYOUT_PAGES = [
  [29, '5.1 Grids & margins', 'Consistent structure, every format'],
  [30, '5.2 Graphic elements', 'Four elements from the existing identity'],
  [31, '5.3 Iconography', 'Simple line icons, used sparingly'],
  [32, '5.4 Photography', 'Real spaces, real product, honest light'],
];

const PEOPLE_PAGES = [
  [34, '6.1 Owner & director portraits', 'Coordinated portrait treatment'],
  [35, '6.2 Brand characters', 'Four characters, one style'],
  [36, '6.3 Poses & expressions', 'Six poses for every message'],
  [37, '6.4 Character usage', 'Placement, scale and limits'],
];

function PlateChapter({ id, num, title, intro, pages, mockup }) {
  return (
    <>
      <Chapter id={id} num={num} title={title} intro={intro} items={pages.map(([, e]) => e)} />
      {pages.map(([page, eyebrow, t]) => (
        <Sub eyebrow={eyebrow} title={t} key={page}>
          <Plate page={page} alt={`${eyebrow}: ${t}`} mockup={mockup} />
        </Sub>
      ))}
    </>
  );
}

/* ---------- 07 applications, with the live email signature ---------- */

const APP_PAGES = [
  [39, '7.1 Business cards', 'Business cards'],
  [40, '7.2 Letterheads', 'One design, three entities'],
  [41, '7.3 Email signature', 'Signature block and banner'],
  [42, '7.4 Presentation templates', 'Five slide types, this guide is built on them'],
  [43, '7.5 Social media', 'Instagram and LinkedIn feed posts'],
  [44, '7.6 Website direction', 'Homepage visual direction'],
  [45, '7.7 Catalogue & product sheet', 'Product communication'],
  [46, '7.8 Quotation & proposal', 'Commercial documents'],
  [47, '7.9 Packaging & labels', 'Cartons, labels and tape'],
  [48, '7.10 Signage & showroom', 'Exterior, wayfinding and showroom'],
];

const SIG_SOCIALS = [['Facebook', 'facebook'], ['Instagram', 'instagram'], ['LinkedIn', 'linkedin'], ['YouTube', 'youtube']];

const escapeHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const telHref = (n) => `tel:${n.replace(/[^\d+]/g, '')}`;

/**
 * The Furniconcepts email signature exactly as the team uses it (7.3), as
 * table HTML with inline styles: the only markup Gmail and Outlook keep on
 * paste. Euclid Circular B, the brand face, with Arial as the fallback for
 * email clients and machines that don't have it installed. `base` is where
 * the images load from: the live site when copied, this page in the preview.
 */
function signatureHtml(f, base) {
  const e = escapeHtml;
  const font = "font-family:'Euclid Circular B',Arial,Helvetica,sans-serif;";
  const phones = [['UAE', f.uae], ['IND', f.ind], ['SGP', f.sgp]].filter(([, n]) => n.trim());
  const phoneRows = phones.map(([label, n]) => `<tr>
<td style="${font}font-size:14px;color:#265B5B;padding:1px 0;width:40px;">${label}</td>
<td style="${font}font-size:14px;color:#BFBFBF;padding:1px 12px 1px 0;">|</td>
<td style="${font}font-size:14px;padding:1px 0;"><a href="${telHref(n)}" style="color:#595959;text-decoration:none;">${e(n)}</a></td></tr>`).join('');
  const icons = SIG_SOCIALS.map(([label, file]) => `<a href="${SOCIAL_URLS[label]}" style="text-decoration:none;"><img src="${base}/brand-kit/icon-${file}.png" width="28" height="28" alt="${label}" style="display:inline-block;width:28px;height:28px;border:0;margin-right:6px;"></a>`).join('');
  return `<table cellpadding="0" cellspacing="0" border="0" style="${font}border-collapse:collapse;color:#595959;">
<tr><td style="${font}font-size:14px;color:#595959;padding:0 0 16px;">Thanks &amp; Regards</td></tr>
<tr><td style="${font}font-size:16px;font-weight:bold;color:#265B5B;padding:0 0 2px;">${e(f.name || 'Your Name')}</td></tr>
<tr><td style="${font}font-size:14px;color:#717577;padding:0 0 16px;">${e(f.title || 'Job Title')}</td></tr>
${phones.length ? `<tr><td style="padding:0 0 16px;"><table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">${phoneRows}</table></td></tr>` : ''}
<tr><td style="${font}font-size:14px;padding:0 0 2px;"><span style="color:#999999;">E</span>&nbsp;&nbsp;<a href="mailto:${e(f.email)}" style="color:#1155CC;text-decoration:underline;">${e(f.email)}</a></td></tr>
<tr><td style="${font}font-size:14px;padding:0 0 14px;"><span style="color:#999999;">M</span>&nbsp;&nbsp;<a href="${SITE_URL}" style="color:#1155CC;text-decoration:underline;font-weight:bold;">www.furniconcepts.com</a></td></tr>
<tr><td style="padding:0 0 6px;">${icons}</td></tr>
<tr><td style="${font}font-size:14px;font-weight:bold;color:#265B5B;padding:0 0 10px;">An ISO Certified Company</td></tr>
<tr><td style="padding:0;"><a href="${SITE_URL}"><img src="${base}/brand-kit/furniconcepts-email-banner.jpg" width="600" alt="Furniconcepts" style="display:block;width:600px;max-width:100%;height:auto;border:0;"></a></td></tr>
</table>`;
}

const SIG_FIELDS = [
  ['name', 'Full name'], ['title', 'Job title'], ['email', 'Email'],
  ['uae', 'UAE phone'], ['ind', 'India phone'], ['sgp', 'Singapore phone'],
];

function SignatureMaker() {
  // the example in the guide (7.3); leave a phone empty to drop its row
  const [f, setF] = useState({
    name: 'Joel Abraham',
    title: 'Visual & Social Media Designer',
    email: 'marketing@furniconcepts.com',
    uae: '+971 4257 9447',
    ind: '+91 63814 52298',
    sgp: '+65 8093 3197',
  });
  const [status, setStatus] = useState('');
  const set = (key) => (e) => setF((v) => ({ ...v, [key]: e.target.value }));

  const copy = async () => {
    const html = signatureHtml(f, SITE_URL);
    try {
      if (window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({
          'text/html': new Blob([html], { type: 'text/html' }),
          'text/plain': new Blob([`Thanks & Regards\n${f.name}\n${f.title}\n${f.email}\n${SITE_URL}`], { type: 'text/plain' }),
        })]);
      } else {
        await navigator.clipboard.writeText(html);
      }
      setStatus('Copied. Paste it into your email signature settings.');
    } catch {
      setStatus('The browser blocked copying. Select the signature and copy it by hand.');
    }
    setTimeout(() => setStatus(''), 4000);
  };

  return (
    <div className="bgx-sig">
      <form className="bgx-sig-form" onSubmit={(e) => e.preventDefault()}>
        <span className="bgx-label teal">Make your signature</span>
        {SIG_FIELDS.map(([key, label]) => (
          <label key={key}>{label}<input value={f[key]} onChange={set(key)} type={key === 'email' ? 'email' : 'text'} autoComplete="off" /></label>
        ))}
        <p className="bgx-small">Leave a phone empty to remove that row.</p>
      </form>
      <div className="bgx-mail">
        <div className="bgx-mail-bar"><i /><i /><i /><span>Re: Auditorium seating, revised layout</span></div>
        <div className="bgx-mail-body" dangerouslySetInnerHTML={{ __html: signatureHtml(f, '') }} />
        <div className="bgx-mail-foot">
          <button type="button" className="bgx-btn" onClick={copy}>Copy signature</button>
          <span role="status" aria-live="polite">{status}</span>
        </div>
      </div>
      <p className="bgx-small bgx-sig-help">In Gmail: Settings, See all settings, Signature, then paste. In Outlook: Settings, Mail, Compose and reply, then paste. Confirm certificate scope and expiry before every reprint.</p>
    </div>
  );
}

function Applications() {
  return (
    <>
      <Chapter id="applications" num="07" title="Applications"
        intro="Templates and specifications for everyday materials."
        items={APP_PAGES.map(([, e]) => e)} />
      {APP_PAGES.map(([page, eyebrow, title]) => (
        <Sub eyebrow={eyebrow} title={title} key={page}>
          <Plate page={page} alt={`${eyebrow}: ${title}`} />
          {page === 41 && <SignatureMaker />}
        </Sub>
      ))}
    </>
  );
}

/* ---------- 08 showcase ---------- */

const SHOWCASE_PAGES = [
  [50, '8.1 Outdoor advertising', 'Billboard and bus shelter'],
  [51, '8.2 Fleet', 'Delivery truck livery'],
  [52, '8.3 Bags & packaging', 'Tote, paper bag and shipping cartons'],
  [53, '8.4 Drinkware', 'Bottles, tumblers and mugs'],
  [54, '8.5 Pens & gift box', 'Writing instruments'],
  [55, '8.6 Polo shirts', 'Team polo shirts'],
  [56, '8.7 Blazers', 'Corporate wear for client-facing teams'],
  [57, '8.8 Workwear', 'Installation and site crew uniform'],
];

/* ---------- checklist, downloads, contact ---------- */

const CHECKLIST = [
  ['Name', 'Furniconcepts spelt as one word, capital F; legal names exact.'],
  ['Logo', 'Master artwork only, never redrawn; clear space 0.5x; above minimum size.'],
  ['Logo colour', 'Full colour on White or Mint; White on Grey or Teal.'],
  ['Colour', 'Teal #22AD89 and Grey #656A6C; no black backgrounds; no new accents.'],
  ['Type', 'Euclid Circular B primary, Montserrat secondary; no other fonts.'],
  ['Hierarchy', 'Sentence-case titles; body ≥ 14 pt slides / 9.5 pt print.'],
  ['Layout', 'Margins and grid respected; one graphic element per layout.'],
  ['Imagery', 'Real Furniconcepts spaces and products; no washes or heavy filters.'],
  ['People', 'Photographs and illustrations labelled; releases on file.'],
  ['Claims', 'Every fact, certification and figure checked against source.'],
  ['Contacts', 'Correct entity address, phone order and email for the market.'],
  ['Files', 'Correct format for print (CMYK PDF) or screen (RGB PNG/SVG).'],
];

function Checklist() {
  const [done, setDone] = useState({});
  return (
    <section className="bgx-sub bgx-checklist" id="checklist">
      <span className="bgx-eyebrow">Before you publish</span>
      <h2 className="bgx-title">Check before anything is published</h2>
      <ul>
        {CHECKLIST.map(([k, v]) => (
          <li key={k}>
            <label>
              <input type="checkbox" checked={!!done[k]} onChange={() => setDone((d) => ({ ...d, [k]: !d[k] }))} />
              <strong>{k}</strong><span>{v}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}

const DOWNLOADS = [
  { title: 'Logo with tagline', note: 'Default for stationery, signage and covers', preview: 'furniconcepts-logo-color.png',
    files: [['Colour', 'furniconcepts-logo-color.png'], ['White', 'furniconcepts-logo-white.png'], ['Grey', 'furniconcepts-logo-grey.png']] },
  { title: 'Logo without tagline', note: 'Small sizes and digital headers', preview: 'furniconcepts-wordmark-color.png',
    files: [['Colour', 'furniconcepts-wordmark-color.png'], ['White', 'furniconcepts-wordmark-white.png'], ['Grey', 'furniconcepts-wordmark-grey.png']] },
  { title: 'F marque', note: 'Avatars, favicons and badges', preview: 'furniconcepts-marque-color.png', square: true,
    files: [['Colour', 'furniconcepts-marque-color.png'], ['White', 'furniconcepts-marque-white.png'], ['Grey', 'furniconcepts-marque-grey.png']] },
  { title: 'Email banner', note: 'Certification lockup, 600 px', preview: 'furniconcepts-email-banner.jpg',
    files: [['JPG', 'furniconcepts-email-banner.jpg']] },
  { title: 'Colour tokens', note: 'Every value from chapter 03', swatches: ['#22AD89', '#656A6C', '#FFFFFF', '#E2F4ED', '#EEF9F4', '#E7E8E8'],
    files: [['CSS', 'furniconcepts-colors.css'], ['JSON', 'furniconcepts-colors.json']] },
];

function Downloads() {
  return (
    <section className="bgx-sub" id="downloads">
      <span className="bgx-eyebrow">Resources</span>
      <h2 className="bgx-title">Downloads</h2>
      <p className="bgx-small">Master artwork only. Never redraw, recolour or re-type the logo.</p>
      <div className="bgx-downloads">
        {DOWNLOADS.map((d) => (
          <div className="bgx-download" key={d.title}>
            <div className={`bgx-download-preview${d.square ? ' square' : ''}`}>
              {d.preview && <img src={kit(d.preview)} alt="" loading="lazy" />}
              {d.swatches && <div className="bgx-download-swatches">{d.swatches.map((h) => <span style={{ background: h }} key={h} />)}</div>}
            </div>
            <h4>{d.title}</h4>
            <p className="bgx-small">{d.note}</p>
            <div className="bgx-dl-row">{d.files.map(([l, file]) => <DownloadLink file={file} key={file}>{l}</DownloadLink>)}</div>
          </div>
        ))}
      </div>
      <a className="bgx-btn bgx-kit" href={kit('furniconcepts-brand-kit.zip')} download><Icon name="download" size={16} /> Download the full brand kit (.zip)</a>
    </section>
  );
}

function Contact() {
  return (
    <section className="bgx-contact" id="contact">
      <img src="/images/brand-guide/wave-burst.png" alt="" className="bgx-contact-wave" aria-hidden="true" />
      <img src={kit('furniconcepts-logo-white.png')} alt="Furniconcepts" className="bgx-contact-logo" />
      <h2>Let’s talk</h2>
      <p>
        <a href="mailto:letstalk@furniconcepts.com">letstalk@furniconcepts.com</a>
        <span aria-hidden="true">·</span>
        <a href={SITE_URL}>www.furniconcepts.com</a>
      </p>
      <p className="bgx-contact-phones">
        <span><b>UAE</b> <a href="tel:+971503782215">+971 50 378 2215</a></span>
        <span><b>INDIA</b> <a href="tel:+919363607900">+91 93636 07900</a></span>
        <span><b>SINGAPORE</b> <a href="tel:+6580933197">+65 8093 3197</a></span>
      </p>
    </section>
  );
}

export default function BrandGuidelines() {
  useReveal(REVEAL_GROUPS);
  const active = useActiveSection();

  return (
    <div className="home2 brand-guide-page">
      <SiteHeader onHome={false} active="About Us" />
      <Cover />
      <div className="wrap bgx-layout">
        <Index active={active} />
        <main className="bgx-content">
          <Glance />
          <Foundation />
          <LogoMarque />
          <Colour />
          <Typography />
          <PlateChapter id="layout" num="05" title="Layout, Graphics & Imagery"
            intro="The structure underneath every layout, and the graphic language on top." pages={LAYOUT_PAGES} />
          <PlateChapter id="people" num="06" title="People & Characters"
            intro="Leadership portraits and the Furniconcepts characters, always labelled as photograph or illustration." pages={PEOPLE_PAGES} />
          <Applications />
          <PlateChapter id="showcase" num="08" title="Brand Showcase"
            intro="The identity across real-world touchpoints." pages={SHOWCASE_PAGES} mockup />
          <Checklist />
          <Downloads />
          <Contact />
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}
