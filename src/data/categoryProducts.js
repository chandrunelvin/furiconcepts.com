/**
 * Products shown on each category page, drawn from the brand catalogues in
 * brands.js. Each category lists [brand slug, product group keys, name filter?,
 * tab names?] entries; a group key is a brand's product category (e.g.
 * 'auditorium-seating'), and the optional filter keeps only matching product
 * names when a group mixes in things that don't belong (Markant's privacy
 * group also holds screens). Tab names rename a group for this page only, so
 * Leadcom's auditorium seats can read as stand seating on the stadium page.
 * Only products that truly belong to the category are listed.
 * Groups that share a name across brands merge into one tab.
 *
 * An entry may also be a group from catalogueProducts.js, or [group, tab name]
 * to file it under another tab.
 */
import { BRANDS } from './brands.js';
import { JWESYS_BENCHES, JWESYS_TELESCOPIC, LEADCOM_STADIUM, LEADCOM_TELESCOPIC, UMBRELLAS } from './catalogueProducts.js';

const SOURCES = {
  '/acoustic-pods.php': [
    ['musepod', ['mp-series', 'me-series', 'pods'], null, { 'mp-series': 'Pods', 'me-series': 'Pods' }],
    ['zumbooth', ['booths']],
    ['leadcom', ['acoustic-pods-and-cabins']],
    ['markant', ['focus-and-privacy'], /pod|calma|skyhub/i],
  ],
  '/acoustic-solutions.php': [
    // the page is about panels, so they come before the pods
    ['versalink', ['acoustic-panels-and-boards'], /ceiling|echo|hanging|mood/i, { 'acoustic-panels-and-boards': 'Acoustic Panels' }],
    ['musepod', ['mp-series', 'me-series', 'pods'], null, { 'mp-series': 'Pods', 'me-series': 'Pods' }],
    ['zumbooth', ['booths']],
    ['leadcom', ['acoustic-pods-and-cabins']],
    ['markant', ['focus-and-privacy'], /pod|calma|skyhub/i],
  ],
  '/airport-seating.php': [
    ['leadcom', ['public-and-waiting-seating']],
    ['merryfair', ['beam-seating']],
    ['parin', ['public-seating']],
  ],
  '/auditorium-seating.php': [
    ['leadcom', ['auditorium-seating']],
    ['audia-italia', ['auditorium-seating']],
  ],
  '/hotel-furniture-manufacturers.php': [
    ['libero-italy', ['armchairs', 'sofas', 'stools', 'poufs-and-benches']],
    ['scab-italy', ['chairs-and-armchairs', 'barstools', 'sofas-and-lounge', 'tables-and-bases', 'coffee-tables-and-accessories']],
    ['safe-lockers', ['hotel-and-home-safes'], /hotel/i],
  ],
  '/cafe-furniture.php': [
    ['scab-italy', ['chairs-and-armchairs', 'barstools', 'tables-and-bases', 'sofas-and-lounge']],
    ['worklyffe', ['lounge-seating'], null, { 'lounge-seating': 'Sofas & Lounge' }],
  ],
  '/hospital-furniture.php': [
    ['nitrocare', ['hospital-beds-and-baby-cots', 'examination-and-treatment', 'attendant-chairs-and-sofa-beds', 'medical-stools', 'carts-and-mobility']],
    ['parin', ['healthcare-furniture']],
  ],
  '/lounge-seating.php': [
    ['cavaletti', ['lounge']],
    ['libero-italy', ['armchairs', 'sofas', 'poufs-and-benches']],
    ['scab-italy', ['sofas-and-lounge']],
    ['markant', ['lounge-and-soft-seating']],
    ['worklyffe', ['lounge-seating']],
    ['merryfair', ['lounge-seating']],
  ],
  '/military-defence-furniture.php': [
    ['broad-power', ['monitor-arms', 'cable-management']],
    ['markant', ['desks']],
    ['merryfair', ['task-chairs']],
    ['cavaletti', ['task'], null, { task: 'Task Chairs' }],
    ['forma5', ['task-chairs', 'desks-and-workstations']],
    ['leadcom', ['auditorium-seating', 'education-and-lecture']],
    ['audia-italia', ['auditorium-seating']],
    ['safe-lockers', ['fireproof-and-deposit-safes', 'vault-doors-and-custom']],
    ['nitrocare', ['hospital-beds-and-baby-cots', 'examination-and-treatment']],
  ],
  '/office-furniture.php': [
    ['cavaletti', ['task', 'executive', 'visitor']],
    ['merryfair', ['task-chairs', 'executive-chairs', 'visitor-and-stacking-chairs', 'workstations', 'desks-and-tables'], null, {
      workstations: 'Desks & Workstations',
      'desks-and-tables': 'Desks & Workstations',
    }],
    ['gebbwork', ['management-desks', 'executive-desks', 'directors-tables', 'meeting-tables', 'front-desks'], null, {
      'management-desks': 'Executive Desks',
      'directors-tables': 'Executive Desks',
    }],
    ['forma5', ['desks-and-workstations', 'meeting-and-training-tables', 'storage', 'task-chairs', 'executive-chairs'], null, {
      'meeting-and-training-tables': 'Meeting Tables',
    }],
    ['markant', ['executive-chairs', 'meeting-and-visitor-chairs', 'tables', 'desks', 'storage-and-accessories'], null, {
      'meeting-and-visitor-chairs': 'Visitor & Stacking Chairs',
      tables: 'Meeting Tables',
      desks: 'Desks & Workstations',
      'storage-and-accessories': 'Storage',
    }],
    ['leadcom', ['workstations-and-tables'], null, { 'workstations-and-tables': 'Desks & Workstations' }],
    ['worklyffe', ['conference-tables'], null, { 'conference-tables': 'Meeting Tables' }],
    ['broad-power', ['power-and-data-modules', 'monitor-arms', 'cable-management'], null, {
      'monitor-arms': 'Monitor Arms & Cables',
      'cable-management': 'Monitor Arms & Cables',
    }],
  ],
  // stadium seats and benches first, then VIP boxes and the concourse
  '/stadium-seating.php': [
    [LEADCOM_STADIUM],
    ['penworkers', ['stadium-seating'], null, { 'stadium-seating': 'Stadium Seats' }],
    ['merryfair', ['auditorium-and-stadium-seating'], /stadium/i, { 'auditorium-and-stadium-seating': 'Stadium Seats' }],
    [JWESYS_BENCHES],
    [LEADCOM_TELESCOPIC, 'Benches & Retractable Stands'],
    [JWESYS_TELESCOPIC, 'Benches & Retractable Stands'],
    ['leadcom', ['auditorium-seating', 'vip-cinema-recliners', 'public-and-waiting-seating'], null, {
      'auditorium-seating': 'VIP Stand Seating',
      'vip-cinema-recliners': 'VIP Box & Lounge Recliners',
      'public-and-waiting-seating': 'Concourse & Beam Seating',
    }],
    ['merryfair', ['beam-seating'], null, { 'beam-seating': 'Concourse & Beam Seating' }],
    ['parin', ['public-seating'], null, { 'public-seating': 'Concourse & Beam Seating' }],
  ],
  '/school-furniture.php': [
    ['leadcom', ['education-and-lecture']],
    ['merryfair', ['education-seating']],
    ['worklyffe', ['training-tables', 'student-tables']],
    ['parin', ['educational-furniture']],
  ],
  '/telescopic-cinema-seating-manufacturer-dubai.php': [
    [JWESYS_TELESCOPIC],
    [JWESYS_BENCHES, 'Telescopic Seating'],
    [LEADCOM_TELESCOPIC],
    ['leadcom', ['auditorium-seating', 'vip-cinema-recliners']],
    ['audia-italia', ['auditorium-seating']],
  ],
  '/outdoor-indoor-umbrella-supplier.php': UMBRELLAS.map((group) => [group]),
};

/**
 * The acoustic pod pages sort every pod by how many people it seats instead of
 * by brand group. First matching rule wins; anything unmatched is a single pod.
 * Acoustic panels are not pods and keep their own tab, in front.
 */
const PANELS = 'acoustic-panels';
const POD_PAGES = new Set(['/acoustic-pods.php', '/acoustic-solutions.php']);
const POD_SIZES = [
  { key: 'single-pods', label: 'Single Pods', icon: 'person' },
  { key: 'double-pods', label: 'Double Pods', icon: 'people' },
  { key: 'meeting-pods', label: 'Meeting Pods', icon: 'box' },
];
const podSize = (name) => {
  if (/^(MP|ME)[35]$|quartet|ensemble|meeting pod|premium cabin|standard cabin|calma large|hybrid pod|skyhub/i.test(name)) return POD_SIZES[2];
  if (/^(MP|ME)2$|duo|calma medium/i.test(name)) return POD_SIZES[1];
  return POD_SIZES[0];
};

const slugify = (text) =>
  text.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

/** The product explorer data for a category page, or null if it has none. */
export function categoryProducts(path, name) {
  const sources = SOURCES[path];
  if (!sources) return null;

  const tabs = new Map();
  const items = [];
  for (const [slug, groups, only, names = {}] of sources) {
    if (typeof slug === 'object') {
      // a catalogue group: [group, tab name?]
      const group = slug;
      const label = groups ?? group.label;
      const tab = slugify(label);
      const brand = BRANDS[group.slug];
      if (!tabs.has(tab)) tabs.set(tab, { key: tab, label, icon: group.icon });
      for (const p of group.items) {
        items.push({ ...p, category: tab, type: label, brand: brand?.name ?? group.brand, origin: brand?.origin });
      }
      continue;
    }
    const brand = BRANDS[slug];
    if (!brand) continue;
    const { categories, items: all } = brand.products;
    for (const key of groups) {
      const group = categories.find((c) => c.key === key);
      if (!group) continue;
      const label = names[key] ?? group.label;
      const tab = slugify(label);
      if (!tabs.has(tab)) tabs.set(tab, { key: tab, label, icon: group.icon });
      for (const p of all.filter((x) => x.category === key && (!only || only.test(x.name)))) {
        items.push({
          ...p,
          id: `${slug}-${p.id}`,
          category: tab,
          type: label,
          brand: brand.name,
          origin: brand.origin,
        });
      }
    }
  }
  if (!items.length) return null;

  let categories = [...tabs.values()];
  if (POD_PAGES.has(path)) {
    for (const item of items) {
      if (item.category === PANELS) continue;
      const size = podSize(item.name);
      item.category = size.key;
      item.type = size.label;
    }
    categories = [tabs.get(PANELS), ...POD_SIZES].filter((t) => t && items.some((i) => i.category === t.key));
    const order = [PANELS, ...POD_SIZES.map((t) => t.key)];
    items.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
  }

  return {
    eyebrow: `${name} Products`,
    title: `Explore Our ${name} Range`,
    intro: `Products from the partner brands Furniconcepts supplies for ${name.toLowerCase()} projects in Dubai and across the UAE. Tap any product to enquire.`,
    download: { label: 'Request Catalogue', href: '/download-profiles' },
    whatsapp: '971503782215',
    enquiryNote: 'Send us an enquiry now, we will get back to you asap.',
    viewAll: { label: `View All ${name} Products` },
    categories: [{ key: 'all', label: 'All Products', icon: 'grid' }, ...categories],
    items,
  };
}
