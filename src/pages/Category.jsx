import { Fragment, useMemo, useState } from 'react';
import { Icon } from '../components/BlogParts.jsx';
import BrandIcon from '../components/BrandIcons.jsx';
import FaqSection from '../components/FaqSection.jsx';
import ProductExplorer from '../components/ProductExplorer.jsx';
import { Arrow, SiteFooter, SiteHeader, brandLogo } from '../components/Home2Chrome.jsx';
import { getCategoryByPath } from '../data/categories.js';
import { CONTACT_METHODS, COUNTRIES } from '../data/contact.js';
import { categoryProducts } from '../data/categoryProducts.js';
import { getProject } from '../data/projects.js';
import { HONEYPOT, sendForm } from '../lib/forms.js';
import { useReveal } from '../lib/reveal.js';
import { Link, SmartLink, navigate } from '../router.jsx';
import '../styles/home2.css';

/** Blocks that fade up as they arrive; siblings in a group cascade. */
const REVEAL_GROUPS = [
  '.cat-stats .cat-stat',
  '.cat-intro > *',
  '.cat-head',
  '.cat-type',
  '.cat-photo',
  '.cat-split-media',
  '.cat-work',
  '.cat-table-wrap, .cat-box, .cat-checklist',
  '.cat-project-copy > *, .cat-project-thumb',
  '.cat-lead-copy, .cat-lead-photos',
  '.brand-faq-copy > *',
  '.brand-faq-item',
  '.cat-tile, .cat-badges li',
  '.brand-products > .wrap > .eyebrow, .brand-products-head, .brand-tabs, .brand-filters',
  '.brand-card',
  '.cat-guide-band .vision-body > *',
  '.cat-feature, .cat-pillar, .cat-pillars-head > *',
  '.cat-delivery-apps > *, .cat-steps li',
  '.cat-buy-copy > *, .cat-buy-form',
  '.about-cta-copy > *',
  '.newsletter-media, .newsletter-body',
  'footer .footer-brand, footer .footer-col, footer .footer-bottom',
];

/** Close the page with this when the old page had no call to action of its own. */
const DEFAULT_CTA = {
  title: 'Not sure what fits your space?',
  body: ['Tell us about your project and our team will recommend the right products and brands.'],
  buttons: [{ label: 'Get in Touch', href: '/contact' }],
};

const pad = (n) => String(n).padStart(2, '0');

/** Rich text: a string, or a list of strings and {label, href} links. */
const Rich = ({ text }) =>
  typeof text === 'string'
    ? text
    : text.map((p, i) => (typeof p === 'string' ? p : <SmartLink key={i} href={p.href}>{p.label}</SmartLink>));

const Paras = ({ items }) => (items || []).map((t, i) => <p key={i}><Rich text={t} /></p>);

function Checklist({ items, small }) {
  return (
    <ul className={`cat-checklist ${small ? 'small' : ''}`.trim()}>
      {items.map((line) => <li key={line}><Icon name="check" />{line}</li>)}
    </ul>
  );
}

/**
 * Card grids. `style` (set in the data) picks a treatment:
 *  default  – numbered cards
 *  brands   – partner cards led by a large logo
 *  media    – photo-topped cards
 *  steps    – short numbered steps in one row
 *  region   – a photo behind the whole card, white text on a dark shade
 *  features – an icon strip, as on the brand pages
 */
function Cards({ items, style }) {
  if (style === 'features') {
    return (
      <div className="cat-feature-strip" style={{ '--n': items.length }}>
        {items.map((card) => (
          <div className="cat-feature" key={card.title}>
            <span className="cat-feature-icon"><BrandIcon name={card.icon ?? 'sparkle'} size={24} /></span>
            <h3>{card.title}</h3>
            <Paras items={card.body} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`cat-type-grid n${Math.min(items.length, 4)} ${style ? `is-${style}` : ''}`.trim()}>
      {items.map((card, i) => {
        const logo = card.title && brandLogo(card.title.replace(/ Seating$/, ''));
        return (
          <article className="cat-type" key={card.title || i}>
            {style === 'region' && card.image && (
              <img src={card.image} alt="" className="cat-type-bg" loading="lazy" />
            )}
            {style === 'media' && card.image && (
              <div className="cat-type-media"><img src={card.image} alt={card.title || ""} loading="lazy" /></div>
            )}
            {style === 'brands' && logo ? (
              <div className="cat-type-brand"><img src={logo} alt={`${card.title} logo`} loading="lazy" /></div>
            ) : (
              <div className="cat-type-top">
                <span className="cat-type-num">{pad(i + 1)}</span>
                {logo && <img src={logo} alt={`${card.title} logo`} className="cat-type-logo" loading="lazy" />}
              </div>
            )}
            {card.title && <h3>{card.title}</h3>}
            <div className="cat-type-body">
              <Paras items={card.body} />
              {card.list && <Checklist items={card.list} small />}
            </div>
            {card.link && (
              <SmartLink href={card.link.href} className="link-arrow">{card.link.label} <Arrow size={14} /></SmartLink>
            )}
          </article>
        );
      })}
    </div>
  );
}

function Table({ columns, rows }) {
  const prices = rows.every((r) => /^AED/.test(r[1]));
  return (
    <div className={`cat-table-wrap ${prices ? 'is-prices' : ''}`.trim()}>
      <table className="cat-table">
        {columns.length > 0 && (
          <thead>
            <tr>
              {columns.map((col, i) => (
                <th scope="col" key={i}>{col || <span className="sr-only">Feature</span>}</th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map(([label, ...cells], r) => (
            <tr key={r}>
              <th scope="row">{label}</th>
              {cells.map((cell, i) => <td key={i}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Link tiles: brand logos when every link is a partner brand, text tiles otherwise. */
function Tiles({ items }) {
  const logos = items.map((l) => brandLogo(l.label));
  const asLogos = logos.every(Boolean);
  return (
    <div className={`cat-tiles ${asLogos ? 'logos' : ''}`.trim()}>
      {items.map((l, i) => (
        <SmartLink href={l.href} className="cat-tile" key={l.href + l.label} aria-label={asLogos ? l.label : undefined}>
          {asLogos ? <img src={logos[i]} alt={`${l.label} logo`} loading="lazy" /> : <>{l.label} <Arrow size={14} /></>}
        </SmartLink>
      ))}
    </div>
  );
}

/** A row of captioned photos. */
function Photos({ items }) {
  return (
    <div className="cat-photos">
      {items.map((p) => (
        <figure className="cat-photo" key={p.image}>
          <img src={p.image} alt={p.caption} loading="lazy" />
          <figcaption>{p.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Finished projects, by slug: each one's first photo, and the whole card is the link. */
function ProjectCards({ items }) {
  return (
    <div className="cat-works" style={{ '--n': items.length }}>
      {items.map((p) => (
        <Link to={`/projects/${p.slug}`} className="cat-work" key={p.slug}>
          <span className="cat-work-media">
            <img src={getProject(p.slug)?.media[0]} alt={`${p.title}, ${p.sub}`} loading="lazy" />
          </span>
          <span className="cat-work-label">
            <span>
              <span className="cat-work-title">{p.title}</span>
              <span className="cat-work-sub">{p.sub}</span>
            </span>
            <Arrow size={14} />
          </span>
        </Link>
      ))}
    </div>
  );
}

function Stats({ items, className = '' }) {
  return (
    <div className={`cat-stats-grid ${className}`.trim()}>
      {items.map((s) => (
        <div className="cat-stat" key={s.value + s.label}>
          <strong>{s.value}</strong>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

/** One content block from data/categories.js. */
function Block({ block: b }) {
  switch (b.type) {
    case 'heading':
      return (
        <div className="cat-head">
          <h2>{b.title}</h2>
          <Paras items={b.body} />
        </div>
      );
    case 'hook': return <p className="cat-hook">{b.text}</p>;
    case 'intro':
    case 'text': return <p className="cat-text"><Rich text={b.text} /></p>;
    case 'cards': return <Cards items={b.items} style={b.style} />;
    case 'table': return <Table columns={b.columns} rows={b.rows} />;
    case 'checklist': return <Checklist items={b.items} />;
    case 'panel': return <div className="cat-box">{b.blocks.map((x, i) => <Block block={x} key={i} />)}</div>;
    case 'tags':
      return (
        <ol className="cat-tags">
          {b.items.map((t, i) => <li key={t}><span>{pad(i + 1)}</span>{t}</li>)}
        </ol>
      );
    case 'links': return <Tiles items={b.items} />;
    case 'photos': return <Photos items={b.items} />;
    case 'projects': return <ProjectCards items={b.items} />;
    case 'badges':
      return (
        <ul className="cat-badges">
          {b.items.map((t) => <li key={t}><Icon name="check" />{t}</li>)}
        </ul>
      );
    case 'stats': return <Stats items={b.stats || b.items} className="light" />;
    case 'buttons':
      return (
        <div className="cat-actions">
          {b.items.map((btn) => (
            <SmartLink href={btn.href} className="link-arrow" key={btn.href}>{btn.label} <Arrow size={14} /></SmartLink>
          ))}
        </div>
      );
    case 'columns':
      return (
        <div className="cat-columns">
          {b.columns.map((col, i) => {
            const dark = col.some((x) => x.type === 'tags' || x.type === 'stats');
            const boxed = !dark && col.some((x) => x.type === 'panel');
            // a boxed column draws its own frame, so the panel inside loses its own
            const blocks = boxed ? col.flatMap((x) => (x.type === 'panel' ? x.blocks : [x])) : col;
            return (
              <div className={`cat-col ${dark ? 'is-dark' : ''} ${boxed ? 'is-box' : ''}`.trim()} key={i}>
                {blocks.map((x, j) => <Block block={x} key={j} />)}
              </div>
            );
          })}
        </div>
      );
    default: return null;
  }
}

/** "How to Choose" + "Built For": a checklist column beside a tags column. */
const guideOf = (blocks) => {
  if (blocks.length !== 1 || blocks[0].type !== 'columns') return null;
  const cols = blocks[0].columns;
  const choose = cols.find((c) => c.some((b) => b.type === 'panel'));
  const built = cols.find((c) => c.some((b) => b.type === 'tags'));
  if (!choose || !built) return null;
  return {
    chooseTitle: choose.find((b) => b.type === 'heading')?.title,
    chooseEyebrow: choose.find((b) => b.type === 'heading')?.eyebrow ?? 'Buying Guide',
    choose: choose.find((b) => b.type === 'panel').blocks.find((b) => b.type === 'checklist')?.items ?? [],
    builtTitle: built.find((b) => b.type === 'heading')?.title,
    builtEyebrow: built.find((b) => b.type === 'heading')?.eyebrow ?? 'Ideal Spaces',
    built: built.find((b) => b.type === 'tags').items,
  };
};

/** "Mostly solo calls? A focus pod." → question and answer; plain lines stay whole. */
const splitTip = (line) => {
  const at = line.indexOf('?');
  return at > 0 && at < line.length - 1
    ? [line.slice(0, at + 1), line.slice(at + 1).trim()]
    : [line, null];
};

/** The buying guide, drawn as the About page's vision / mission band. */
function GuideBand({ guide }) {
  return (
    <section className="vision-band cat-guide-band">
      <div className="mission-panel">
        <img src="/images/about-us/bg-mission-image.webp" alt="" aria-hidden="true" />
        <div className="vision-body">
          <span className="vision-icon" aria-hidden="true">
            {/* a compass: finding the right fit */}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M15.5 8.5l-2 5-5 2 2-5z" />
            </svg>
          </span>
          <div className="eyebrow">{guide.chooseEyebrow}</div>
          <h3>{guide.chooseTitle}</h3>
          <ul className="cat-tips">
            {guide.choose.map((line) => {
              const [q, a] = splitTip(line);
              return (
                <li key={line}>
                  <span className="cat-tip-q">{!a && <Icon name="check" />}{q}</span>
                  {a && <span className="cat-tip-a"><Arrow size={13} />{a}</span>}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="vision-panel">
        <img src="/images/about-us/bg-vision-image.webp" alt="" aria-hidden="true" />
        <div className="vision-body">
          <span className="vision-icon" aria-hidden="true">
            {/* a building: the spaces it suits */}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 21V5.5L12 3v18M12 8l8 2.5V21M2.5 21h19" />
              <path d="M7 8h2M7 11.5h2M7 15h2M15 13h2M15 16.5h2" />
            </svg>
          </span>
          <div className="eyebrow">{guide.builtEyebrow}</div>
          <h3>{guide.builtTitle}</h3>
          <ol className="cat-built-list">
            {guide.built.map((line, i) => (
              <li key={line}><span>{pad(i + 1)}</span>{line}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Three side-by-side strengths on the dark green of the key-numbers band. */
function PillarBand({ blocks }) {
  const heading = blocks.find((b) => b.type === 'heading');
  const cards = blocks.find((b) => b.type === 'cards').items;
  return (
    <section className="cat-pillars">
      <div className="wrap">
        <div className="cat-pillars-head">
          <div className="eyebrow">Regional Expertise</div>
          <h2>{heading.title}</h2>
          <Paras items={heading.body} />
        </div>
        <div className="cat-pillars-grid">
          {cards.map((card) => (
            <div className="cat-pillar" key={card.title}>
              <span className="vision-icon"><BrandIcon name={card.icon ?? 'globe'} size={26} /></span>
              <h3>{card.title}</h3>
              <Paras items={card.body} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Applications beside a delivery timeline, over a full-bleed photo. */
function DeliveryBand({ columns, image }) {
  const apps = columns.find((c) => !c.some((b) => b.type === 'stats'));
  const delivery = columns.find((c) => c.some((b) => b.type === 'stats'));
  const appsHead = apps.find((b) => b.type === 'heading');
  const appsList = apps.flatMap((b) => (b.type === 'panel' ? b.blocks : [b])).find((b) => b.type === 'checklist');
  const delHead = delivery.find((b) => b.type === 'heading');
  const steps = delivery.find((b) => b.type === 'stats').items;
  return (
    <section className="cat-delivery">
      <div className="proj-media" aria-hidden="true"><img src={image} alt="" loading="lazy" /></div>
      <div className="wrap cat-delivery-inner">
        <div className="cat-delivery-apps">
          <div className="eyebrow">Where It Works</div>
          <h2>{appsHead.title}</h2>
          <Paras items={appsHead.body} />
          <ul className="cat-pills">
            {appsList.items.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <div className="cat-delivery-steps">
          <div className="eyebrow">{delHead.title}</div>
          <Paras items={delHead.body} />
          <ol className="cat-steps">
            {steps.map((st, i) => (
              <li key={st.label}>
                <span className="cat-step-num">{pad(i + 1)}</span>
                <strong>{st.value}</strong>
                <span>{st.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/**
 * The featured project, drawn as a slide from the Projects page. On a page with
 * only one project to show, the heading's `eyebrow` names the section and its
 * `title` and `sub` describe the project.
 */
function ProjectBand({ blocks, hero }) {
  const href = blocks.find((b) => b.type === 'buttons')?.items[0]?.href ?? '/projects';
  const project = getProject(href.split('/').pop());
  const heading = blocks.find((b) => b.type === 'heading');
  const photos = blocks.find((b) => b.type === 'gallery').images;
  const section = heading.eyebrow;
  const title = section ? heading.title : project?.title ?? heading.title.replace(/^Featured Project:\s*/, '');
  const count = project?.media.length ?? 0;
  const videos = project?.media.filter((m) => typeof m === 'object').length ?? 0;
  const plural = (n, word) => n > 0 && `${n} ${word}${n > 1 ? 's' : ''}`;
  // skip the photo the page hero already uses
  const backdrop = [...(project?.media ?? []), ...photos].find((m) => typeof m === 'string' && m !== hero) ?? photos[0];

  return (
    <section className="cat-project-band">
      <div className="proj-media" aria-hidden="true">
        <img src={backdrop} alt="" loading="lazy" />
      </div>
      <div className="wrap cat-project-inner">
        <div className="cat-project-copy">
          {section
            ? <><h2 className="proj-num">{section}</h2><h3 className="proj-title"><Link to={href}>{title}</Link></h3></>
            : <><div className="proj-num">Featured Project</div><h2 className="proj-title"><Link to={href}>{title}</Link></h2></>}
          <div className="proj-sub">
            {[heading.sub ?? project?.subtitle, plural(count - videos, 'Photo'), plural(videos, 'Video')].filter(Boolean).join(' · ')}
          </div>
          {heading.body && <p className="cat-project-note"><Rich text={heading.body[0]} /></p>}
          <Link to={href} className="proj-view">View Project <Arrow size={14} /></Link>
        </div>
        <div className="cat-project-thumbs">
          {photos.map((src, i) => (
            <Link to={href} className="cat-project-thumb" key={src} tabIndex={-1} aria-hidden="true">
              <img src={src} alt={`${title}, photo ${i + 1}`} loading="lazy" />
              {i === photos.length - 1 && count > photos.length && (
                <span className="cat-project-more">+{count - photos.length}</span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 4h3.5l1.8 4.6-2.4 1.5a11.5 11.5 0 006 6l1.5-2.4L20 15.5V19a1.5 1.5 0 01-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 015 4z" />
  </svg>
);
const PinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" />
  </svg>
);

const linksOf = (para) => (Array.isArray(para) ? para.filter((p) => typeof p === 'object') : []);
const textOf = (para) => (Array.isArray(para) ? para.filter((p) => typeof p === 'string').join('') : para);

/**
 * "Where to Buy ... in the UAE": the Dubai office's phone as a button, the
 * emirates as pills, the India and Singapore pages as links, all beside an
 * enquiry form. Any other paragraph in the block is kept as text above them.
 */
const whereToBuyOf = (blocks) => {
  const h = blocks.length === 1 && blocks[0].type === 'heading' ? blocks[0] : null;
  if (!h || !/^Where to Buy/i.test(h.title) || !h.body) return null;
  const office = h.body.find((p) => linksOf(p).some((l) => l.href.startsWith('tel:')));
  const regions = h.body.find((p) => /^In India or Singapore/.test(textOf(p)));
  if (!office) return null;
  const places = textOf(office).match(/install in ([^.]+)\./)?.[1];
  return {
    title: h.title,
    phone: linksOf(office).find((l) => l.href.startsWith('tel:')),
    emirates: places ? places.split(/,\s*|\s+and\s+/).filter(Boolean) : [],
    regions: linksOf(regions),
    notes: h.body.filter((p) => p !== office && p !== regions),
  };
};

/** The same band for a category whose content has no "Where to Buy" block. */
const defaultWhereToBuy = (name) => ({
  title: `Where to Buy ${name} in the UAE`,
  phone: { label: '+971 4 257 9447', href: 'tel:+97142579447' },
  emirates: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain'],
  regions: [],
  notes: [],
});

const OFFICE_HOURS = CONTACT_METHODS.find((m) => m.icon === 'phone')?.note;

/** Project enquiry, emailed as a contact form; a sent one opens /thank-you. */
function EnquiryForm({ name }) {
  // 'idle' | 'sending' | 'error'
  const [status, setStatus] = useState('idle');

  const submit = (e) => {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    setStatus('sending');
    sendForm('contact', { ...fields, subject: `${name} enquiry` })
      .then(() => navigate('/thank-you'))
      .catch(() => setStatus('error'));
  };

  return (
    <div className="cat-buy-form" id="enquiry">
      <img className="cat-buy-bg" src="/images/about-us/bg-create.webp" alt="" aria-hidden="true" loading="lazy" />
      <h3>Send Your Project Details</h3>
      <p className="cat-buy-form-intro">Share a few details and we will reply with options and a quote.</p>
      <form className="contact-form" onSubmit={submit}>
        <input {...HONEYPOT} />
        <div className="field-row">
          <input type="text" name="name" placeholder="Your Name *" required autoComplete="name" aria-label="Your name" />
          <input type="email" name="email" placeholder="Email Address *" required autoComplete="email" aria-label="Email address" />
        </div>
        <div className="field-row">
          <select name="country" required defaultValue="" aria-label="Select country">
            <option value="" disabled>Select Country *</option>
            {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input type="tel" name="phone" placeholder="Phone Number *" required autoComplete="tel" aria-label="Phone number" />
        </div>
        <input type="text" name="company" placeholder="Company Name" autoComplete="organization" aria-label="Company name" />
        <textarea name="message" rows="5" placeholder="Tell us about your project *" required aria-label="Your project details" />
        <button type="submit" className="btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send Project Details'} <Arrow size={14} />
        </button>
        {status === 'error' && (
          <p className="contact-sent contact-error" role="alert">
            Sorry, your message could not be sent. Please try again, or email us at{' '}
            <a href="mailto:letstalk@furniconcepts.com">letstalk@furniconcepts.com</a>.
          </p>
        )}
      </form>
    </div>
  );
}

function WhereToBuyBand({ w, name }) {
  return (
    <section className="section cat-buy">
      <div className="wrap cat-buy-inner">
        <div className="cat-buy-copy">
          <div className="eyebrow">Our Dubai Office</div>
          <h2>{w.title}</h2>
          <p>Visit or call our Dubai office, or send us your project details and our team will come back to you with options and a quote.</p>
          <Paras items={w.notes} />
          <a href={w.phone.href} className="cat-buy-call">
            <span className="cat-buy-call-icon"><PhoneIcon /></span>
            <span>
              <span className="cat-buy-call-number">{w.phone.label}</span>
              <span className="cat-buy-call-note">{OFFICE_HOURS}</span>
            </span>
          </a>
          <div className="cat-buy-area">
            <div className="cat-buy-label">We supply and install across the UAE</div>
            <ul className="cat-buy-emirates">
              {w.emirates.map((e) => <li key={e}><PinIcon />{e}</li>)}
            </ul>
          </div>
          {w.regions.length > 0 && (
            <div className="cat-buy-regions">
              <span>In India or Singapore?</span>
              {w.regions.map((r) => (
                <SmartLink href={r.href} className="link-arrow" key={r.href}>{r.label} <Arrow size={14} /></SmartLink>
              ))}
            </div>
          )}
        </div>
        <EnquiryForm name={name} />
      </div>
    </section>
  );
}

/**
 * A short section beside its photo (the heading's `image`), or beside its price
 * list. Every other one is mirrored, so neighbours alternate sides.
 */
/**
 * A project shown right under the page hero: light, with the photos beside
 * the text, so it doesn't read as a second hero the way the band above does.
 */
function ProjectLead({ blocks }) {
  const href = blocks.find((b) => b.type === 'buttons').items[0].href;
  const project = getProject(href.split('/').pop());
  const { eyebrow, title, sub } = blocks.find((b) => b.type === 'heading');
  const photos = blocks.find((b) => b.type === 'gallery').images;
  const videos = project.media.filter((m) => typeof m === 'object').length;
  return (
    <section className="section cat-sec is-alt cat-lead-project">
      <div className="wrap cat-lead-grid">
        <div className="cat-lead-copy">
          <h2 className="eyebrow">{eyebrow}</h2>
          {project.logo && <img className="cat-lead-logo" src={project.logo} alt={`${title} logo`} />}
          <h3><Link to={href}>{title}</Link></h3>
          <p>{sub}</p>
          <p className="cat-lead-count">{project.media.length - videos} photos and {videos} videos</p>
          <Link to={href} className="btn-primary">View Project <Arrow /></Link>
        </div>
        <Link to={href} className="cat-lead-photos" aria-label={`${title}, view the project`}>
          {photos.map((src, i) => (
            <span key={src}><img src={src} alt={`${title}, ${sub}: photo ${i + 1}`} loading="lazy" /></span>
          ))}
        </Link>
      </div>
    </section>
  );
}

function SplitSection({ blocks, alt }) {
  const { image, imageFit, title } = blocks[0];
  const table = image ? null : blocks.find((b) => b.type === 'table');
  return (
    <section className={`section cat-sec ${alt ? 'is-alt' : ''}`.trim()}>
      <div className={`wrap cat-split ${alt && image ? 'is-flipped' : ''}`.trim()}>
        <div className="cat-split-copy">
          {blocks.filter((b) => b !== table).map((b, i) => <Block block={b} key={i} />)}
        </div>
        {image
          ? <div className={`cat-split-media ${imageFit === 'contain' ? 'is-contain' : ''}`.trim()}><img src={image} alt={title} loading="lazy" /></div>
          : <Block block={table} />}
      </div>
    </section>
  );
}

const isSplit = (blocks) =>
  blocks[0].type === 'heading' && !blocks.some((b) => b.type === 'gallery' || b.type === 'faq') &&
  Boolean(blocks[0].image || blocks.some((b) => b.type === 'table' && b.columns.length === 0));

/** Picks a layout from what a section holds; most just stack their blocks. */
function Section({ blocks, alt, lead, eyebrow, name, hero }) {
  const types = blocks.map((b) => b.type);
  const tone = alt ? 'is-alt' : '';

  const guide = guideOf(blocks);
  if (guide) return <GuideBand guide={guide} />;
  const where = whereToBuyOf(blocks);
  if (where) return <WhereToBuyBand w={where} name={name} />;
  if (blocks.some((b) => b.type === 'cards' && b.style === 'pillars')) return <PillarBand blocks={blocks} />;
  const cols = blocks.length === 1 && blocks[0].type === 'columns' ? blocks[0].columns : null;
  if (cols?.some((c) => c.some((b) => b.type === 'stats'))) return <DeliveryBand columns={cols} image={blocks[0].image ?? hero} />;

  if (types.includes('hook')) {
    return (
      <section className={`section cat-sec ${tone}`.trim()}>
        <div className="wrap">
          <div className="cat-intro">
            <div className="eyebrow">{eyebrow}</div>
            {blocks.map((b, i) => <Block block={b} key={i} />)}
          </div>
        </div>
      </section>
    );
  }

  // the FAQ is the same band the brand pages use
  if (types.includes('faq')) {
    const intro = blocks.find((b) => b.type === 'heading')?.body?.[0];
    return (
      <FaqSection
        intro={intro || `Find answers to common questions about ${name.toLowerCase()}, supply and installation.`}
        items={blocks.find((b) => b.type === 'faq').items.map((f) => ({ q: f.q, a: <Rich text={f.a} /> }))}
      />
    );
  }

  if (types.includes('gallery') && lead) return <ProjectLead blocks={blocks} />;
  if (types.includes('gallery')) return <ProjectBand blocks={blocks} hero={hero} />;
  if (isSplit(blocks)) return <SplitSection blocks={blocks} alt={alt} />;

  return (
    <section className={`section cat-sec ${tone}`.trim()}>
      <div className="wrap cat-stack">
        {blocks.map((b, i) => <Block block={b} key={i} />)}
      </div>
    </section>
  );
}

/**
 * Sections hidden for now — the content stays in data/categories.js; delete a
 * rule here to show that section again:
 *  - the intro line and the product-type cards right after it
 *    (e.g. "Pods, Booths & Panels"), which the product range now covers
 *  - the "Brands" link row
 *  - "Choose Your Region" while its region pages are not on this site yet
 *  - "Nitrocare Awards" on the hospital page
 *  - "Classroom Layouts Supported" on the school page
 *  - "Global Brands, Local Expertise" and "Our Specialized Seating Solutions"
 *    on the telescopic page
 */
const regionPagesBuilt = (blocks) =>
  blocks.find((b) => b.type === 'cards')?.items.every((card) => getCategoryByPath(card.link?.href)) ?? false;

const isHidden = (blocks, i, opensOnIntro) => {
  const title = blocks[0]?.type === 'heading' ? blocks[0].title : '';
  if (opensOnIntro && (i === 0 || i === 1)) return true;
  if (title === 'Brands' || title === 'Brand') return true;
  if (title === 'Choose Your Region') return !regionPagesBuilt(blocks);
  if (title === 'Nitrocare Awards') return true;
  if (title === 'Classroom Layouts Supported') return true;
  if (title === 'Global Brands, Local Expertise') return true;
  if (title === 'Our Specialized Seating Solutions') return true;
  return false;
};

/** The consultation band at the foot of each category page; set true to show it again. */
const SHOW_CLOSING_CTA = false;

/** A category landing page (e.g. /office-furniture.php), built from data/categories.js. */
export default function Category({ category: c }) {
  useReveal(REVEAL_GROUPS);
  const cta = c.cta || DEFAULT_CTA;
  const products = useMemo(() => categoryProducts(c.path, c.name), [c]);
  const opensOnIntro = c.sections[0]?.some((b) => b.type === 'hook');
  const sections = c.sections.filter((sec, i) => !isHidden(sec, i, opensOnIntro));
  const hasWhereToBuy = sections.some(whereToBuyOf);
  // pages without a "Where to Buy" block get the same band just above their FAQ
  const faqAt = sections.findIndex((sec) => sec.some((b) => b.type === 'faq'));
  const addAt = hasWhereToBuy ? -1 : faqAt < 0 ? sections.length : faqAt;
  const addedBand = <WhereToBuyBand w={defaultWhereToBuy(c.name)} name={c.name} />;

  return (
    <div className="home2 profiles-page category-page">
      <SiteHeader onHome={false} active="Categories" />

      {/* ---- hero ---- */}
      <section className="blog-hero cat-hero">
        <div className="blog-hero-media" aria-hidden="true"><img src={c.hero} alt={[c.title, c.titleAccent].filter(Boolean).join(' ')} /></div>
        <div className="wrap blog-hero-inner">
          <h1>{c.title}{c.titleAccent && <> <span className="accent">{c.titleAccent}</span></>}</h1>
          {c.summary && <p className="cat-answer">{c.summary}</p>}
        </div>
      </section>

      {/* ---- key numbers ---- */}
      {c.stats && (
        <section className="cat-stats">
          <div className="wrap"><Stats items={c.stats} /></div>
        </section>
      )}

      {/* the product range opens every page, right after the key numbers; only a
          page with a `lead` section shows something before it */}
      {c.lead && <Section lead blocks={c.lead} eyebrow={c.eyebrow} name={c.name} hero={c.hero} />}
      {products && <ProductExplorer products={products} />}
      {sections.map((blocks, i) => (
        <Fragment key={i}>
          {i === addAt && addedBand}
          <Section blocks={blocks} alt={i % 2 === 1} eyebrow={c.eyebrow} name={c.name} hero={c.hero} />
        </Fragment>
      ))}
      {addAt === sections.length && addedBand}

      {/* ---- closing cta ---- hidden on every category page for now (SHOW_CLOSING_CTA) */}
      {SHOW_CLOSING_CTA && (
        <section className="about-cta">
          <div className="about-cta-media">
            <img src="/images/about-us/bg-create.webp" alt="" aria-hidden="true" />
          </div>
          <div className="overlay" />
          <div className="wrap about-cta-inner">
            <div className="about-cta-copy">
              <h2>{cta.title}</h2>
              {cta.body.map((p) => <p key={p}>{p}</p>)}
              <div className="cat-cta-actions">
                {cta.buttons.map((btn, i) => (
                  <SmartLink href={btn.href} className={i === 0 ? 'btn-primary' : 'btn-ghost'} key={btn.href}>
                    {btn.label} <Arrow />
                  </SmartLink>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <SiteFooter />
    </div>
  );
}
