import { BLOG_HERO, getArticleByPath } from '../data/blog.js';
import { BRANDS } from '../data/brands.js';
import { CATALOGS } from '../data/catalogs.js';
import { getCategoryByPath } from '../data/categories.js';
import { CONTACT_HERO, CONTACT_METHODS, OFFICES, SOCIAL_URLS } from '../data/contact.js';
import { FC_COLLECTIONS } from '../data/fcProfiles.js';
import { PROFILES } from '../data/profiles.js';
import { PROJECTS } from '../data/projects.js';
import { REDIRECTS } from '../data/redirects.js';
import { hreflangFor } from '../data/hreflang.js';
import { CARPETS_LIVE } from '../data/launch.js';
import SEO from '../data/seo.json';

/**
 * Every page's <head> tags, in one place: the title, description, keywords,
 * social and JSON-LD tags copied from the old site's matching page
 * (data/seo.json, blog articles from public/blog-content), finished here with
 *  - a canonical link and og:url on https://www.furniconcepts.com + the path,
 *  - og:image / twitter:image set to the page's own hero image (the old
 *    site's image paths do not exist on this site),
 *  - links to old URLs in the copied tags rewritten to their new pages.
 * Pages the old site did not have (projects, catalogues) get tags built from
 * their own content. App.jsx applies these on every page change; the build
 * (blog-pages.js) writes the same tags into each page's static HTML.
 */
export const SITE = 'https://www.furniconcepts.com';

const OLD_TO_NEW = new Map(REDIRECTS);
const IMAGE_FILE = /\.(jpe?g|png|webp|gif|svg|avif)$/i;
const DEFAULT_IMAGE = '/images/common/hero1.webp';

const absolute = (src) => (/^https?:/.test(src) ? src : SITE + encodeURI(src));
const slugAfter = (path, prefix) => (path.startsWith(prefix) ? decodeURIComponent(path.slice(prefix.length)) : null);

/** The photo that represents a page in link previews. */
export function pageImage(path) {
  const fixed = {
    '/': DEFAULT_IMAGE,
    '/about': '/images/about-us/about-hero-bg.webp',
    '/contact': CONTACT_HERO.image,
    '/career.php': '/images/projects/furniconcept-lab-showroom/07.webp',
    '/newsletter.php': '/images/projects/star-cinemas/banner.webp',
    '/blogs.php': BLOG_HERO.image,
    '/projects': PROJECTS[0]?.media[0],
    '/categories': '/images/projects/al-futtaim-ho-phone-booth/banner.webp',
    '/download-profiles': '/images/about-us/about-hero-bg.webp',
    '/download-profiles/furniconcepts': DEFAULT_IMAGE,
    '/brand-guidelines': '/images/projects/furniconcept-lab-showroom/banner.webp',
    '/privacy-policy': '/images/about-us/about-hero-bg.webp',
  };
  if (fixed[path]) return fixed[path];
  const category = getCategoryByPath(path);
  if (category) return category.hero;
  const article = getArticleByPath(decodeURI(path));
  if (article) return article.hero ?? article.image;
  const brand = BRANDS[slugAfter(path, '/brands/')];
  if (brand) return brand.heroImage ?? DEFAULT_IMAGE;
  const project = PROJECTS.find((p) => p.slug === slugAfter(path, '/projects/'));
  if (project) return project.media.find((m) => typeof m === 'string') ?? DEFAULT_IMAGE;
  const catalog = CATALOGS.find((c) => c.slug === slugAfter(path, '/catalogs/'));
  if (catalog) return catalog.cover;
  const collection = FC_COLLECTIONS.find((c) => c.slug === slugAfter(path, '/download-profiles/furniconcepts/'));
  if (collection) return collection.cover;
  const profile = PROFILES.find((p) => p.path === path);
  if (profile) return profile.cover;
  return DEFAULT_IMAGE;
}

/** A furniconcepts.com URL from the old site, pointed at this site. */
function newUrl(url, image) {
  const m = /^https?:\/\/(?:www\.)?furniconcepts\.com(\/[^?#]*)?([?#].*)?$/i.exec(url);
  if (!m) return url;
  const path = decodeURI(m[1] || '/');
  if (IMAGE_FILE.test(path)) return absolute(image);
  const trimmed = path.length > 1 ? path.replace(/\/+$/, '') : path;
  const target = OLD_TO_NEW.get(path) ?? OLD_TO_NEW.get(trimmed) ?? OLD_TO_NEW.get(`${trimmed}.php`) ?? trimmed;
  return absolute(target); // some old pages now live on the India or Singapore site
}

/** Rewrites every old-site URL inside copied JSON-LD. */
function rewrite(value, image) {
  if (typeof value === 'string') return newUrl(value, image);
  if (Array.isArray(value)) return value.map((v) => rewrite(v, image));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, rewrite(v, image)]));
  }
  return value;
}

const metaKey = (m) => m.name ?? m.property;

/* ---------- structured data the old site's tags lacked ---------- */

const ORG_ID = `${SITE}/#organization`;
const LOGO = `${SITE}/images/furni-logo.png`;
const COUNTRY = { dubai: 'AE', factory: 'AE', chennai: 'IN', singapore: 'SG' };

/** The company, on the home page; every other page's data points to it by @id. */
function organization() {
  const phone = CONTACT_METHODS.find((m) => m.icon === 'phone')?.label;
  const email = CONTACT_METHODS.find((m) => m.icon === 'mail')?.label;
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Furniconcepts',
    url: `${SITE}/`,
    logo: { '@type': 'ImageObject', url: LOGO, width: 1600, height: 298 },
    email,
    telephone: phone,
    sameAs: Object.values(SOCIAL_URLS).filter((u) => u.startsWith('http')),
    contactPoint: [{ '@type': 'ContactPoint', telephone: phone, email, contactType: 'sales', areaServed: ['AE', 'IN', 'SG', 'OM'], availableLanguage: ['English', 'Arabic'] }],
    location: OFFICES.map((o) => ({
      '@type': 'Place',
      name: o.company,
      telephone: o.phone.split(',')[0].trim(),
      address: { '@type': 'PostalAddress', streetAddress: o.address, addressCountry: COUNTRY[o.id] },
      geo: { '@type': 'GeoCoordinates', latitude: Number(o.coords.split(',')[0]), longitude: Number(o.coords.split(',')[1]) },
    })),
  };
}

const website = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  name: 'Furniconcepts',
  url: `${SITE}/`,
  publisher: { '@id': ORG_ID },
});

const breadcrumbs = (trail) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + encodeURI(path) })),
});

/** The Dubai office as a local business, on the home and contact pages. */
const DUBAI_OFFICE = {
  '@context': 'https://schema.org',
  '@type': 'FurnitureStore',
  '@id': `${SITE}/#dubai`,
  name: 'Furniconcepts Middle East Furniture Trading LLC',
  url: `${SITE}/`,
  image: LOGO,
  telephone: '+971 4 257 9447',
  email: 'letstalk@furniconcepts.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Studio 3A, Street 6A, Al Quoz 1, P.O. Box 10237',
    addressLocality: 'Dubai',
    addressCountry: 'AE',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 25.1405129, longitude: 55.2227672 },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
  areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
  parentOrganization: { '@id': ORG_ID },
};

/** Rich text (a string, or strings and {label, href} links) as plain text. */
const plainText = (text) => (Array.isArray(text) ? text.map((t) => t.label ?? t).join('') : text);

/**
 * The questions a brand or category page shows, as FAQ schema. They are read
 * from the page's own content, never written twice, so the schema can only say
 * what a visitor can read on the page.
 */
const faqPage = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({
    '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plainText(a) },
  })),
});

/** Extra JSON-LD for a page, skipping any type the page's own tags already carry. */
function structured(path, existing, img) {
  const has = (type) => existing.some((d) => JSON.stringify(d).includes(`"@type":"${type}"`) || JSON.stringify(d).includes(`"@type": "${type}"`));
  const out = [];
  const brand = BRANDS[slugAfter(path, '/brands/')];
  if (brand?.breadcrumb) {
    out.push(breadcrumbs(brand.breadcrumb.map(({ label, href }) => [label, href ?? path])));
    out.push({
      '@context': 'https://schema.org', '@type': 'ItemList',
      itemListElement: brand.products.items.map((product, index) => ({
        '@type': 'ListItem', position: index + 1,
        item: {
          '@type': 'Product', name: product.name, image: absolute(product.image),
          description: product.description, brand: { '@type': 'Brand', name: brand.name },
          url: SITE + path + '#' + product.id,
        },
      })),
    });
  }
  const category = getCategoryByPath(path);
  if (category && !has('BreadcrumbList')) out.push(breadcrumbs([['Home', '/'], [category.name, path]]));
  const faq = brand?.faq?.items ?? category?.sections.flat().find((b) => b.type === 'faq')?.items;
  if (faq?.length && !has('FAQPage')) out.push(faqPage(faq));
  if (path === '/') {
    if (!has('Organization')) out.push(organization());
    if (!has('WebSite')) out.push(website());
  }
  if (path === '/' || path === '/contact') out.push(DUBAI_OFFICE);
  const article = getArticleByPath(decodeURI(path));
  if (article) {
    if (!has('BlogPosting') && !has('Article')) {
      out.push({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: (article.heading ?? article.title).slice(0, 110),
        description: article.excerpt,
        image: [img],
        datePublished: article.date,
        dateModified: article.date,
        author: { '@type': 'Organization', name: article.author ?? 'Furniconcepts', url: `${SITE}/` },
        publisher: { '@id': ORG_ID, '@type': 'Organization', name: 'Furniconcepts', logo: { '@type': 'ImageObject', url: LOGO } },
        mainEntityOfPage: { '@type': 'WebPage', '@id': SITE + encodeURI(path) },
        ...(article.words && { wordCount: article.words }),
      });
    }
    if (!has('BreadcrumbList')) out.push(breadcrumbs([['Home', '/'], ['Blog', '/blogs.php'], [article.title, article.path]]));
  }
  const project = PROJECTS.find((p) => p.slug === slugAfter(path, '/projects/'));
  if (project && !has('BreadcrumbList')) {
    out.push(breadcrumbs([['Home', '/'], ['Projects', '/projects'], [project.title, path]]));
  }
  return out;
}

/**
 * Finishes a page's tags: canonical and og:url on the www address, the page's
 * own image, and og/twitter title and description filled in where missing.
 */
export function finalizeSeo(seo, path, image = pageImage(path)) {
  const canonical = SITE + encodeURI(path);
  const img = absolute(image);
  const meta = (seo.meta ?? [])
    .filter((m) => !['og:url', 'og:image', 'twitter:image'].includes(metaKey(m)))
    .map((m) => ({ ...m, content: newUrl(m.content, image) }));
  const has = (key) => meta.some((m) => metaKey(m) === key);
  const description = meta.find((m) => m.name === 'description')?.content;

  if (!has('og:title')) meta.push({ property: 'og:title', content: seo.title });
  if (description && !has('og:description')) meta.push({ property: 'og:description', content: description });
  if (!has('og:type')) meta.push({ property: 'og:type', content: 'website' });
  if (!has('og:site_name')) meta.push({ property: 'og:site_name', content: 'Furniconcepts' });
  meta.push({ property: 'og:url', content: canonical }, { property: 'og:image', content: img });
  if (!has('twitter:card')) meta.push({ name: 'twitter:card', content: 'summary_large_image' });
  if (!has('twitter:title')) meta.push({ name: 'twitter:title', content: seo.title });
  if (description && !has('twitter:description')) meta.push({ name: 'twitter:description', content: description });
  meta.push({ name: 'twitter:image', content: img });

  const jsonld = (seo.jsonld ?? []).map((d) => {
    if (!d.__raw) return rewrite(d, image);
    // blog JSON-LD arrives as text; text that is not valid JSON goes out as-is
    try { return rewrite(JSON.parse(d.__raw), image); } catch { return d; }
  });
  jsonld.push(...structured(path, jsonld, img));

  // blog posts are articles in link previews, with their publish date
  const article = getArticleByPath(decodeURI(path));
  if (article) {
    const type = meta.find((m) => m.property === 'og:type');
    if (type) type.content = 'article'; else meta.push({ property: 'og:type', content: 'article' });
    if (!has('article:published_time')) meta.push({ property: 'article:published_time', content: article.date });
  }
  return { title: seo.title, meta, canonical, alternates: hreflangFor(decodeURI(path), canonical), jsonld };
}

const describe = (title, description, extra = []) => ({
  title,
  meta: [{ name: 'description', content: description }, { name: 'robots', content: 'index, follow' }, ...extra],
});

/** Second addresses the app also answers; their tags name the main address as canonical. */
export const ALIASES = { '/blog': '/blogs.php', '/careers': '/career.php', '/newsletter': '/newsletter.php' };

/** Any address that is not a page. */
export const NOT_FOUND_SEO = {
  title: 'Page Not Found | Furniconcepts',
  meta: [{ name: 'description', content: 'This page does not exist or has moved.' }, { name: 'robots', content: 'noindex, follow' }],
};

/** Tags for pages the old site had no page for, written from their content. */
function generated(path) {
  const project = PROJECTS.find((p) => p.slug === slugAfter(path, '/projects/'));
  if (project) {
    return describe(
      `${project.title} – ${project.subtitle} | Furniconcepts Projects`,
      `See how Furniconcepts furnished ${project.title}, ${project.subtitle}: furniture supply, fit-out and installation by our teams in Dubai, India and Singapore.`,
    );
  }
  const catalog = CATALOGS.find((c) => c.slug === slugAfter(path, '/catalogs/'));
  if (catalog) {
    return describe(`${catalog.brand} Catalogue – ${catalog.title} | Furniconcepts`, catalog.intro);
  }
  if (path === '/categories') {
    return describe(
      'Furniture Categories | Furniconcepts',
      'Browse Furniconcepts furniture by category: office, hospital, school, hotel, airport, auditorium, stadium, lounge and outdoor furniture.',
    );
  }
  if (path === '/brand-guidelines') {
    return describe(
      'Brand Guidelines | Furniconcepts',
      'The Furniconcepts brand guidelines: logo, symbol, colours, typography, photography and voice. Download the logo files and brand kit.',
    );
  }
  if (path === '/privacy-policy') {
    return describe(
      'Privacy Policy | Furniconcepts',
      'How Furniconcepts collects, uses and protects personal information from our website, enquiry forms, newsletter and career applications.',
    );
  }
  if (path === '/thank-you') {
    return { title: 'Thank You | Furniconcepts', meta: [{ name: 'description', content: 'Your enquiry has been sent to the Furniconcepts team.' }, { name: 'robots', content: 'noindex, follow' }] };
  }
  if (path === '/home-old') {
    return { title: 'Furniconcepts', meta: [{ name: 'robots', content: 'noindex, follow' }] };
  }
  return null;
}

/** Every page with tags of its own: the build writes a static HTML file for each. */
export function seoRoutes() {
  return [
    ...Object.keys(SEO).filter((p) => CARPETS_LIVE || p !== '/carpets.php'),
    '/categories',
    '/brand-guidelines',
    '/privacy-policy',
    '/thank-you',
    '/home-old',
    ...PROJECTS.map((p) => `/projects/${p.slug}`),
    ...CATALOGS.map((c) => `/catalogs/${c.slug}`),
  ];
}

/** A non-blog page's finished tags, or null when it has none of its own. */
export function staticSeo(path) {
  if (path === '/carpets.php' && !CARPETS_LIVE) return null;
  const seo = SEO[path] ?? generated(path);
  if (!seo) return null;
  // the retired home page still points search engines at the real one
  return finalizeSeo(seo, path === '/home-old' ? '/' : path);
}

/** Any page's finished tags; blog pages load theirs from public/blog-content. */
export async function seoFor(requested, loadBlogContent) {
  const path = ALIASES[requested] ?? requested;
  if (path === '/blogs.php') {
    const { seo } = await loadBlogContent('_index');
    return finalizeSeo(seo, '/blogs.php');
  }
  const article = getArticleByPath(decodeURI(path));
  if (article) {
    const { seo } = await loadBlogContent(article.slug);
    return finalizeSeo(seo, article.path);
  }
  return staticSeo(path) ?? NOT_FOUND_SEO;
}

