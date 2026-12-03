import { useEffect, useRef, useState } from 'react';
import { Arrow, SiteFooter, SiteHeader } from '../components/Home2Chrome.jsx';
import { useReveal } from '../lib/reveal.js';
import { Hero } from './ProfileLibrary.jsx';
import '../styles/home2.css';
import '../styles/brandGuide.css';

/**
 * The Furniconcepts brand guidelines (/brand): logo, symbol, colour, type,
 * photography and voice, with every asset downloadable from /brand-kit/.
 * Laid out as a numbered handbook: a sticky index on the left, one section
 * per topic on the right.
 */

const KIT = '/brand-kit';
const kit = (file) => `${KIT}/${file}`;

const SECTIONS = [
  ['principles', 'Principles'],
  ['symbol', 'Symbol'],
  ['logo', 'Logo'],
  ['color', 'Colour'],
  ['typography', 'Typography'],
  ['photography', 'Photography'],
  ['voice', 'Voice'],
  ['in-use', 'In Use'],
  ['downloads', 'Downloads'],
  ['help', 'Get Help'],
];

const REVEAL_GROUPS = [
  '.bg-section > .bg-head',
  '.bg-principle',
  '.bg-card',
  '.bg-swatch',
  '.bg-photo',
  'footer .footer-brand, footer .footer-col, footer .footer-bottom',
];

/* ---------- data ---------- */

const PRINCIPLES = [
  ['Designed with style', 'Every piece we supply has to look right in the room it is made for. Our brand should feel the same: considered, calm and well finished.'],
  ['Built to last', 'We sell furniture people sit on for ten years. We present ourselves the same way, with clear facts, honest photos and nothing that dates quickly.'],
  ['One stop, end to end', 'From the first drawing to the last chair installed, one team answers for it. Our materials should make that feel simple, never crowded.'],
  ['Local in three markets', 'We work across the UAE, India and Singapore. The brand stays the same everywhere, so a client in any office gets the same Furniconcepts.'],
];

const CORE_COLORS = [
  { name: 'Furni Green', hex: '#23AC88', rgb: '35 172 136', cmyk: '80 0 21 33', role: 'Logo, accents, buttons', dark: false },
  { name: 'Furni Grey', hex: '#656A6C', rgb: '101 106 108', cmyk: '6 2 0 58', role: 'Logo, secondary text', dark: true },
  { name: 'Ink', hex: '#16211C', rgb: '22 33 28', cmyk: '33 0 15 87', role: 'Body text, dark grounds', dark: true },
  { name: 'Forest', hex: '#16332A', rgb: '22 51 42', cmyk: '57 0 18 80', role: 'Dark brand panels', dark: true },
  { name: 'Cream', hex: '#FAF9F6', rgb: '250 249 246', cmyk: '0 0 2 2', role: 'Page background', dark: false },
  { name: 'Sand', hex: '#F2EFE9', rgb: '242 239 233', cmyk: '0 1 4 5', role: 'Cards, quiet panels', dark: false },
];

const RAMPS = {
  Green: ['#E7F8F4', '#BFEDE1', '#87DEC7', '#50CEAD', '#23AC88', '#1C8C6F', '#166A54', '#0F4839', '#092A22'],
  Grey: ['#EFF0F0', '#D5D7D7', '#B0B3B5', '#8C9092', '#656A6C', '#515557', '#3E4142', '#2A2C2D', '#191A1A'],
};

const CONTRAST = [
  { fg: '#16211C', bg: '#FAF9F6', label: 'Ink on Cream', ratio: '15.7', pass: 'AAA' },
  { fg: '#FAF9F6', bg: '#16332A', label: 'Cream on Forest', ratio: '13.6', pass: 'AAA' },
  { fg: '#166A54', bg: '#FAF9F6', label: 'Green 700 on Cream', ratio: '6.2', pass: 'AA' },
  { fg: '#656A6C', bg: '#FAF9F6', label: 'Furni Grey on Cream', ratio: '5.2', pass: 'AA' },
  { fg: '#23AC88', bg: '#16211C', label: 'Furni Green on Ink', ratio: '5.8', pass: 'AA' },
  { fg: '#23AC88', bg: '#FAF9F6', label: 'Furni Green on Cream', ratio: '2.7', pass: 'Large shapes only' },
];

const TYPE_SCALE = [
  { style: 'Display', font: 'primary', size: 51, weight: 600, track: '-1px', sample: 'Furniture designed with style' },
  { style: 'Headline', font: 'primary', size: 35, weight: 600, track: '-0.5px', sample: 'Furniture for every space' },
  { style: 'Subhead', font: 'primary', size: 22, weight: 500, track: '0', sample: 'Office, acoustic and venue seating' },
  { style: 'Body', font: 'secondary', size: 16, weight: 400, track: '0', sample: 'We design, supply and install furniture for offices, schools, hotels and hospitals.' },
  { style: 'Eyebrow', font: 'secondary', size: 13, weight: 500, track: '2.5px', sample: 'OUR CATEGORIES', green: true },
  { style: 'Caption', font: 'secondary', size: 12, weight: 400, track: '0', sample: 'Etisalat HQ, Abu Dhabi. Auditorium seating, 2024.' },
];

const PHOTO_THEMES = [
  { title: 'Finished spaces', text: 'Show the room as the client lives in it, fully installed, clean and lit.', img: '/images/projects/etisalat-hq/banner.webp' },
  { title: 'Scale and rhythm', text: 'Rows of seats and desks show the size of a job. Shoot straight on, keep lines level.', img: '/images/projects/etisalat-hq-auditorium/banner.webp' },
  { title: 'Warm materials', text: 'Timber, fabric and soft light. Let the finishes carry the colour.', img: '/images/projects/open-text/banner.webp' },
  { title: 'Spaces people use', text: 'Lounges, cafes and meeting rooms that feel ready for people to walk in.', img: '/images/projects/le-royal-meridian/banner.webp' },
];

const PHOTO_AVOID = [
  'Unfinished sites, dust, ladders or packing material',
  'Date stamps, watermarks or phone camera overlays',
  'Tilted horizons and wide-angle distortion',
  'Heavy filters, colour casts or fake HDR',
  'Generic stock photos of people in offices',
  'AI-generated rooms presented as real projects',
];

const VOICE = [
  { title: 'Clear', text: 'Say what we make, where and how fast. Short sentences, plain words, real numbers.' },
  { title: 'Confident', text: 'We have furnished hundreds of spaces. State it simply, without hype or superlatives.' },
  { title: 'Helpful', text: 'Answer the question a buyer actually has: cost, lead time, warranty, next step.' },
];

const WRITING_RULES = [
  ['Furniconcepts', 'Furni Concepts, FurniConcepts, FURNICONCEPTS'],
  ['Furnijournal', 'Furni Journal, the FurniJournal'],
  ['Office furniture in Dubai, delivered in 4 weeks.', 'World-class, best-in-class, unparalleled furniture solutions!!!'],
  ['Short sentences. A full stop or a comma.', 'Long dashes to join two thoughts together'],
];

const MISUSE = [
  { cls: 'stretch', label: 'Do not stretch or squash' },
  { cls: 'recolor', label: 'Do not change the colours' },
  { cls: 'rotate', label: 'Do not rotate' },
  { cls: 'shadow', label: 'Do not add shadows or effects' },
  { cls: 'busy', label: 'Do not place on busy photos' },
  { cls: 'outline', label: 'Do not outline or box the logo' },
];

const DOWNLOADS = [
  {
    title: 'Primary logo', note: 'Wordmark with tagline', preview: kit('furniconcepts-logo-color.png'),
    files: [['Colour', 'furniconcepts-logo-color.png'], ['Reversed', 'furniconcepts-logo-reversed.png'], ['Black', 'furniconcepts-logo-black.png'], ['White', 'furniconcepts-logo-white.png']],
  },
  {
    title: 'Wordmark', note: 'Without tagline', preview: kit('furniconcepts-wordmark-color.png'),
    files: [['Colour', 'furniconcepts-wordmark-color.png'], ['Reversed', 'furniconcepts-wordmark-reversed.png'], ['Black', 'furniconcepts-wordmark-black.png'], ['White', 'furniconcepts-wordmark-white.png']],
  },
  {
    title: 'Symbol', note: 'The F mark on its own', preview: kit('furniconcepts-symbol-color.png'), square: true,
    files: [['Colour', 'furniconcepts-symbol-color.png'], ['Reversed', 'furniconcepts-symbol-reversed.png'], ['Black', 'furniconcepts-symbol-black.png'], ['White', 'furniconcepts-symbol-white.png']],
  },
  {
    title: 'Colour palette', note: 'Tokens for design and code', swatches: CORE_COLORS.map((c) => c.hex),
    files: [['CSS', 'furniconcepts-colors.css'], ['JSON', 'furniconcepts-colors.json']],
  },
];

/* ---------- small parts ---------- */

const DownloadIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
);

function DownloadLink({ file, children }) {
  return (
    <a className="bg-dl" href={kit(file)} download>
      <DownloadIcon /> {children}
    </a>
  );
}

/** Click a value to copy it; the label confirms for a moment. */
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
    <button type="button" className="bg-copy" onClick={copy} aria-label={`Copy ${value}`}>
      {done ? 'Copied' : label}
    </button>
  );
}

function Head({ num, title, children }) {
  return (
    <div className="bg-head">
      <span className="bg-num">{String(num).padStart(2, '0')}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

/** Highlights the index entry for the section being read. */
function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0][0]);
  useEffect(() => {
    const els = SECTIONS.map(([id]) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return undefined;
    // the active section is the last one whose top has passed a line a third
    // of the way down the screen; at the very bottom it is the last section
    // ten rect reads per scroll event is cheap, so no frame throttling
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
    <nav className="bg-index" aria-label="Brand guidelines sections" ref={ref}>
      <span className="bg-index-title">Brand Guidelines</span>
      <ol>
        {SECTIONS.map(([id, label], i) => (
          <li key={id}>
            <a href={`#${id}`} className={active === id ? 'active' : undefined}>
              <span>{String(i + 1).padStart(2, '0')}</span>{label}
            </a>
          </li>
        ))}
      </ol>
      <a className="bg-index-kit" href={kit('furniconcepts-brand-kit.zip')} download>
        <DownloadIcon /> Brand kit (.zip)
      </a>
    </nav>
  );
}

/* ---------- sections ---------- */

function Principles() {
  return (
    <section className="bg-section" id="principles">
      <Head num={1} title="Principles">
        Four ideas sit behind every page, brochure and sign we make. When a design choice is unclear, go back to these.
      </Head>
      <div className="bg-principles">
        {PRINCIPLES.map(([title, text], i) => (
          <div className="bg-principle" key={title}>
            <span className="bg-principle-num">{i + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Symbol() {
  return (
    <section className="bg-section" id="symbol">
      <Head num={2} title="Symbol">
        The F mark is the first letter of our name, drawn as two forward-leaning planes: a green one above, a grey one below.
      </Head>
      <div className="bg-symbol">
        <div className="bg-card bg-symbol-stage">
          <img src={kit('furniconcepts-symbol-color.png')} alt="The Furniconcepts F symbol" />
        </div>
        <div className="bg-symbol-notes">
          <div className="bg-card bg-note">
            <span className="bg-dot" style={{ background: '#23AC88' }} />
            <h3>The upper plane</h3>
            <p>Furni Green. It stands for design, the idea and the finish a client sees first.</p>
          </div>
          <div className="bg-card bg-note">
            <span className="bg-dot" style={{ background: '#656A6C' }} />
            <h3>The lower plane</h3>
            <p>Furni Grey. It stands for structure, the engineering and delivery underneath every project.</p>
          </div>
          <div className="bg-card bg-note">
            <span className="bg-dot bg-dot-line" />
            <h3>The angle</h3>
            <p>Both planes lean forward at the same angle. Never redraw, flip or straighten them.</p>
          </div>
        </div>
      </div>
      <p className="bg-rule">Use the symbol alone only where the full name already appears nearby, or where space is too small for the wordmark: app icons, favicons, social avatars, embroidery and product labels.</p>
    </section>
  );
}

function Logo() {
  return (
    <section className="bg-section" id="logo">
      <Head num={3} title="Logo">
        Our logo pairs the F symbol with the name in two colours: “Furni” in grey, “concepts” in green. Use the supplied files only. Never retype it.
      </Head>

      <h3 className="bg-sub">Versions</h3>
      <div className="bg-logo-grid">
        <figure className="bg-card bg-logo-tile">
          <div className="bg-logo-stage light"><img src={kit('furniconcepts-logo-color.png')} alt="Furniconcepts primary logo in colour" /></div>
          <figcaption><span><strong>Primary</strong>With tagline. The default for most uses.</span><DownloadLink file="furniconcepts-logo-color.png">PNG</DownloadLink></figcaption>
        </figure>
        <figure className="bg-card bg-logo-tile">
          <div className="bg-logo-stage light"><img src={kit('furniconcepts-wordmark-color.png')} alt="Furniconcepts wordmark" /></div>
          <figcaption><span><strong>Wordmark</strong>Without tagline. For small sizes and tight spaces.</span><DownloadLink file="furniconcepts-wordmark-color.png">PNG</DownloadLink></figcaption>
        </figure>
        <figure className="bg-card bg-logo-tile">
          <div className="bg-logo-stage dark"><img src={kit('furniconcepts-logo-reversed.png')} alt="Furniconcepts logo reversed for dark backgrounds" /></div>
          <figcaption><span><strong>Reversed</strong>For Ink, Forest and dark photos.</span><DownloadLink file="furniconcepts-logo-reversed.png">PNG</DownloadLink></figcaption>
        </figure>
        <figure className="bg-card bg-logo-tile">
          <div className="bg-logo-stage green"><img src={kit('furniconcepts-logo-white.png')} alt="Furniconcepts logo in white" /></div>
          <figcaption><span><strong>Single colour</strong>White or black, for green grounds, print and engraving.</span><DownloadLink file="furniconcepts-logo-white.png">PNG</DownloadLink></figcaption>
        </figure>
      </div>

      <div className="bg-two">
        <div>
          <h3 className="bg-sub">Clear space</h3>
          <div className="bg-card bg-clear">
            <div className="bg-clear-box">
              <img src={kit('furniconcepts-wordmark-color.png')} alt="" />
              <span className="bg-clear-x t">x</span><span className="bg-clear-x r">x</span>
              <span className="bg-clear-x b">x</span><span className="bg-clear-x l">x</span>
            </div>
          </div>
          <p className="bg-rule">Keep space equal to <strong>x</strong>, the height of the symbol’s green plane, clear on every side. No text, edges or other logos inside it.</p>
        </div>
        <div>
          <h3 className="bg-sub">Minimum size</h3>
          <div className="bg-card bg-min">
            <div><img src={kit('furniconcepts-logo-color.png')} alt="" style={{ width: 160 }} /><span>Primary<br /><strong>160 px · 40 mm</strong></span></div>
            <div><img src={kit('furniconcepts-wordmark-color.png')} alt="" style={{ width: 100 }} /><span>Wordmark<br /><strong>100 px · 25 mm</strong></span></div>
            <div><img src={kit('furniconcepts-symbol-color.png')} alt="" style={{ width: 20 }} /><span>Symbol<br /><strong>20 px · 6 mm</strong></span></div>
          </div>
          <p className="bg-rule">Below 160 px the tagline cannot be read, so switch to the wordmark.</p>
        </div>
      </div>

      <h3 className="bg-sub">Misuse</h3>
      <div className="bg-misuse">
        {MISUSE.map(({ cls, label }) => (
          <figure className="bg-card bg-misuse-tile" key={cls}>
            <div className={`bg-misuse-stage ${cls}`}>
              <img src={kit('furniconcepts-wordmark-color.png')} alt="" />
            </div>
            <figcaption><span className="bg-x" aria-hidden="true">✕</span>{label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Color() {
  return (
    <section className="bg-section" id="color">
      <Head num={4} title="Colour">
        Green and grey come straight from the logo. Ink, Forest, Cream and Sand are the quiet colours around them. Click any value to copy it.
      </Head>

      <div className="bg-swatches">
        {CORE_COLORS.map((c) => (
          <div className={`bg-swatch${c.dark ? ' is-dark' : ''}`} key={c.hex} style={{ '--c': c.hex }}>
            <div className="bg-swatch-chip">
              <span className="bg-swatch-name">{c.name}</span>
              <span className="bg-swatch-role">{c.role}</span>
            </div>
            <dl>
              <div><dt>HEX</dt><dd><CopyValue value={c.hex} /></dd></div>
              <div><dt>RGB</dt><dd><CopyValue value={c.rgb} /></dd></div>
              <div><dt>CMYK</dt><dd><CopyValue value={c.cmyk} /></dd></div>
            </dl>
          </div>
        ))}
      </div>

      <h3 className="bg-sub">Proportion</h3>
      <div className="bg-proportion" aria-label="Colour proportion: Cream 60%, Ink 20%, Green 10%, Grey 6%, Forest 4%">
        <span style={{ flex: 60, background: '#FAF9F6', color: '#16211C' }}>Cream 60</span>
        <span style={{ flex: 20, background: '#16211C' }}>Ink 20</span>
        <span style={{ flex: 10, background: '#23AC88' }}>Green 10</span>
        <span style={{ flex: 6, background: '#656A6C' }}>6</span>
        <span style={{ flex: 4, background: '#16332A' }} />
      </div>
      <p className="bg-rule">Mostly light and calm. Green is an accent for buttons, links, eyebrows and icons, never a full page background behind long text.</p>

      <h3 className="bg-sub">Ramps</h3>
      {Object.entries(RAMPS).map(([name, steps]) => (
        <div className="bg-ramp" key={name}>
          <span className="bg-ramp-name">{name}</span>
          <div className="bg-ramp-steps">
            {steps.map((hex, i) => (
              <div className={`bg-ramp-step${i >= 4 ? ' is-dark' : ''}${i === 4 ? ' is-core' : ''}`} style={{ background: hex }} key={hex}>
                <span>{(i + 1) * 100}</span>
                <CopyValue value={hex} />
              </div>
            ))}
          </div>
        </div>
      ))}

      <h3 className="bg-sub">Contrast</h3>
      <div className="bg-contrast">
        {CONTRAST.map((c) => (
          <div className="bg-card bg-contrast-row" key={c.label}>
            <span className="bg-contrast-chip" style={{ background: c.bg, color: c.fg }}>Aa</span>
            <span className="bg-contrast-label">{c.label}</span>
            <span className="bg-contrast-ratio">{c.ratio}:1</span>
            <span className={`bg-contrast-pass${c.pass.length > 3 ? ' warn' : ''}`}>{c.pass}</span>
          </div>
        ))}
      </div>
      <p className="bg-rule">Furni Green is too light for small text on light backgrounds. For green text under 24 px, use Green 700 <code>#166A54</code>.</p>
      <div className="bg-dl-row">
        <DownloadLink file="furniconcepts-colors.css">CSS tokens</DownloadLink>
        <DownloadLink file="furniconcepts-colors.json">JSON tokens</DownloadLink>
      </div>
    </section>
  );
}

function Typography() {
  return (
    <section className="bg-section" id="typography">
      <Head num={5} title="Typography">
        Two typefaces: Euclid Circular B for headings, Montserrat for everything you read at length.
      </Head>
      <div className="bg-two">
        <div className="bg-card bg-face primary">
          <span className="bg-face-aa">Aa</span>
          <h3>Euclid Circular B</h3>
          <p>Primary. Headings, navigation, buttons and numbers. Licensed from Swiss Typefaces.</p>
          <div className="bg-weights">
            {[[300, 'Light'], [400, 'Regular'], [500, 'Medium'], [600, 'SemiBold'], [700, 'Bold']].map(([w, n]) => (
              <span style={{ fontWeight: w }} key={w}>{n}</span>
            ))}
          </div>
          <p className="bg-glyphs">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 &amp; ? ! @ ( ) %</p>
        </div>
        <div className="bg-card bg-face secondary">
          <span className="bg-face-aa">Aa</span>
          <h3>Montserrat</h3>
          <p>Secondary. Body copy, labels, captions and forms. Free from Google Fonts.</p>
          <div className="bg-weights">
            {[[300, 'Light'], [400, 'Regular'], [500, 'Medium'], [600, 'SemiBold'], [700, 'Bold']].map(([w, n]) => (
              <span style={{ fontWeight: w }} key={w}>{n}</span>
            ))}
          </div>
          <p className="bg-glyphs">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 &amp; ? ! @ ( ) %</p>
          <a className="bg-dl" href="https://fonts.google.com/specimen/Montserrat" target="_blank" rel="noopener noreferrer">Get Montserrat <Arrow size={12} /></a>
        </div>
      </div>

      <h3 className="bg-sub">Hierarchy</h3>
      <div className="bg-scale">
        {TYPE_SCALE.map((t) => (
          <div className="bg-scale-row" key={t.style}>
            <div className="bg-scale-meta">
              <strong>{t.style}</strong>
              <span>{t.font === 'primary' ? 'Euclid' : 'Montserrat'} · {t.size}px · {t.weight}</span>
            </div>
            <p
              className="bg-scale-sample"
              style={{
                fontFamily: `var(--font-${t.font})`,
                fontSize: `clamp(${Math.min(t.size, 15)}px, ${t.size / 14}vw, ${t.size}px)`,
                fontWeight: t.weight,
                letterSpacing: t.track,
                color: t.green ? '#166A54' : undefined,
              }}
            >
              {t.sample}
            </p>
          </div>
        ))}
      </div>
      <p className="bg-rule">Use sentence case or title case for headings, never all capitals except eyebrows. Keep body text left aligned at 15 to 17 px with a line height of 1.5.</p>
    </section>
  );
}

function Photography() {
  return (
    <section className="bg-section" id="photography">
      <Head num={6} title="Photography">
        Our photos are our proof. We show real, finished projects, photographed clearly and in natural light.
      </Head>
      <div className="bg-photos">
        {PHOTO_THEMES.map((p, i) => (
          <figure className="bg-photo" key={p.title}>
            <div className="bg-photo-media"><img src={p.img} alt={p.title} loading="lazy" /></div>
            <figcaption>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <strong>{p.title}</strong>
              {p.text}
            </figcaption>
          </figure>
        ))}
      </div>
      <h3 className="bg-sub">Avoid</h3>
      <ul className="bg-avoid">
        {PHOTO_AVOID.map((a) => <li key={a}><span className="bg-x" aria-hidden="true">✕</span>{a}</li>)}
      </ul>
    </section>
  );
}

function Voice() {
  return (
    <section className="bg-section" id="voice">
      <Head num={7} title="Voice">
        We write the way a good project manager talks: clear, sure of the facts, and focused on what the client needs next.
      </Head>
      <div className="bg-voice">
        {VOICE.map((v) => (
          <div className="bg-card bg-note" key={v.title}>
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </div>
        ))}
      </div>
      <h3 className="bg-sub">Write it like this</h3>
      <div className="bg-dodont">
        <div className="bg-dodont-head"><span className="do">Do</span><span className="dont">Don’t</span></div>
        {WRITING_RULES.map(([good, bad]) => (
          <div className="bg-dodont-row" key={good}>
            <span className="do">{good}</span>
            <span className="dont">{bad}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function InUse() {
  return (
    <section className="bg-section" id="in-use">
      <Head num={8} title="In Use">
        How the pieces come together on everyday materials.
      </Head>
      <div className="bg-inuse">
        <div className="bg-card bg-mock bg-mock-card">
          <div className="bg-bizcard front">
            <img src={kit('furniconcepts-symbol-color.png')} alt="" className="bg-bizcard-mark" />
            <div>
              <strong>Your Name</strong>
              <span>Project Manager</span>
            </div>
            <div className="bg-bizcard-contact">
              <span>+971 50 000 0000</span>
              <span>letstalk@furniconcepts.com</span>
              <span>furniconcepts.com</span>
            </div>
          </div>
          <div className="bg-bizcard back">
            <img src={kit('furniconcepts-logo-reversed.png')} alt="" />
          </div>
          <span className="bg-mock-label">Business card</span>
        </div>

        <div className="bg-card bg-mock bg-mock-social">
          <div className="bg-social">
            <img src="/images/projects/furniconcept-lab-showroom/banner.webp" alt="" />
            <div className="bg-social-copy">
              <span className="bg-social-eyebrow">NEW PROJECT</span>
              <strong>Furniconcept Lab Showroom, Dubai</strong>
            </div>
            <img src={kit('furniconcepts-symbol-white.png')} alt="" className="bg-social-mark" />
          </div>
          <span className="bg-mock-label">Social post</span>
        </div>

        <div className="bg-card bg-mock bg-mock-sign">
          <div className="bg-sign">
            <img src={kit('furniconcepts-logo-reversed.png')} alt="" />
          </div>
          <span className="bg-mock-label">Signage</span>
        </div>

        <div className="bg-card bg-mock bg-mock-email">
          <div className="bg-email">
            <p>Kind regards,</p>
            <strong>Your Name</strong>
            <span>Project Manager, Furniconcepts</span>
            <span className="bg-email-line">+971 50 000 0000 · furniconcepts.com</span>
            <img src={kit('furniconcepts-wordmark-color.png')} alt="" />
          </div>
          <span className="bg-mock-label">Email signature</span>
        </div>
      </div>
    </section>
  );
}

function Downloads() {
  return (
    <section className="bg-section" id="downloads">
      <Head num={9} title="Downloads">
        Everything on this page in one place. Transparent PNGs at full resolution.
      </Head>
      <div className="bg-downloads">
        {DOWNLOADS.map((d) => (
          <div className="bg-card bg-download" key={d.title}>
            <div className={`bg-download-preview${d.square ? ' square' : ''}`}>
              {d.preview && <img src={d.preview} alt="" />}
              {d.swatches && (
                <div className="bg-download-swatches">
                  {d.swatches.map((h) => <span style={{ background: h }} key={h} />)}
                </div>
              )}
            </div>
            <h3>{d.title}</h3>
            <p>{d.note}</p>
            <div className="bg-dl-row">
              {d.files.map(([label, file]) => <DownloadLink file={file} key={file}>{label}</DownloadLink>)}
            </div>
          </div>
        ))}
      </div>
      <a className="cta bg-kit-cta" href={kit('furniconcepts-brand-kit.zip')} download>
        <DownloadIcon /> Download the full brand kit (.zip)
      </a>
    </section>
  );
}

function Help() {
  return (
    <section className="bg-section" id="help">
      <Head num={10} title="Get Help">
        Not sure if something is on brand? Ask us before it goes to print.
      </Head>
      <div className="bg-help">
        <a className="bg-card bg-help-card" href="mailto:letstalk@furniconcepts.com?subject=Brand%20review">
          <span>01</span><strong>Brand review</strong>Send us a draft and we will check it against these guidelines.<Arrow size={14} />
        </a>
        <a className="bg-card bg-help-card" href="mailto:letstalk@furniconcepts.com?subject=Brand%20asset%20request">
          <span>02</span><strong>Asset requests</strong>Need a vector logo, fonts or a format not listed here? Ask for it.<Arrow size={14} />
        </a>
        <a className="bg-card bg-help-card" href="mailto:letstalk@furniconcepts.com?subject=Press%20enquiry">
          <span>03</span><strong>Press and partners</strong>Using our name in an article, case study or co-branded piece.<Arrow size={14} />
        </a>
      </div>
    </section>
  );
}

export default function BrandGuidelines() {
  useReveal(REVEAL_GROUPS);
  const active = useActiveSection();

  return (
    <div className="home2 brand-guide-page">
      <SiteHeader onHome={false} active="About Us" />
      <Hero
        image="/images/projects/furniconcept-lab-showroom/banner.webp"
        crumbs={[['Home', '/'], ['About Us', '/about']]}
        title="Brand Guidelines"
        text="Our logo, colours, type and voice, and how to use them well. Free to download for partners, press and our own teams."
      />
      <div className="wrap bg-layout">
        <Index active={active} />
        <main className="bg-content">
          <Principles />
          <Symbol />
          <Logo />
          <Color />
          <Typography />
          <Photography />
          <Voice />
          <InUse />
          <Downloads />
          <Help />
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}
