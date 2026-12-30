// Products and photographs are from the OMT-Veyhl height adjustable desk
// catalogue (public/pdfs/furniconcepts/height-adjustable-desk.pdf).
const product = (id, name, type, category, caption, description) => ({
  id, name, type, category, caption, description,
  image: `/images/brand-product-images/omt/${id}.webp`,
});

const consultation = { label: 'Request an OMT Quote', href: '/contact' };

export const OMT = {
  slug: 'omt',
  name: 'OMT',
  origin: 'Germany',
  tagline: 'Electric lifting columns, sit-stand desk frames and controllers',
  heading: 'OMT Sit-Stand Desk Frames in Dubai & the UAE',
  breadcrumb: [{ label: 'Home', href: '/' }, { label: 'Brands', href: '/#collections' }, { label: 'OMT' }],
  heroImage: '/images/brands/omt.webp',
  heroCta: { label: 'Explore OMT Products', href: '#products' },
  heroText: 'OMT makes electric lifting columns, frames and controllers for sit-stand desks. Furniconcepts supplies OMT systems in Dubai, Abu Dhabi, Sharjah and across the UAE, for new desks and large office projects.',
  features: [
    { icon: 'gear', label: 'Electric lifting columns' },
    { icon: 'grid', label: 'Sit-stand desk frames' },
    { icon: 'posture', label: 'Controllers' },
    { icon: 'box', label: 'Accessories' },
  ],
  products: {
    eyebrow: 'OMT products',
    title: 'The OMT range',
    intro: 'Sit-stand desks, bench platforms, frames, controllers and accessories.',
    whatsapp: '971503782215',
    enquiryNote: 'Send us your desk sizes and quantities.',
    download: { label: 'Download Desk Catalogue', href: '/download-profiles/furniconcepts/height-adjustable-desk' },
    viewAll: { label: 'View All OMT Products' },
    categories: [
      { key: 'all', label: 'All products', icon: 'grid' },
      { key: 'desks', label: 'Sit-stand desks', icon: 'posture' },
      { key: 'benches', label: 'Bench platforms', icon: 'people' },
      { key: 'parts', label: 'Frames, controllers & accessories', icon: 'gear' },
    ],
    items: [
      product('infinity-electric-desk', 'infinitY Sit-Stand Desk', 'Rectangular desk', 'desks', 'infinitY', 'Electric height adjustment on angled lifting columns, with a display control.'),
      product('elevo-electric-desk', 'ELEVO Electric Desk', 'Rectangular desk', 'desks', 'ELEVO', 'A carbon steel sit-stand frame with levelling feet.'),
      product('elevo-corner-desk', 'ELEVO Corner Desk', 'Corner desk', 'desks', 'ELEVO', 'An L-shaped sit-stand desk on three lifting columns.'),
      product('etec-electric-desk', 'ETEC Electric Desk', 'Rectangular desk', 'desks', 'ETEC', 'A slim sit-stand frame for rectangular tops.'),
      product('etec-corner-desk', 'ETEC Corner Desk', 'Corner desk', 'desks', 'ETEC', 'The slim ETEC frame for an L-shaped top.'),
      product('lift-table', 'LIFT Mobile Table', 'Meeting table', 'desks', 'LIFT', 'A height adjustable frame on lockable castors, for round or square tops.'),
      product('infinity-bench', 'infinitY Bench Platform', 'Bench for two', 'benches', 'infinitY', 'Two facing sit-stand places with a shared screen panel.'),
      product('elevo-bench', 'ELEVO Bench Platform', 'Bench for two', 'benches', 'ELEVO', 'Two facing sit-stand places on a shared base.'),
      product('etec-bench', 'ETEC Bench Platform', 'Bench for two', 'benches', 'ETEC', 'Two facing places on a slim shared frame.'),
      product('elevo-frame', 'ELEVO Desk Frame', 'Frame and columns', 'parts', 'ELEVO', 'Lifting columns and frame, ready to take a desktop.'),
      product('display-controller', 'Display Controller', 'Controller', 'parts', 'Display control', 'Raises and lowers the desk from the front edge of the top.'),
      product('cable-chain', 'Vertical Cable Chain', 'Accessory', 'parts', 'Cable management', 'Carries cables from the floor to the desktop as it moves.'),
    ],
  },
  planningHead: { eyebrow: 'Planning with OMT', title: 'Plan your project in the UAE' },
  planning: [
    { title: 'About OMT', icon: 'globe', text: 'OMT makes the lifting columns, frames and controllers behind sit-stand desks. Its products are made in Germany.' },
    { title: 'What to send us', icon: 'box', text: 'Send us your desk sizes and quantities. Our Dubai team will confirm the right frames and send a quote.', link: { label: 'Explore Office Furniture', href: '/office-furniture.php' } },
    { title: 'Why plan with Furniconcepts?', icon: 'people', text: 'Call our Dubai office: +971 4 257 9447.' },
  ],
  faq: {
    eyebrow: 'FAQ', title: 'Questions',
    items: [{ q: 'What does OMT supply?', a: 'Electric lifting columns, sit-stand frames, controllers and accessories.' }],
  },
  quoteCta: {
    eyebrow: 'Project enquiries', title: 'Plan your sit-stand desks',
    text: 'Send us your desk sizes and quantities. Our Dubai team will confirm the right frames and send a quote.',
    cta: consultation, image: '/images/contact-us/reaquest-qoute-image.webp',
  },
  contacts: [
    { label: 'Dubai office +971 4 257 9447', href: 'tel:+97142579447' },
    { label: 'letstalk@furniconcepts.com', href: 'mailto:letstalk@furniconcepts.com' },
  ],
};
