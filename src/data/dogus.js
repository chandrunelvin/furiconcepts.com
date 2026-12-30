// Products and photographs are from the Doğuş school, kindergarten and
// laboratory catalogues in public/pdfs/dogus/.
const product = (id, name, type, category, caption, description) => ({
  id, name, type, category, caption, description,
  image: `/images/brand-product-images/dogus/${id}.webp`,
});

const consultation = { label: 'Request a Doğuş Quote', href: '/contact' };

export const DOGUS = {
  slug: 'dogus',
  name: 'Doğuş',
  tagline: 'School, kindergarten and laboratory furniture',
  heading: 'Doğuş School and Laboratory Furniture in Dubai & the UAE',
  breadcrumb: [{ label: 'Home', href: '/' }, { label: 'Brands', href: '/#collections' }, { label: 'Doğuş' }],
  heroImage: '/images/brands/dogus.webp',
  heroCta: { label: 'Explore Doğuş Products', href: '#products' },
  heroText: 'Doğuş makes furniture for classrooms, kindergartens and laboratories. Furniconcepts supplies the range to schools, nurseries and universities in Dubai and across the UAE.',
  features: [
    { icon: 'chair', label: 'School furniture' },
    { icon: 'people', label: 'Kindergarten furniture' },
    { icon: 'gear', label: 'Laboratory furniture' },
  ],
  products: {
    eyebrow: 'Doğuş products',
    title: 'The Doğuş range',
    intro: 'School furniture, kindergarten furniture and laboratory furniture.',
    whatsapp: '971503782215',
    enquiryNote: 'Send us your room list and student numbers.',
    download: { label: 'Download Doğuş Catalogues', href: '/download-profiles/dogus' },
    viewAll: { label: 'View All Doğuş Products' },
    categories: [
      { key: 'all', label: 'All products', icon: 'grid' },
      { key: 'school', label: 'School furniture', icon: 'chair' },
      { key: 'kindergarten', label: 'Kindergarten furniture', icon: 'people' },
      { key: 'laboratory', label: 'Laboratory furniture', icon: 'gear' },
    ],
    items: [
      product('minka-double-desk', 'Minka Double Student Desk', 'Desk and chairs', 'school', 'Minka', 'A two-place desk with a perforated front panel.'),
      product('galaxy-double-desk', 'Galaxy Double Student Desk', 'Desk and chairs', 'school', 'Galaxy', 'A two-place desk on a white steel frame.'),
      product('koza-desk-bench', 'Koza Desk and Bench Set', 'Desk and bench', 'school', 'Koza', 'Desk and bench joined in one unit, with or without a front panel.'),
      product('group-tables', 'Modular Group Tables', 'Classroom tables', 'school', 'Group work', 'Tables that fit together for group work or stand alone for exams.'),
      product('tablet-chair', 'Mobile Tablet Chair', 'Chair', 'school', 'Writing tablet', 'A chair on castors with a writing tablet and a tray for bags.'),
      product('lecture-seating', 'Lecture Hall Seating', 'Tiered seating', 'school', 'Lecture halls', 'Rows of tip-up seats with writing desks for lecture halls.'),
      product('library-shelving', 'Double-sided Library Shelving', 'Bookshelf', 'school', 'Library', 'Shelving that holds books on both sides.'),
      product('toy-drawer-cabinet', 'Toy Drawer Cabinet', 'Storage', 'kindergarten', 'Colour trays', 'Colour trays on a cabinet with castors, in plywood or melamine board.'),
      product('corner-cabinet', 'Curved Corner Cabinet', 'Storage and seating', 'kindergarten', 'Reading corner', 'Shelving inside and a low seat around the outside.'),
      product('square-table', 'Square Activity Table', 'Table', 'kindergarten', 'Fixed or adjustable legs', 'A square table with fixed or telescopic legs.'),
      product('trapeze-table', 'Trapeze Activity Table', 'Table', 'kindergarten', 'Fixed or adjustable legs', 'Trapeze tops that join into larger group tables.'),
      product('soft-seating', 'Soft Play Sofa Set', 'Soft seating', 'kindergarten', 'Play area', 'A small sofa, two seats and a round pouf for play areas.'),
      product('neon-science-lab', 'Neon Laboratory Benches', 'Chemistry and biology', 'laboratory', 'Neon', 'Benches with sinks and taps for chemistry and biology rooms.'),
      product('argon-science-lab', 'Argon Laboratory Tables', 'Chemistry and biology', 'laboratory', 'Argon', 'Eight-sided tables with services at the centre for group experiments.'),
      product('lantan-lab-bench', 'Lantan Island Bench', 'Chemistry and biology', 'laboratory', 'Lantan', 'An island bench with sinks and reagent shelves.'),
      product('lantan-wall-bench', 'Lantan Wall Bench', 'Wall bench', 'laboratory', 'Lantan', 'A wall bench with drawers, cupboards and glazed wall units.'),
      product('fume-cupboard', 'Fume Cupboard', 'Safety equipment', 'laboratory', 'Ventilated', 'An enclosed, ventilated work area for chemistry.'),
      product('lab-cabinets', 'Laboratory Cabinets', 'Storage', 'laboratory', 'Solid or glazed doors', 'Tall cabinets with solid or glazed doors.'),
    ],
  },
  planningHead: { eyebrow: 'Planning with Doğuş', title: 'Plan your project in the UAE' },
  planning: [
    { title: 'About Doğuş', icon: 'globe', text: 'Doğuş makes furniture for schools, kindergartens and laboratories.' },
    { title: 'Planning for the new school year?', icon: 'box', text: 'Send us your room list and student numbers. Our Dubai team will plan the rooms and quote for the full order.', link: { label: 'Explore School Furniture', href: '/school-furniture.php' } },
    { title: 'Why plan with Furniconcepts?', icon: 'people', text: 'Call our Dubai office: +971 4 257 9447.' },
  ],
  faq: {
    eyebrow: 'FAQ', title: 'Questions',
    items: [{ q: 'What does the Doğuş range include?', a: 'Classroom furniture, kindergarten furniture and laboratory furniture.' }],
  },
  quoteCta: {
    eyebrow: 'Project enquiries', title: 'Plan your classrooms',
    text: 'Send us your room list and student numbers. Our Dubai team will plan the rooms and quote for the full order.',
    cta: consultation, image: '/images/contact-us/reaquest-qoute-image.webp',
  },
  contacts: [
    { label: 'Dubai office +971 4 257 9447', href: 'tel:+97142579447' },
    { label: 'letstalk@furniconcepts.com', href: 'mailto:letstalk@furniconcepts.com' },
  ],
};
