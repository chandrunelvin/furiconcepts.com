/**
 * Country versions of each page, from the "Country tags" list of 30 December
 * 2026, keyed by the furniconcepts.com path. A page listed here names itself as
 * the UAE page (en-AE) and as x-default. Pages not listed keep plain "en".
 *
 * Google only uses a set once every page in it links back, so the India and
 * Singapore sites need their matching tags too.
 */
import { CARPETS_LIVE, BRAND_PAGES_LIVE, COUNTRY_PAGES_LIVE } from './launch.js';

const IN = 'https://www.furniconceptsindia.com';
const SG = 'https://furniconcepts.sg';

export const HREFLANG = {
  '/': { 'en-IN': `${IN}/`, 'en-SG': `${SG}/` },
  '/about': { 'en-IN': `${IN}/about.php`, 'en-SG': `${SG}/about` },
  '/acoustic-pods-vs-phone-booths.php': { 'en-IN': `${IN}/acoustic-pods-vs-phone-booths.php` },
  '/acoustic-pods.php': { 'en-IN': `${IN}/acoustic-pods.php`, 'en-SG': `${SG}/categories/acoustic-pods` },
  '/acoustic-solutions.php': { 'en-IN': `${IN}/acoustic-solutions.php` },
  '/airport-seating.php': { 'en-IN': `${IN}/airport-seating.php`, 'en-SG': `${SG}/categories/airport-seating` },
  '/auditorium-seating.php': { 'en-IN': `${IN}/auditorium-seating.php`, 'en-SG': `${SG}/categories/auditorium` },
  '/blogs.php': { 'en-IN': `${IN}/blogs.php` },
  '/brands/audia-italia': { 'en-IN': `${IN}/audiaitalia.php`, 'en-SG': `${SG}/brands/audia-italia` },
  '/brands/bestuhl': { 'en-IN': `${IN}/bestuhl.php`, 'en-SG': `${SG}/brands/bestuhl` },
  '/brands/broad-power': { 'en-IN': `${IN}/broad-power.php`, 'en-SG': `${SG}/brands/broad-power` },
  '/brands/cavaletti': { 'en-IN': `${IN}/cavaletti.php`, 'en-SG': `${SG}/brands/cavaletti` },
  '/brands/forma5': { 'en-IN': `${IN}/forma5.php`, 'en-SG': `${SG}/brands/forma5` },
  '/brands/gebbwork': { 'en-IN': `${IN}/gebbwork.php`, 'en-SG': `${SG}/brands/gebbwork` },
  '/brands/jwesys': { 'en-IN': `${IN}/jwesys.php`, 'en-SG': `${SG}/brands/jwesys` },
  '/brands/leadcom': { 'en-IN': `${IN}/leadcom.php`, 'en-SG': `${SG}/brands/leadcom` },
  '/brands/libero-italy': { 'en-IN': `${IN}/libero.php`, 'en-SG': `${SG}/brands/libero-italy` },
  '/brands/markant': { 'en-IN': `${IN}/markant.php`, 'en-SG': `${SG}/brands/markant` },
  '/brands/merryfair': { 'en-IN': `${IN}/merryfair.php`, 'en-SG': `${SG}/brands/merryfair` },
  '/brands/musepod': { 'en-IN': `${IN}/musepod.php`, 'en-SG': `${SG}/brands/musepod` },
  '/brands/nitrocare': { 'en-IN': `${IN}/nitrocare.php`, 'en-SG': `${SG}/brands/nitrocare` },
  '/brands/parin': { 'en-IN': `${IN}/parin.php`, 'en-SG': `${SG}/brands/parin` },
  '/brands/safe-lockers': { 'en-IN': `${IN}/safe-lockers.php`, 'en-SG': `${SG}/brands/safe-lockers` },
  '/brands/scab-italy': { 'en-IN': `${IN}/scab.php`, 'en-SG': `${SG}/brands/scab-italy` },
  '/brands/worklyffe': { 'en-IN': `${IN}/worklyf.php`, 'en-SG': `${SG}/brands/worklyffe` },
  '/brands/zumbooth': { 'en-IN': `${IN}/zumbooth.php`, 'en-SG': `${SG}/brands/zumbooth` },
  '/career.php': { 'en-IN': `${IN}/career.php` },
  '/certificates.php': { 'en-IN': `${IN}/certificates.php` },
  '/commercial-umbrella-pricing-guide.php': { 'en-IN': `${IN}/commercial-umbrella-pricing-guide.php` },
  '/contact': { 'en-IN': `${IN}/contact.php`, 'en-SG': `${SG}/contact` },
  '/download-profiles': { 'en-IN': `${IN}/download-profile.php` },
  '/download-profiles/audia-italia': { 'en-IN': `${IN}/audiaitalia-profiles.php` },
  '/download-profiles/cavaletti': { 'en-IN': `${IN}/cavaletti-profiles.php` },
  '/download-profiles/dogus': { 'en-IN': `${IN}/dogus-profiles.php` },
  '/download-profiles/furniconcepts/airport-lounge-seating': { 'en-IN': `${IN}/fc-airport-lounge-seating.php` },
  '/download-profiles/furniconcepts/chair': { 'en-IN': `${IN}/fc-chair.php` },
  '/download-profiles/furniconcepts/company-profile': { 'en-IN': `${IN}/fc-company-profile.php` },
  '/download-profiles/furniconcepts/control-console-room': { 'en-IN': `${IN}/fc-control-console-room.php` },
  '/download-profiles/furniconcepts/education': { 'en-IN': `${IN}/fc-education.php` },
  '/download-profiles/furniconcepts/height-adjustable-desk': { 'en-IN': `${IN}/fc-height-adjustable-desk.php` },
  '/download-profiles/furniconcepts/hospital-clinic-laboratory-and-warehouse-chairs': { 'en-IN': `${IN}/fc-hospital-clinic-laboratory-and-warehouse-chairs.php` },
  '/download-profiles/furniconcepts/hotel-and-restaurant-profile': { 'en-IN': `${IN}/fc-hotel-and-restaurant-profile.php` },
  '/download-profiles/furniconcepts/interactive-display-screens': { 'en-IN': `${IN}/fc-interactive-display-screens.php` },
  '/download-profiles/furniconcepts/light-and-floor': { 'en-IN': `${IN}/fc-light-and-floor.php` },
  '/download-profiles/furniconcepts/outdoor-furniture': { 'en-IN': `${IN}/fc-outdoor-furniture.php` },
  '/download-profiles/furniconcepts/phone-booth': { 'en-IN': `${IN}/fc-phone-booth.php` },
  '/download-profiles/furniconcepts/power-modules': { 'en-IN': `${IN}/fc-power-modules.php` },
  '/download-profiles/furniconcepts/racking-and-shelving': { 'en-IN': `${IN}/fc-racking-and-shelving.php` },
  '/download-profiles/furniconcepts/saloon-and-spa': { 'en-IN': `${IN}/fc-saloon-and-spa.php` },
  '/download-profiles/furniconcepts/sofa': { 'en-IN': `${IN}/fc-sofa.php` },
  '/download-profiles/furniconcepts/soft-lounge-seating': { 'en-IN': `${IN}/fc-soft-lounge-seating.php` },
  '/download-profiles/furniconcepts/wall-paint-solution': { 'en-IN': `${IN}/fc-wall-paint-solution.php` },
  '/download-profiles/gebbwork': { 'en-IN': `${IN}/gebbwork-profiles.php` },
  '/download-profiles/leadcom': { 'en-IN': `${IN}/leadcom-profiles.php` },
  '/download-profiles/markant': { 'en-IN': `${IN}/markant-profiles.php` },
  '/download-profiles/parin': { 'en-IN': `${IN}/parin-profiles.php` },
  '/download-profiles/phoenix': { 'en-IN': `${IN}/phoenix-profiles.php` },
  '/download-profiles/scab': { 'en-IN': `${IN}/scab-profiles.php` },
  '/download-profiles/versalink': { 'en-IN': `${IN}/versalink-profiles.php` },
  '/download-profiles/worklyffe': { 'en-IN': `${IN}/worklyf-profiles.php` },
  '/espattio-furniture-dubai.php': { 'en-IN': `${IN}/espattio.php` },
  '/furniture-manufacturer-dubai-guide.php': { 'en-IN': `${IN}/furniture-manufacturers-india-guide.php` },
  '/hospital-furniture.php': { 'en-IN': `${IN}/hospital-furniture.php`, 'en-SG': `${SG}/categories/hospital` },
  '/hotel-furniture-manufacturers.php': { 'en-IN': `${IN}/hotel-furniture-manufacturers.php`, 'en-SG': `${SG}/categories/hotel-furniture` },
  '/icu-bed-vs-electric-hospital-bed.php': { 'en-IN': `${IN}/icu-bed-vs-electric-hospital-bed.php` },
  '/lounge-seating.php': { 'en-IN': `${IN}/lounge-seating.php`, 'en-SG': `${SG}/categories/lounge-seating` },
  '/newsletter.php': { 'en-IN': `${IN}/newsletter.php` },
  '/office-furniture.php': { 'en-IN': `${IN}/office-furniture.php`, 'en-SG': `${SG}/categories/office-furniture` },
  '/outdoor-indoor-umbrella-supplier.php': { 'en-IN': `${IN}/outdoor-indoor-umbrella-supplier.php` },
  '/projects': { 'en-IN': `${IN}/projects/index.php` },
  '/retractable-vs-fixed-auditorium-seating.php': { 'en-IN': `${IN}/retractable-vs-fixed-auditorium-seating.php` },
  '/retractable-vs-fixed-stadium-seating.php': { 'en-IN': `${IN}/retractable-vs-fixed-stadium-seating.php` },
  '/school-furniture-dubai-guide.php': { 'en-IN': `${IN}/school-furniture-india-guide.php` },
  '/school-furniture.php': { 'en-IN': `${IN}/school-furniture.php`, 'en-SG': `${SG}/categories/school` },
  '/stadium-seating.php': { 'en-IN': `${IN}/stadium-seating.php`, 'en-SG': `${SG}/categories/stadium` },
  '/telescopic-cinema-seating-manufacturer-dubai.php': { 'en-IN': `${IN}/telescopic-seating-india.php`, 'en-SG': `${SG}/categories/telescopic` },
  '/top-furniture-brands-dubai.php': { 'en-IN': `${IN}/top-furniture-brands-india.php` },
};

/**
 * The new category pages (30 December 2026). Used once COUNTRY_PAGES_LIVE is on
 * in launch.js; until then those India and Singapore pages do not exist. These
 * pages name the UAE (en-AE) instead of plain English (en), as in the supplied list.
 */
const NEW_CATEGORY_SETS = {
  '/waiting-area-furniture-guide.php': { 'en-IN': `${IN}/waiting-area-seating.php`, 'en-SG': `${SG}/categories/waiting-area-seating` },
  '/cafe-furniture.php': { 'en-IN': `${IN}/cafe-furniture.php` },
  ...(CARPETS_LIVE && { '/carpets.php': { 'en-IN': `${IN}/carpets.php`, 'en-SG': `${SG}/categories/carpets` } }),
  '/marine-cruise-ship-furniture.php': { 'en-IN': `${IN}/marine-yacht-furniture.php`, 'en-SG': `${SG}/categories/marine-yacht-furniture` },
  '/military-defence-furniture.php': { 'en-IN': `${IN}/military-furniture.php`, 'en-SG': `${SG}/categories/military-furniture` },
  '/control-room-monitoring-furniture.php': { 'en-IN': `${IN}/control-room-furniture.php`, 'en-SG': `${SG}/categories/control-room-furniture` },
  '/luxury-salon-furniture-spa-furniture-supplier.php': { 'en-IN': `${IN}/salon-spa-furniture.php`, 'en-SG': `${SG}/categories/salon-spa-furniture` },
  '/warehouse-racking-shelving-systems-dubai.php': { 'en-IN': `${IN}/warehouse-racking.php`, 'en-SG': `${SG}/categories/warehouse-racking` },
  '/outdoor-indoor-umbrella-supplier.php': { 'en-IN': `${IN}/outdoor-indoor-umbrella-supplier.php`, 'en-SG': `${SG}/categories/umbrellas` },
  '/acoustic-solutions.php': { 'en-IN': `${IN}/acoustic-solutions.php`, 'en-SG': `${SG}/categories/acoustic-panels` },
};

/**
 * Brand pages and Espattio (30 December 2026). Used once BRAND_PAGES_LIVE is on
 * in launch.js; until then most of these India and Singapore pages do not exist.
 */
const brandSet = (slug) => ({ 'en-IN': `${IN}/${slug}.php`, 'en-SG': `${SG}/brands/${slug}` });
const BRAND_SETS = {
  ...Object.fromEntries(['versalink', 'phoenix', 'teachmint', 'konektra', 'penworkers', 'cms-electracom', 'omt', 'dogus']
    .map((slug) => [`/brands/${slug}`, brandSet(slug)])),
  '/espattio-furniture-dubai.php': brandSet('espattio'),
};

/** The page's full set: itself (en-AE when it has country versions, otherwise en) and x-default, plus any country versions. */
export function hreflangFor(path, canonical) {
  const countries = (COUNTRY_PAGES_LIVE && NEW_CATEGORY_SETS[path])
    || (BRAND_PAGES_LIVE && BRAND_SETS[path])
    || HREFLANG[path];
  return [
    { hreflang: countries ? 'en-AE' : 'en', href: canonical },
    ...Object.entries(countries ?? {}).map(([hreflang, href]) => ({ hreflang, href })),
    { hreflang: 'x-default', href: canonical },
  ];
}
