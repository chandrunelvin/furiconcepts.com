import { useEffect, useRef, useState } from 'react';
import { useMarquee } from '../lib/marquee.js';
import { useParallax } from '../lib/parallax.js';
import { useReveal } from '../lib/reveal.js';
import { useStepRail } from '../lib/stepRail.js';
import { prefersReducedMotion } from '../lib/scroll.js';
import { Arrow, BRAND_MENU, Diagonal, SiteFooter, SiteHeader, SocialRow } from '../components/Home2Chrome.jsx';
import { formatDate } from '../components/BlogParts.jsx';
import { ARTICLES as BLOG_ARTICLES } from '../data/blog.js';
import { getBrand } from '../data/brands.js';
import { TOP_CATEGORIES } from '../data/categories.js';
import { BRAND_FILES } from '../data/brandProfiles.js';
import { FC_COLLECTIONS } from '../data/fcProfiles.js';
import { PROFILES } from '../data/profiles.js';
import { Link } from '../router.jsx';
import '../styles/home2.css';

const img = (id, w) => `https://images.unsplash.com/photo-${id}?fm=jpg&q=80&w=${w}&auto=format&fit=crop`;

/** Photography from Cavaletti, the brand Furniconcepts represents. */
const cav = (name) => `/images/cavaletti/${name}.jpg`;
const common = (name) => `/images/common/${name}.jpg`;

/** Hero background video; the first frame photo shows while it loads. */
const HERO_VIDEO = '/videos/home-hero-video.mp4';
const HERO_POSTER = '/images/common/hero1.webp';

/**
 * The Download Profiles brands, each card led by its chosen image (profiles.js
 * `card`) and opening that brand's downloads page.
 */
const DOWNLOADS = PROFILES.map((p) => {
  const slug = p.path.split('/').pop();
  const files = slug === 'furniconcepts'
    ? FC_COLLECTIONS.flatMap((c) => c.files)
    : BRAND_FILES[slug]?.files ?? [];
  return { name: p.name, title: p.title, path: p.path, cover: p.card ?? files[0]?.cover ?? p.cover, position: p.cardPosition, count: files.length };
});

/**
 * Each brand card uses a prepared image in /images/brand-cards/<slug>.webp:
 * the product cropped tight and centred on a white square so every product
 * covers the same area, whatever its shape. Broad Power's card shows the
 * PD3 2S2 106 and Cavaletti's the Velo chair. A brand without a prepared image falls back to its first product.
 */
const CARD_IMAGES = new Set([
  'cavaletti', 'gebbwork', 'leadcom', 'forma5', 'broad-power', 'musepod', 'zumbooth', 'libero-italy', 'nitrocare',
  'jwesys', 'audia-italia', 'scab-italy', 'markant', 'worklyffe', 'parin', 'bestuhl', 'merryfair', 'safe-lockers',
  'penworkers', 'versalink', 'teachmint', 'konektra', 'cms-electracom', 'phoenix', 'omt', 'dogus',
]);

/** The partner brands, in the Brands menu order, each shown by its lead product. */
const BRAND_CARDS = BRAND_MENU.map((m) => {
  const slug = m.path.split('/').pop();
  const brand = getBrand(slug);
  const src = CARD_IMAGES.has(slug) ? `/images/brand-cards/${slug}.webp` : brand?.products.items[0]?.image;
  return { name: m.label, path: m.path, logo: trimmedLogo(m.logo), src, prepared: CARD_IMAGES.has(slug) };
});

/** The same logo with its empty margin cropped off (see /images/brand-logo/trim). */
function trimmedLogo(src) {
  if (!src || src.endsWith('.svg')) return src; // vector logos have no empty margin to crop
  const file = src.split('/').pop().replace(/\.\w+$/, '.png');
  return `/images/brand-logo/trim/${file}`;
}

/** The category pages, in the Categories menu order, each led by its hero photo. */
const SPACES = TOP_CATEGORIES.map((c) => ({ name: c.name, path: c.path, src: c.card ?? c.hero }));

/* figures as furniconcepts.com states them: founded in Oman in 1995 (Our
   Journey), now in 5 countries with 350+ clients (home page) */
const STATS = [
  { num: '30+', label: 'Years of Experience' },
  { num: '350+', label: 'Clients Served' },
  { num: '5+', label: 'Countries' },
];

/** The journal shows the newest posts from the blog. */
/** The latest articles for the journal slider, newest first. */
/** Press coverage and collaborations, as the Spotlight section on furniconcepts.com lists them. */
const spot = (name) => `/images/spotlight/${name}`;
const SPOTLIGHT = [
  {
    source: 'Oneindia Malayalam', tag: 'In The Press', date: 'Nov 2026',
    href: 'https://malayalam.oneindia.com/partner-content/what-to-consider-when-choosing-furniture-for-hospitals-insights-from-furni-concepts-experience-605341.html',
    src: spot('oneindia-malayalam.jpg'),
    title: 'What to Consider When Choosing Furniture for Hospitals: Insights from Furniconcepts’ Experience',
    text: 'A Malayalam feature on choosing hospital furniture, from exam tables and patient beds to seating for staff and visitors, drawn from Furniconcepts’ healthcare projects.',
  },
  {
    source: 'Oneindia Bengali', tag: 'In The Press', date: 'Nov 2026',
    href: 'https://bengali.oneindia.com/partner-content/furniconcepts-acoustic-pods-private-space-open-offices-kodesk-bengali-012-310231.html',
    src: spot('oneindia-bengali.jpg'),
    title: 'Every Open Office Needs a Quiet Room: The Furniconcepts Experience',
    text: 'A Bengali feature on how Furniconcepts uses acoustic pods to create quiet, private space inside open-plan offices such as KoDesk.',
  },
  {
    source: 'Daksha Telugu', tag: 'In The Press', date: 'Nov 2026',
    href: 'https://dakshatelugu.com/furniconcepts-karporet-diggajalaku-sari-jodi-ga-jad-tu-e-pharni-kansepts',
    src: spot('daksha-telugu.jpg'),
    title: 'Furniconcepts: The Right Match for Corporate Leaders, From Z to A',
    text: 'A Telugu feature on Furniconcepts’ work for large corporate offices in Hyderabad, including the multi-floor fit-out for Redington.',
  },
  {
    source: 'Gujarati Jagran', tag: 'In The Press', date: 'Nov 2026',
    href: 'https://www.gujaratijagran.com/business/furniconcepts-office-furniture-indian-client-experience-delivery-timeline-1978847',
    src: spot('gujarati-jagran.jpg'),
    title: 'A Deadline Is a Promise: Indian Clients on Working With Furniconcepts',
    text: 'A Gujarati feature on delivery timelines, with clients such as Trinity Foods and Adroit Interiors describing on-time installation and site coordination.',
  },
  {
    source: 'Oneindia Kannada', tag: 'In The Press', date: 'Nov 2026',
    href: 'https://kannada.oneindia.com/partner-content/office-furniture-furniconcepts-best-fit-for-offices-looks-elegant-comfortable-affordable-prizes-h-473499.html',
    src: spot('oneindia-kannada.jpg'),
    title: 'Adapting to Change in Office Fit-Outs: What the Furniconcepts Experience Shows',
    text: 'A Kannada feature on how Furniconcepts handles late layout changes in office fit-outs, told through an Indian client’s corporate office project.',
  },
  {
    source: 'Sanjevani', tag: 'In The Press', date: 'Nov 2026',
    href: 'https://sanjevani.com/an-overview-of-healthcare-furniture/',
    src: spot('sanjevani.jpg'),
    title: 'An Overview of Healthcare Furniture',
    text: 'A Kannada feature on why hospital beds, exam tables, carts and attendant seating matter to patients, medical staff and families.',
  },
  {
    source: 'Lokmat', tag: 'In The Press', date: 'Oct 2026',
    href: 'https://www.lokmat.com/lifeline/furniconcepts-flexible-and-efficient-design-approach-to-kodesk-co-working-space-in-chennai-a-a719/',
    src: spot('lokmat.jpg'),
    title: 'Furniconcepts’ Flexible and Efficient Design Approach to KoDesk Co-Working Space in Chennai',
    text: 'A Marathi feature on how the KoDesk co-working space was planned around flexibility, comfort and the facilities a full working day needs.',
  },
  {
    source: 'Oneindia Hindi', tag: 'In The Press', date: 'Oct 2026',
    href: 'https://hindi.oneindia.com/partner-content/furniconcepts-auditorium-seating-supplier-india-schools-corporate-halls-012-1668447.html',
    src: spot('oneindia.jpg'),
    title: 'Furniconcepts Auditorium Seating: India’s Top Supplier for Schools, Colleges & Corporate Halls',
    text: 'As demand for auditorium seating grows across India, Furniconcepts delivers ergonomic, durable seating for schools, colleges and corporate halls.',
  },
  {
    source: 'Dinakaran', tag: 'In The Press', date: 'Oct 2026',
    href: 'https://www.dinakaran.com/news/office-furniture-for-everyone-from-startups-to-corporates',
    src: spot('dinakaran.jpg'),
    title: 'Office Furniture for Everyone, from Startups to Corporates',
    text: 'A Tamil feature on the new demands in office furniture, and how workplaces from startups to corporates are being furnished for them.',
  },
  {
    source: 'Indulge Express', tag: 'In The Press', date: 'Nov 2025',
    href: 'https://www.indulgexpress.com/indulge-connect-digital-covers/2025/Nov/03/furniconcepts-designing-spaces-defining-standards',
    src: spot('indulge-express.jpg'),
    title: 'Furniconcepts: Designing Spaces, Defining Standards',
    text: 'In today’s fast-changing world, where offices are no longer just workplaces but extensions of identity and culture, Furniconcepts stands as a symbol of design innovation…',
  },
  {
    source: 'Startup Story', tag: 'In The Press', date: 'Mar 2026',
    href: 'https://startupstorymedia.com/furniconcepts-building-worldwide-furniture-solutions-since-1995/?amp=1',
    src: spot('startup-story.jpg'),
    title: 'Furniconcepts: Building Worldwide Furniture Solutions Since 1995',
    text: 'Furniconcepts began as a small business in the Sultanate of Oman and has grown into a recognized name in multiple countries across Asia and the Middle East.',
  },
  {
    source: 'Newstrack English', tag: 'In The Press', date: 'Read Article',
    href: 'https://english.newstrack.com/world-news/furniconcepts-crafting-global-spaces-through-new-ideas-people-and-purpose-591082',
    src: spot('newstrack-logo.png'), logo: true,
    title: 'Furniconcepts: Crafting Global Spaces Through New Ideas, People and Purpose',
    text: 'A feature on Newstrack English covering Furniconcepts’ journey of crafting global spaces through fresh ideas, people and purpose.',
  },
  {
    source: 'Comfi · LinkedIn', tag: 'Collaboration', date: 'View Post',
    href: 'https://www.linkedin.com/posts/comfi-ai_comfi-x-furniconcepts-activity-7439580325204144128-e5oH',
    src: spot('comfi-logo.png'), logo: true,
    title: 'Comfi × Furniconcepts',
    text: 'A collaboration spotlight shared by Comfi on LinkedIn, featuring their partnership with Furniconcepts.',
  },
  {
    source: 'Hello Entrepreneurs', tag: 'In The Press', date: 'Feb 2026',
    href: 'https://helloentrepreneurs.com/brand-saga/furniconcepts-crafting-global-furniture-solutions-since-1995-77427/',
    src: spot('hello-entrepreneurs.webp'),
    title: 'Furniconcepts: Crafting Global Furniture Solutions Since 1995',
    text: 'In 2021, the company underwent a complete rebranding and restructuring under the unified identity of Furniconcepts, marking a strategic shift toward…',
  },
];

const JOURNAL = [...BLOG_ARTICLES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 10);

/**
 * The journal's article rail: a native scroller (swipe, drag, wheel) that
 * snaps card by card, with arrows that page it.
 */
function JournalSlider({ articles }) {
  const rail = useRef(null);
  const [state, setState] = useState({ prev: false, next: true });
  /** Pauses autoplay for a moment; set by the effect, called by the arrows. */
  const quiet = useRef(() => {});

  useEffect(() => {
    const el = rail.current;
    if (!el) return undefined;
    const sync = () => {
      setState({
        prev: el.scrollLeft > 4,
        next: el.scrollLeft < el.scrollWidth - el.clientWidth - 4,
      });
    };
    sync();
    el.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);

    // autoplay: one card every few seconds, back to the start after the last;
    // paused while hovered or focused, and briefly after a swipe, wheel or click
    let held = false;
    let quietUntil = 0;
    const hold = () => { held = true; };
    const release = () => { held = false; };
    const holdBriefly = () => { quietUntil = Date.now() + 5000; };
    el.addEventListener('mouseenter', hold);
    el.addEventListener('mouseleave', release);
    el.addEventListener('focusin', hold);
    el.addEventListener('focusout', release);
    el.addEventListener('touchstart', holdBriefly, { passive: true });
    el.addEventListener('wheel', holdBriefly, { passive: true });
    quiet.current = holdBriefly;

    const timer = prefersReducedMotion()
      ? 0
      : setInterval(() => {
        if (held || document.hidden || Date.now() < quietUntil) return;
        const card = el.firstElementChild;
        if (!card) return;
        if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 4) {
          el.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          el.scrollBy({ left: card.getBoundingClientRect().width + 16, behavior: 'smooth' });
        }
      }, 3500);

    return () => {
      clearInterval(timer);
      el.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
      el.removeEventListener('mouseenter', hold);
      el.removeEventListener('mouseleave', release);
      el.removeEventListener('focusin', hold);
      el.removeEventListener('focusout', release);
      el.removeEventListener('touchstart', holdBriefly);
      el.removeEventListener('wheel', holdBriefly);
    };
  }, []);

  const page = (dir) => {
    const el = rail.current;
    quiet.current();
    if (el) el.scrollBy({ left: dir * el.clientWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };
  return (
    <>
      <div className="journal-controls">
        <Link to="/blogs.php" className="link-arrow">View All Articles <Arrow /></Link>
        <div className="journal-nav">
          <button type="button" aria-label="Previous articles" disabled={!state.prev} onClick={() => page(-1)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6" /></svg>
          </button>
          <button type="button" aria-label="Next articles" disabled={!state.next} onClick={() => page(1)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
          </button>
        </div>
      </div>
      <div className="articles" ref={rail}>
        {articles.map((article) => (
          <Link to={article.path} className="article-card" key={article.slug}>
            <div className="article-thumb">
              <img src={article.image} alt={article.title} loading="lazy" />
            </div>
            <div className="article-body">
              <div className="article-date">{formatDate(article.date)}</div>
              <div className="article-title">{article.title}</div>
              <span className="link-arrow">Read <Arrow size={12} width={2.6} /></span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

/**
 * Blocks fade up the first time they scroll into view. One observer walks a
 * list of selectors instead of wrapping every block, so the markup stays flat;
 * siblings inside a group get a short cascade.
 */
const REVEAL_GROUPS = [
  '.features .feature',
  '#collections .split-intro, #collections .coll-viewport',
  '.lifestyle-copy, .lifestyle .stat',
  '.crafted-band .crafted-media, .crafted-band .detail-card',
  '#spaces .split-intro, #spaces .spaces-viewport',
  '#catalogs .head-row, #catalogs .catalog-note',
  '#catalogs .catalog-viewport',
  '#spotlight .head-row, #spotlight .spot-viewport',
  '.journal-media, .journal-panel > .eyebrow, .journal-panel > h2, .journal-panel > p, .journal-panel > .link-arrow',
  '.journal-panel .article-card',
  '.newsletter-media, .newsletter-body',
  'footer .footer-brand, footer .footer-col, footer .footer-bottom',
];

export default function Home2() {
  const heroVideo = useRef(null);
  useReveal(REVEAL_GROUPS);
  const heroLayer = useParallax(0.25);
  const bannerLayer = useParallax(0.35);
  const journalLayer = useParallax(0.2);
  const craftedLayer = useParallax(0.18);
  const collRail = useMarquee({ speed: 40 });
  const spacesRail = useMarquee({ speed: 40 });
  const catalogRail = useStepRail({ interval: 3500 });
  const spotRail = useStepRail({ interval: 4000 });

  useEffect(() => {
    const v = heroVideo.current;
    if (!v || prefersReducedMotion()) return;
    v.play().catch(() => {});
  }, []);

  return (
    <div className="home2">
      <SiteHeader />

      <section className="hero" id="top">
        <div className="hero-text">
          <div className="wrap hero-copy">
          <h1>
            Commercial &amp; Office Furniture Supplier <span className="accent">in Dubai &amp; the UAE</span>
          </h1>
          <p>One stop solutions for every space</p>
          <Link to="/categories" className="btn-primary">Explore Categories <Arrow /></Link>
          </div>
        </div>
        <div className="hero-media">
          <div className="img-parallax" ref={heroLayer}>
            <video
              ref={heroVideo}
              className="hero-video"
              src={HERO_VIDEO}
              poster={HERO_POSTER}
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      <section className="features">
        <div className="wrap">
          <div className="feature">
            <svg className="ficon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 3h12l4 6-10 13L2 9z" /><path d="M11 3 8 9l4 13 4-13-3-6" /><path d="M2 9h20" />
            </svg>
            <div>
              <h4>Premium Quality Materials</h4>
              <p>Crafted for durability and everyday living.</p>
            </div>
          </div>
          <div className="feature">
            <svg className="ficon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 9V6a2 2 0 00-2-2H7a2 2 0 00-2 2v3" /><path d="M3 11v5a2 2 0 002 2h14a2 2 0 002-2v-5a2 2 0 00-4 0v2H7v-2a2 2 0 00-4 0z" /><path d="M5 18v2M19 18v2" />
            </svg>
            <div>
              <h4>Modern &amp; Functional Design</h4>
              <p>Made for the way you live and work today.</p>
            </div>
          </div>
          <div className="feature">
            <svg className="ficon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 20A7 7 0 019.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
            <div>
              <h4>Sustainable Approach</h4>
              <p>Thoughtful choices for a better tomorrow.</p>
            </div>
          </div>
          <div className="feature">
            <svg className="ficon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 14v-3a9 9 0 0118 0v3" /><path d="M3 11h3a2 2 0 012 2v3a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><path d="M21 11h-3a2 2 0 00-2 2v3a2 2 0 002 2h1a2 2 0 002-2z" /><path d="M21 16v1a4 4 0 01-4 4h-5" />
            </svg>
            <div>
              <h4>End-to-End Support</h4>
              <p>From selection to aftercare, we&apos;re with you always.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="collections">
        <div className="wrap">
          <div className="split">
            <div className="split-intro">
              <div className="eyebrow">Our Brands</div>
              <h2>Brands We Represent</h2>
              <p>Furniconcepts is the regional partner for {BRAND_CARDS.length} specialist furniture brands, from ergonomic seating and acoustic pods to auditorium, hospital and hospitality furniture.</p>
              <Link to={BRAND_CARDS[0].path} className="link-arrow">Explore Our Brands <Arrow /></Link>
            </div>
            <div className="coll-viewport" ref={collRail}>
              <div className="coll-track" style={{ '--n': BRAND_CARDS.length }}>
                {[...BRAND_CARDS, ...BRAND_CARDS].map((brand, i) => (
                  <Link
                    to={brand.path}
                    className="coll-card brand-coll-card"
                    key={`${brand.name}-${i}`}
                    aria-hidden={i >= BRAND_CARDS.length}
                    tabIndex={i >= BRAND_CARDS.length ? -1 : undefined}
                  >
                    <div className="coll-thumb">
                      {brand.src && <img className={brand.prepared ? 'is-prepared' : undefined} src={brand.src} alt={`${brand.name} product`} loading="lazy" />}
                    </div>
                    <div className="coll-label">
                      {brand.logo
                        ? <img className="brand-coll-name" src={brand.logo} alt={brand.name} loading="lazy" />
                        : brand.name}
                      <Arrow />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="lifestyle" id="about">
        <div className="bg-parallax" ref={bannerLayer}>
          <img src="/images/common/lifestyle-office-bg.webp" alt="Executive office with leather chairs and a city skyline view" />
        </div>
        <div className="overlay" />
        <div className="wrap lifestyle-inner">
          <div className="lifestyle-spacer" aria-hidden="true" />
          <div className="lifestyle-copy">
            <h2>
              More Than<br />Furniture.<br />It&apos;s a <span className="accent">Lifestyle.</span>
            </h2>
            <p>
              At Furniconcepts, we believe great spaces inspire better work. Since 1995 we have furnished
              offices, hotels and public spaces <span className="accent">with comfort</span>, style and function.
            </p>
          </div>
          <div className="stats">
            {STATS.map((stat) => (
              <div className="stat" key={stat.label}>
                <div className="num">{stat.num}</div>
                <div className="label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- crafted band ---- hidden for now; remove this comment wrapper to show it again
      <section className="section crafted-band">
          <div className="crafted-media">
            <div className="img-parallax" ref={craftedLayer}>
              <img src={common('crafted-precision')} alt="Green armchair and ottoman in a daylit concrete interior" loading="lazy" />
            </div>
            <div className="overlay" />
            <div className="crafted-text">
              <h3>Crafted<br />With Precision</h3>
              <p>We only partner with manufacturers who design, test and certify to international standards — so every chair, desk and pod we supply is built for years of daily use, and installed by our own team.</p>
              <Link to="/about" className="btn-outline">Learn More About Us <Arrow size={13} /></Link>
            </div>
          </div>
          <div className="crafted-side">
            <Link to="/projects" className="detail-card wood">
              <img src={common('quality-detail')} alt="Close-up of quality furniture craftsmanship" loading="lazy" />
              <div className="detail-row">
                <div>
                  <h4>Quality in Every Detail</h4>
                  <p className="detail-sub">ISO 9001:2015 certified, with BIFMA-standard partner ranges. See it in our completed projects.</p>
                </div>
                <span className="detail-arrow"><Diagonal /></span>
              </div>
            </Link>
            <Link to="/acoustic-solutions.php" className="detail-card fabric">
              <img src={common('sustainable')} alt="Sustainable, certified office furniture materials" loading="lazy" />
              <div className="detail-row">
                <div>
                  <h4>Sustainable for a Greener Tomorrow</h4>
                  <p className="detail-sub">GREENGUARD-certified pods, FSC-certified boards and recycled-content ranges.</p>
                </div>
                <span className="detail-arrow"><Diagonal /></span>
              </div>
            </Link>
          </div>
      </section>
      */}

      <section className="section" id="spaces">
        <div className="wrap">
          <div className="split">
            <div className="split-intro">
              <div className="eyebrow">Our Categories</div>
              <h2>Furniture for Every Space</h2>
              <Link to="/categories" className="link-arrow">Explore Categories <Arrow /></Link>
            </div>
            <div className="spaces-viewport" ref={spacesRail}>
              <div className="spaces-track" style={{ '--n': SPACES.length }}>
                {[...SPACES, ...SPACES].map((space, i) => (
                  <Link
                    to={space.path}
                    className="space-card"
                    key={`${space.name}-${i}`}
                    aria-hidden={i >= SPACES.length}
                    tabIndex={i >= SPACES.length ? -1 : undefined}
                  >
                    <div className="space-thumb"><img src={space.src} alt={space.name} loading="lazy" /></div>
                    <div className="coll-label">{space.name} <Arrow /></div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- brand catalogues ---- hidden for now; remove this comment wrapper to show it again
      <section className="section catalogs" id="catalogs">
        <div className="wrap">
          <div className="head-row">
            <div>
              <div className="eyebrow">Brand Catalogues</div>
              <h2>Catalogs From Every Brand We Represent</h2>
            </div>
            <p>{DOWNLOADS.length} brands, one place. Open a brand to browse and download its current catalogues and profiles.</p>
          </div>
          <div className="catalog-rail">
          <button type="button" className="rail-arrow prev" aria-label="Previous catalogue" onClick={catalogRail.prev}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6" /></svg>
          </button>
          <button type="button" className="rail-arrow next" aria-label="Next catalogue" onClick={catalogRail.next}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
          </button>
          <div className="catalog-viewport is-stepped" ref={catalogRail.ref}>
            <div className="catalog-track">
              {DOWNLOADS.map((item) => (
                <Link to={item.path} className="catalog-card" key={item.path}>
                  <div className="catalog-cover">
                    <img src={item.cover} alt={`${item.name} catalogue cover`} loading="lazy" style={item.position ? { objectPosition: item.position } : undefined} />
                    <span className="catalog-badge">PDF</span>
                    <span className="catalog-hover">
                      <span className="catalog-dl">View Catalogues <Arrow size={14} /></span>
                    </span>
                  </div>
                  <div className="catalog-body">
                    <div className="catalog-brand">{item.name}</div>
                    <div className="catalog-title">{item.title}</div>
                    <div className="catalog-meta">
                      <span>{item.count ? `${item.count} ${item.count === 1 ? 'catalogue' : 'catalogues'}` : 'Brand page'}</span>
                      <span className="dot" aria-hidden="true" />
                      <span>Free download</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          </div>
          <div className="catalog-note">
            <p>Looking for a brand or product not listed here? We will send the current edition straight to your inbox.</p>
            <Link to="/download-profiles" className="link-arrow">Request a Catalogue <Arrow /></Link>
          </div>
        </div>
      </section>
      */}

      <section className="section spotlight" id="spotlight">
        <div className="wrap">
          <div className="head-row">
            <div>
              <div className="eyebrow">Spotlight</div>
              <h2>Furniconcepts In The News</h2>
            </div>
          </div>
          <div className="catalog-rail">
          <button type="button" className="rail-arrow prev" aria-label="Previous story" onClick={spotRail.prev}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6" /></svg>
          </button>
          <button type="button" className="rail-arrow next" aria-label="Next story" onClick={spotRail.next}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
          </button>
          <div className="spot-viewport" ref={spotRail.ref}>
            <div className="spot-track">
              {SPOTLIGHT.map((item) => (
                <a href={item.href} className="spot-card" key={item.href} target="_blank" rel="noopener noreferrer">
                  <div className={item.logo ? 'spot-img is-logo' : 'spot-img'}>
                    <img src={item.src} alt={item.source} loading="lazy" />
                  </div>
                  <div className="spot-body">
                    <div className="spot-meta">
                      <span className="spot-source">{item.source}</span>
                      <span className="spot-tag">{item.tag}</span>
                    </div>
                    <h3 className="spot-title">{item.title}</h3>
                    <p className="spot-text">{item.text}</p>
                    <span className="spot-date">{item.date} <Arrow size={12} width={2.6} /></span>
                  </div>
                </a>
              ))}
            </div>
          </div>
          </div>
        </div>
      </section>

      <section className="journal" id="journal">
        <div className="journal-grid">
          <div className="journal-media">
            <div className="img-parallax" ref={journalLayer}>
              <img src={cav('project-branch')} alt="Mountain view living room" loading="lazy" />
            </div>
          </div>
          <div className="journal-panel">
            <div className="eyebrow">Journal</div>
            <h2>Ideas &amp; Inspiration</h2>
            <p>Discover design trends, expert tips and real spaces that inspire a more beautiful way of living.</p>
            <JournalSlider articles={JOURNAL} />
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
