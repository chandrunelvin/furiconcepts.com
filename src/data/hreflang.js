/**
 * Hreflang sets: the same page for each country, from the "Hreflang sets"
 * sheet of the URL fixes and India plan. Keyed by the furniconcepts.com path.
 *
 * furniconcepts.com is the global site: every page carries hreflang "en" and
 * x-default for itself, and the pages below also list their country versions.
 *
 * A country is left out while its page does not exist yet. Google only uses a
 * set once every page in it links back, so the India and Singapore pages need
 * the same set (with this site as en and x-default) before it takes effect.
 *
 * Left out on purpose:
 * - /acoustic-pods.php: hidden here, its visitors go to /acoustic-solutions.php
 * - cruise ship page: furniconceptsindia.com/marine-cruise-ship-furniture-india.php
 *   is not live yet and the sheet has no Singapore page
 * - telescopic seating: furniconceptsindia.com/telescopic-seating-india.php is
 *   not live yet; add its en-IN line when it is
 */
const IN = 'https://www.furniconceptsindia.com';
const SG = 'https://furniconcepts.sg';

export const HREFLANG = {
  '/hospital-furniture.php': { 'en-IN': `${IN}/hospital-furniture.php`, 'en-SG': `${SG}/categories/hospital` },
  '/auditorium-seating.php': { 'en-IN': `${IN}/auditorium-seating.php`, 'en-SG': `${SG}/categories/auditorium` },
  '/airport-seating.php': { 'en-IN': `${IN}/airport-seating.php`, 'en-SG': `${SG}/categories/airport-seating` },
  '/stadium-seating.php': { 'en-IN': `${IN}/stadium-seating.php`, 'en-SG': `${SG}/categories/stadium` },
  '/lounge-seating.php': { 'en-IN': `${IN}/lounge-seating.php`, 'en-SG': `${SG}/categories/lounge-seating` },
  '/office-furniture.php': { 'en-IN': `${IN}/office-furniture.php`, 'en-SG': `${SG}/categories/office-furniture` },
  '/hotel-furniture-manufacturers.php': { 'en-IN': `${IN}/hotel-furniture-manufacturers.php`, 'en-SG': `${SG}/categories/hotel-furniture` },
  '/school-furniture.php': { 'en-IN': `${IN}/school-furniture.php`, 'en-SG': `${SG}/categories/school` },
  '/outdoor-indoor-umbrella-supplier.php': { 'en-IN': `${IN}/outdoor-indoor-umbrella-supplier.php`, 'en-SG': `${SG}/categories/outdoor-indoor` },
  '/telescopic-cinema-seating-manufacturer-dubai.php': { 'en-SG': `${SG}/categories/telescopic` },

  '/brands/cavaletti': { 'en-IN': `${IN}/cavaletti.php`, 'en-SG': `${SG}/brands/cavaletti` },
  '/brands/gebbwork': { 'en-IN': `${IN}/gebbwork.php`, 'en-SG': `${SG}/brands/gebbwork` },
  '/brands/leadcom': { 'en-IN': `${IN}/leadcom.php`, 'en-SG': `${SG}/brands/leadcom` },
  '/brands/forma5': { 'en-IN': `${IN}/forma5.php`, 'en-SG': `${SG}/brands/forma5` },
  '/brands/broad-power': { 'en-IN': `${IN}/broad-power.php`, 'en-SG': `${SG}/brands/broad-power` },
  '/brands/musepod': { 'en-IN': `${IN}/musepod.php`, 'en-SG': `${SG}/brands/musepod` },
  '/brands/zumbooth': { 'en-IN': `${IN}/zumbooth.php`, 'en-SG': `${SG}/brands/zumbooth` },
  '/brands/parin': { 'en-IN': `${IN}/parin.php`, 'en-SG': `${SG}/brands/parin` },
  '/brands/libero-italy': { 'en-IN': `${IN}/libero.php`, 'en-SG': `${SG}/brands/libero-italy` },
  '/brands/nitrocare': { 'en-IN': `${IN}/nitrocare.php`, 'en-SG': `${SG}/brands/nitrocare` },
  '/brands/jwesys': { 'en-IN': `${IN}/jwesys.php`, 'en-SG': `${SG}/brands/jwesys` },
  '/brands/audia-italia': { 'en-IN': `${IN}/audiaitalia.php`, 'en-SG': `${SG}/brands/audia-italia` },
  '/brands/scab-italy': { 'en-IN': `${IN}/scab.php`, 'en-SG': `${SG}/brands/scab-italy` },
  '/brands/markant': { 'en-IN': `${IN}/markant.php`, 'en-SG': `${SG}/brands/markant` },
  '/brands/worklyffe': { 'en-IN': `${IN}/worklyf.php`, 'en-SG': `${SG}/brands/worklyffe` },
  '/brands/merryfair': { 'en-IN': `${IN}/merryfair.php`, 'en-SG': `${SG}/brands/merryfair` },
  '/brands/bestuhl': { 'en-IN': `${IN}/bestuhl.php`, 'en-SG': `${SG}/brands/bestuhl` },
};

/** The page's full set: en and x-default are the page itself (the global site), then any country versions. */
export function hreflangFor(path, canonical) {
  const others = HREFLANG[path] ?? {};
  return [
    { hreflang: 'en', href: canonical },
    ...Object.entries(others).map(([hreflang, href]) => ({ hreflang, href })),
    { hreflang: 'x-default', href: canonical },
  ];
}
