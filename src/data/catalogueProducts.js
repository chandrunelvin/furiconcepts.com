/**
 * Products taken from the PDF catalogues in public/pdfs that no brand page
 * lists: the umbrella range, and Leadcom's and Jwesys's stand and telescopic
 * seating. categoryProducts.js puts them on the category pages. Sizes and
 * materials are the catalogues' own.
 *
 * `photo: true` marks a picture taken in a room, which fills its tile; the
 * others are cut out on white.
 */
const umbrella = (id, name, description) => ({ id, name, description, image: `/images/umbrellas/${id}.webp`, caption: `${name} umbrella` });

/** `slug` names the brand; without one, the products carry the group's own `brand`. */
const UMBRELLA = { brand: 'Furniconcepts', icon: 'sparkle' };
export const UMBRELLAS = [
  {
    ...UMBRELLA,
    label: 'Cantilever Umbrellas',
    items: [
      umbrella('banana-plus', 'BANANA Plus Side Pole', 'Side-pole umbrella with a canopy that tilts to follow the sun. Square 300 x 300 and 400 x 400 cm, circular 350 cm, rectangle 300 x 400 cm.'),
      umbrella('banana-classic-square', 'BANANA Classic Side Pole, Square', 'Side-pole umbrella that keeps the space under the canopy clear. Square 300, 350 and 400 cm, rectangle 300 x 400 cm.'),
      umbrella('banana-classic-circular', 'BANANA Classic Side Pole, Circular', 'Side-pole umbrella with a round canopy: 300, 350, 400 and 500 cm.'),
      umbrella('banana-t-double', 'BANANA "T" Model Double', 'Two canopies on one centre pole. Circular 300 and 350 cm, square 300 and 350 cm.'),
      umbrella('banana-classic-double', 'BANANA Classic Double / Quadruple', 'Two or four side-pole canopies together, each 300 x 300 cm.'),
      umbrella('banana-plus-double', 'BANANA Plus Double', 'Two tilting side-pole canopies. Square 300 cm, circular 350 cm, rectangle 300 x 400 cm.'),
    ],
  },
  {
    ...UMBRELLA,
    label: 'Large Telescopic Umbrellas',
    items: [
      umbrella('mega-telescopic', 'MEGA Telescopic, Crank System', 'Large centre-pole umbrella opened with a crank. Square 300, 400 and 500 cm, rectangle 300 x 400 cm.'),
      umbrella('mega-manual-telescopic', 'MEGA Manual Telescopic', 'Large centre-pole umbrella opened by hand. Square 300, 400 and 500 cm.'),
      umbrella('lux-telescopic', 'LUX Telescopic', 'Telescopic centre-pole umbrella. Circular 300 and 400 cm, square 300 and 350 cm.'),
      umbrella('manual-lux-telescopic', 'MANUAL LUX Telescopic', 'Telescopic centre-pole umbrella opened by hand. Circular 300, 400 and 500 cm, square 300, 350 and 400 cm.'),
    ],
  },
  {
    ...UMBRELLA,
    label: 'Centre-Pole Umbrellas',
    items: [
      umbrella('avocado-circular', 'AVOCADO, Circular', 'Centre-pole umbrella with a round canopy: 250, 300, 400 and 500 cm.'),
      umbrella('avocado-square', 'AVOCADO, Square', 'Centre-pole umbrella with a square canopy: 200, 250, 300, 350 and 400 cm.'),
      umbrella('avocado-lux-clips', 'AVOCADO Lux Clips', 'Round centre-pole umbrella: 250 and 300 cm.'),
      umbrella('avocado-butterfly', 'AVOCADO Butterfly', 'Square centre-pole umbrella: 200 and 300 cm.'),
      umbrella('kiwi-clips', 'KIWI Clips', 'Compact centre-pole umbrella. Circular 200 and 250 cm, square 200 cm.'),
      umbrella('kiwi-classic', 'KIWI Classic', 'Compact round centre-pole umbrella: 200 and 250 cm.'),
    ],
  },
  {
    ...UMBRELLA,
    label: 'Gazebos',
    items: [
      umbrella('butterfly-gazebo', 'Butterfly Gazebo', 'Four-post shade for a whole seating area: 300 x 300, 400 x 400 and 500 x 500 cm.'),
    ],
  },
];

const leadcom = (code, description, image = `bleacher-${code.toLowerCase()}`, photo = false) => ({
  id: code.toLowerCase(),
  name: code,
  description,
  image: `/images/brand-product-images/leadcom/${image}.webp`,
  photo,
  caption: `Leadcom ${code} stand seating`,
});
const HDPE = 'Blow-moulded HDPE seat, UV-resistant and fire-resistant. Lies flat, or fixes to the floor or the step.';

export const LEADCOM_STADIUM = {
  slug: 'leadcom',
  label: 'Stadium Seats',
  icon: 'audience',
  items: [
    leadcom('LS-XT-P', HDPE),
    leadcom('LS-KB-P', HDPE),
    leadcom('LS-MT-P', HDPE),
    leadcom('LS-FKS-P', 'HDPE stadium seat that fixes to the floor or the step.'),
  ],
};

export const LEADCOM_TELESCOPIC = {
  slug: 'leadcom',
  label: 'Telescopic Seating',
  icon: 'chair',
  items: [
    leadcom('Molio LS-12601', 'Fully upholstered tip-up seat for retractable stands: slim 20-inch centres, moulded foam and PU or hardwood armrests.', 'bleacher-molio-ls-12601'),
    leadcom('LS-FT-P', 'Folding HDPE seat for retractable stands, UV-resistant and fire-resistant. Foam padding is optional.'),
    leadcom('LS-LN-P', 'HDPE bench-style seat for retractable stands, UV-resistant and fire-resistant.'),
    leadcom('LS-ZT-P', 'Folding PP seat for retractable stands, 480 to 520 mm wide, with optional armrests. UV-resistant and fire-resistant.', 'telescopic-ls-zt-p', true),
    leadcom('LS-MS-P', HDPE),
  ],
};

const jwesys = (id, name, description) => ({
  id: `telescopic-${id}`, name, description, image: `/images/brand-product-images/jwesys/telescopic-${id}.webp`, photo: true, caption: `Jwesys ${name}`,
});

/** Benches first: the stadium page leads with them. */
export const JWESYS_BENCHES = {
  slug: 'jwesys',
  label: 'Benches & Retractable Stands',
  icon: 'chair',
  items: [
    jwesys('ib-bench', 'IB Injected Bench', 'Retractable stand with moulded PP bench seats. It is fixed to the wall and opens automatically.'),
    jwesys('wb-bench', 'WB Wood Bench', 'Retractable stand with wooden benches. It is fixed to the wall and opens automatically.'),
  ],
};

export const JWESYS_TELESCOPIC = {
  slug: 'jwesys',
  label: 'Telescopic Seating',
  icon: 'chair',
  items: [
    jwesys('bf-1', 'BF-1 Foldable Seats', 'Telescopic seating with folding upholstered seats. It opens automatically and closes into a recess in the wall.'),
    jwesys('bf-2a', 'BF-2A Foldable Seats', 'Fully automatic telescopic seating with two rows on each deck. The closed unit can be moved to another place.'),
  ],
};
