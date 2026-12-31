import { CATEGORY_PAGES } from './categories.js';

/**
 * What sitemap.xml says about each page. The build (blog-pages.js) decides
 * which pages are listed; this file sets their order, priority and date.
 */

/**
 * The day a page's text last really changed. When you change a page's text, set
 * its date here and leave the others alone: Google only trusts true dates, so a
 * page whose date is not known has none.
 */
const LASTMOD = {
  '/': '2026-12-31',
  '/acoustic-pods.php': '2026-12-31',
  '/acoustic-solutions.php': '2026-12-31',
  '/airport-seating.php': '2026-12-31',
  '/auditorium-seating.php': '2026-12-31',
  '/cafe-furniture.php': '2026-12-31',
  '/espattio-furniture-dubai.php': '2026-12-31',
  '/hospital-furniture.php': '2026-12-31',
  '/hotel-furniture-manufacturers.php': '2026-12-31',
  '/lounge-seating.php': '2026-12-31',
  '/office-furniture.php': '2026-12-31',
  '/outdoor-indoor-umbrella-supplier.php': '2026-12-31',
  '/projects': '2026-12-31',
  '/school-furniture.php': '2026-12-31',
  '/stadium-seating.php': '2026-12-31',
  '/telescopic-cinema-seating-manufacturer-dubai.php': '2026-12-31',
  '/brands/audia-italia': '2026-12-31',
  '/brands/bestuhl': '2026-12-31',
  '/brands/broad-power': '2026-12-31',
  '/brands/cavaletti': '2026-12-31',
  '/brands/forma5': '2026-12-31',
  '/brands/gebbwork': '2026-12-31',
  '/brands/jwesys': '2026-12-31',
  '/brands/leadcom': '2026-12-31',
  '/brands/libero-italy': '2026-12-31',
  '/brands/markant': '2026-12-31',
  '/brands/merryfair': '2026-12-31',
  '/brands/musepod': '2026-12-31',
  '/brands/nitrocare': '2026-12-31',
  '/brands/parin': '2026-12-31',
  '/brands/safe-lockers': '2026-12-31',
  '/brands/scab-italy': '2026-12-31',
  '/brands/versalink': '2026-12-31',
  '/brands/worklyffe': '2026-12-31',
  '/brands/zumbooth': '2026-12-31',
  '/control-room-monitoring-furniture.php': '2026-12-30',
  '/furniture-manufacturer-dubai-guide.php': '2026-12-30',
  '/italian-furniture-brands-global.php': '2026-12-30',
  '/luxury-salon-furniture-spa-furniture-supplier.php': '2026-12-30',
  '/military-defence-furniture.php': '2026-12-30',
  '/office-furniture-solutions.php': '2026-12-30',
  '/office-pod-phone-booth-supplier-dubai-singapore-india.php': '2026-12-30',
  '/school-furniture-dubai-guide.php': '2026-12-30',
  '/technology-enabled-office-furniture.php': '2026-12-30',
  '/waiting-area-furniture-guide.php': '2026-12-30',
  '/brands/cms-electracom': '2026-12-30',
  '/brands/dogus': '2026-12-30',
  '/brands/konektra': '2026-12-30',
  '/brands/omt': '2026-12-30',
  '/brands/penworkers': '2026-12-30',
  '/brands/phoenix': '2026-12-30',
  '/brands/teachmint': '2026-12-30',
};

/** Pages with a category keyword: the category pages, and the articles that act as one. */
const CATEGORY_KEYWORD = new Set([
  '/',
  ...CATEGORY_PAGES.map((c) => c.path),
  '/control-room-monitoring-furniture.php',
  '/luxury-salon-furniture-spa-furniture-supplier.php',
  '/office-furniture-solutions.php',
  '/office-pod-phone-booth-supplier-dubai-singapore-india.php',
  '/technology-enabled-office-furniture.php',
  '/waiting-area-furniture-guide.php',
  '/warehouse-racking-shelving-systems-dubai.php',
]);
const MAIN = new Set(['/about', '/categories', '/contact', '/projects']);
const MINOR = new Set(['/brand-guidelines', '/career.php', '/newsletter.php', '/privacy-policy']);

/** Priority of each kind of page. A page belongs to the first group it matches. */
const GROUPS = [
  ['1.0', (p) => CATEGORY_KEYWORD.has(p)],
  ['0.9', (p) => p.startsWith('/brands/') || p === '/espattio-furniture-dubai.php'],
  ['0.7', (p) => MAIN.has(p)],
  ['0.5', (p) => p.startsWith('/projects/')],
  ['0.3', (p) => p.startsWith('/catalogs/') || p.startsWith('/download-profiles')],
  ['0.3', (p) => MINOR.has(p)],
  ['0.6', () => true], // the blog and its articles
];

/** Pages as { path, priority, lastmod }, highest priority first, then by address. */
export function sitemapEntries(paths) {
  return [...new Set(paths)]
    .map((path) => {
      const group = GROUPS.findIndex(([, matches]) => matches(path));
      return { path, group, priority: GROUPS[group][0], lastmod: LASTMOD[path] };
    })
    .sort((a, b) => b.priority - a.priority || a.group - b.group || (a.path < b.path ? -1 : 1));
}
