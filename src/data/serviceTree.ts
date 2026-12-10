/**
 * Services menu restructure (Plan B, Dec 2026): 4 parent services get child pages,
 * plus 2 location pages. One label set feeds the desktop menu, mobile menu, footer and breadcrumbs.
 */
import { PROJECTS_LIST, SERVICES_LIST, ServiceItem } from './grihoData';

/** Pexels stock photos (free licence), polished with Codex — Dec 2026 */
const STOCK = (name: string) => `/assets/stock/${name}.jpg`;

export interface SubService {
  id: string;
  parentId: string;
  /** Short label used in menu, footer, breadcrumbs and cards */
  label: string;
  /** Full page title (H1 adds "in Dubai") */
  title: string;
  image: string;
  summary: string;
  body: string[];
  deliverables: string[];
}

export const SUB_SERVICES: SubService[] = [
  /* Residential Fit-Out */
  {
    id: 'villa-renovation',
    parentId: 'residential-fit-out',
    label: 'Villa Renovation',
    title: 'Villa Renovation',
    image: STOCK('villa-renovation'),
    summary:
      'Full and partial villa renovations: re-planned layouts, new kitchens and bathrooms, ceilings, flooring, joinery and MEP upgrades, delivered by one Faguans team.',
    body: [
      'A villa renovation usually touches every trade at once: walls move, kitchens and bathrooms are rebuilt, ceilings and lighting are redone, and AC and electrical work has to follow the new layout. We plan the design and the site work together, so each trade arrives in the right order.',
      'We renovate villas across Dubai, Sharjah and Ajman, whether the family is living in the house or the work is done before moving in. You get one point of contact from the first site survey to handover.',
    ],
    deliverables: [
      'Layout re-planning, 3D concepts and authority drawings where needed',
      'Kitchen, bathroom, majlis and bedroom renovation',
      'Gypsum ceilings, lighting, flooring and painting',
      'Custom wardrobes, wall panelling and joinery',
      'AC ducting, electrical and plumbing upgrades',
    ],
  },
  {
    id: 'apartment-renovation',
    parentId: 'residential-fit-out',
    label: 'Apartment Renovation',
    title: 'Apartment Renovation',
    image: STOCK('apartment-renovation'),
    summary:
      'Apartment renovations planned around building rules and tight spaces: kitchens, bathrooms, flooring, ceilings, built-in storage and lighting.',
    body: [
      'Apartment work comes with building management rules, limited working hours and shared lifts. We plan the job around them and keep the site clean each day, so neighbours and the building team are not disturbed.',
      'Most apartment projects focus on the kitchen, bathrooms, flooring and storage. We design built-in joinery to make small rooms work harder and coordinate any AC, electrical or plumbing changes with the building.',
    ],
    deliverables: [
      'Kitchen and bathroom renovation',
      'Flooring replacement and gypsum ceilings with lighting',
      'Built-in wardrobes, storage walls and TV units',
      'Painting, wall finishes and feature walls',
      'Coordination with building management for works and access',
    ],
  },

  /* Commercial Fit-Out */
  {
    id: 'office-fit-out',
    parentId: 'commercial-fit-out',
    label: 'Office Fit-Out',
    title: 'Office Fit-Out',
    image: STOCK('office-fit-out'),
    summary:
      'Office fit-outs from bare shell or existing space: workstations, private cabins, meeting rooms, reception, partitions, ceilings, flooring and MEP.',
    body: [
      'An office has to work for the people in it every day. We plan workstations, cabins, meeting rooms and reception around how your team works, then build the partitions, ceilings, lighting, flooring and joinery to match.',
      'We handle the MEP side too, including AC ducting, power and data points, so the space is ready to move into at handover.',
    ],
    deliverables: [
      'Space planning for workstations, cabins and meeting rooms',
      'Glass and gypsum partitions with acoustic treatment',
      'Reception desks and custom office joinery',
      'Gypsum ceilings, lighting, flooring and painting',
      'AC ducting, electrical, power and data points',
    ],
  },
  {
    id: 'restaurant-cafe-fit-out',
    parentId: 'commercial-fit-out',
    label: 'Restaurant & Café Fit-Out',
    title: 'Restaurant & Café Fit-Out',
    image: STOCK('restaurant-cafe-fit-out'),
    summary:
      'Restaurant, café and cafeteria fit-outs: dining areas, service counters, booths, kitchen MEP coordination, ceilings, lighting and signage.',
    body: [
      'Food and beverage spaces have to look good to guests and work hard for staff. We design the dining area, counters and seating around the service flow, and build durable finishes that stand up to daily use.',
      'Our team coordinates the kitchen MEP, ventilation and AC ducting with the interior work, and builds the signage, counters and booths in-house.',
    ],
    deliverables: [
      'Dining layout, seating and booth design',
      'Service counters, display units and bar joinery',
      'Kitchen MEP, ventilation and AC ducting coordination',
      'Ceilings, feature lighting, flooring and wall finishes',
      'Interior and exterior signage boards',
    ],
  },
  {
    id: 'salon-fit-out',
    parentId: 'commercial-fit-out',
    label: 'Salon Fit-Out',
    title: 'Salon Fit-Out',
    image: STOCK('salon-fit-out'),
    summary:
      'Beauty salon and spa fit-outs: styling stations, wash areas, treatment rooms, reception, lighting, plumbing and finishes that are easy to clean.',
    body: [
      'A salon needs good light at every station, water and drainage in the right places, and finishes that stay clean. We design stations, wash areas and treatment rooms around how your team moves between clients.',
      'Plumbing, electrical points and lighting are planned with the layout, and we build the reception, mirrors and storage joinery to suit your brand.',
    ],
    deliverables: [
      'Styling stations, mirrors and storage joinery',
      'Wash areas and treatment rooms with plumbing and drainage',
      'Reception and waiting area design',
      'Task and feature lighting, ceilings and flooring',
      'Signage and brand finishes',
    ],
  },
  {
    id: 'retail-shop-fit-out',
    parentId: 'commercial-fit-out',
    label: 'Retail & Shop Fit-Out',
    title: 'Retail & Shop Fit-Out',
    image: STOCK('retail-shop-fit-out'),
    summary:
      'Retail and shop fit-outs, including mobile and jewellery stores: display shelving, counters, lighting, ceilings, flooring and signage.',
    body: [
      'In a shop the fit-out has to sell. We plan the layout so customers see your products, and build display shelving, counters and lighting that show them well.',
      'We have fitted out mobile stores, medical stores and retail interiors, building the joinery and signage in-house and handling the ceilings, flooring and MEP on site.',
    ],
    deliverables: [
      'Store layout and customer flow planning',
      'Display shelving, cash counters and showcase joinery',
      'Display lighting, gypsum ceilings and flooring',
      'Interior and exterior signage boards',
      'Electrical, AC and MEP works',
    ],
  },

  /* Joinery & Partitions */
  {
    id: 'joinery',
    parentId: 'joinery-partitions',
    label: 'Joinery',
    title: 'Joinery Works',
    image: STOCK('joinery'),
    summary:
      'Custom joinery for homes and businesses: kitchens, wardrobes, wall panelling, doors, reception desks, counters, booths and display units.',
    body: [
      'Good joinery is measured on site and made to fit. We design, make and install kitchens, wardrobes, wall panelling, doors and storage for homes, and counters, reception desks, booths and display units for businesses.',
      'Because we also handle the fit-out around it, the joinery lines up with the ceilings, lighting and electrical points it has to meet.',
    ],
    deliverables: [
      'Kitchen cabinets and wardrobes',
      'Wall panelling, fluted cladding and feature walls',
      'Doors, storage walls and TV units',
      'Reception desks, counters, booths and display units',
      'Site measurement, installation and finishing',
    ],
  },
  {
    id: 'partitions',
    parentId: 'joinery-partitions',
    label: 'Partitions',
    title: 'Partition Works',
    image: STOCK('partitions'),
    summary:
      'Glass and gypsum partitions for offices, shops and homes: cabins, meeting rooms, room dividers and acoustic walls.',
    body: [
      'Partitions let you split a space without major construction. We install glass partitions for open, bright offices and gypsum partitions where you need privacy, storage or sound control.',
      'We plan door positions, power points and ceiling junctions with the partition layout, so the finished walls look built-in.',
    ],
    deliverables: [
      'Glass partitions for cabins and meeting rooms',
      'Gypsum board partitions and drywall framing',
      'Acoustic insulation for privacy',
      'Doors, frosting and branding on glass',
      'Electrical points and ceiling junctions',
    ],
  },

  /* Flooring, Ceiling & MEP */
  {
    id: 'false-ceilings',
    parentId: 'flooring-ceiling-mep',
    label: 'False Ceilings',
    title: 'False Ceiling Works',
    image: STOCK('false-ceilings'),
    summary:
      'Gypsum false ceilings for homes and commercial spaces: cove lighting, recessed lights, bulkheads and AC access, finished and painted.',
    body: [
      'A false ceiling hides ducts and wiring and sets the lighting for the whole room. We design and install gypsum ceilings with cove lighting, recessed lights and bulkheads, and leave access panels where the AC needs servicing.',
      'Ceilings are coordinated with the AC and electrical works so grilles and lights land where the design shows them.',
    ],
    deliverables: [
      'Gypsum and cove-lit ceiling design and installation',
      'Recessed lighting and bulkhead details',
      'AC grille and access panel coordination',
      'Ceiling repairs and replacement',
      'Finishing and painting',
    ],
  },
  {
    id: 'flooring',
    parentId: 'flooring-ceiling-mep',
    label: 'Flooring',
    title: 'Flooring Works',
    image: STOCK('flooring'),
    summary:
      'Flooring supply and installation: marble, porcelain tile, wood and vinyl for villas, apartments, offices and shops.',
    body: [
      'The right floor depends on how the space is used. We help you choose between marble, porcelain tile, wood and vinyl, then prepare the base and install it with clean lines and joints.',
      'For renovations we can remove the old floor first and plan the work around the rest of the fit-out.',
    ],
    deliverables: [
      'Marble and porcelain tile flooring',
      'Wood and vinyl flooring',
      'Removal of existing flooring and base preparation',
      'Skirting and threshold details',
      'Residential and commercial projects',
    ],
  },
  {
    id: 'mep-works',
    parentId: 'flooring-ceiling-mep',
    label: 'MEP Works',
    title: 'MEP Works',
    image: STOCK('mep-works'),
    summary:
      'Mechanical, electrical and plumbing works for fit-outs and renovations: AC ducting, power and lighting, plumbing and drainage.',
    body: [
      'MEP work is what makes a fit-out run. We handle AC ducting changes, electrical power and lighting, plumbing and drainage, and plan them with the interior design so nothing has to be broken open later.',
      'Our MEP team works alongside our ceiling, partition and joinery crews, which keeps the programme tight on renovations and new fit-outs.',
    ],
    deliverables: [
      'AC ducting changes and ventilation',
      'Electrical power, lighting and distribution',
      'Plumbing, drainage and water supply',
      'Coordination with ceilings, partitions and joinery',
      'Testing before handover',
    ],
  },
];

/** Parent services that have child pages, in menu order (Plan B columns) */
export const MENU_GROUPS = ['residential-fit-out', 'commercial-fit-out', 'joinery-partitions', 'flooring-ceiling-mep'];

/** Short menu labels for the parent services ("& Renovation" / "Works" dropped; page H1s keep full wording) */
export const SERVICE_LABELS: Record<string, string> = {
  'interior-design-contracting': 'Interior Design & Contracting',
  'residential-fit-out': 'Residential Fit-Out',
  'commercial-fit-out': 'Commercial Fit-Out',
  'joinery-partitions': 'Joinery & Partitions',
  'flooring-ceiling-mep': 'Flooring, Ceiling & MEP',
};

export const childrenOf = (parentId: string) => SUB_SERVICES.filter((s) => s.parentId === parentId);
export const findSub = (id: string) => SUB_SERVICES.find((s) => s.id === id);
export const subPath = (s: SubService) => `/services/${s.parentId}/${s.id}`;
const bySubId = (ids: string[]) => ids.map((id) => findSub(id)!);

/** Footer groups (plan: Homes / Businesses / Trades / Areas We Serve) */
export const FOOTER_GROUPS: { title: string; links: { label: string; href: string }[] }[] = [
  { title: 'Homes', links: bySubId(['villa-renovation', 'apartment-renovation']).map((s) => ({ label: s.label, href: subPath(s) })) },
  {
    title: 'Businesses',
    links: bySubId(['office-fit-out', 'restaurant-cafe-fit-out', 'salon-fit-out', 'retail-shop-fit-out']).map((s) => ({ label: s.label, href: subPath(s) })),
  },
  {
    title: 'Trades',
    links: bySubId(['joinery', 'partitions', 'false-ceilings', 'flooring', 'mep-works']).map((s) => ({ label: s.label, href: subPath(s) })),
  },
  { title: 'Areas We Serve', links: [{ label: 'Sharjah', href: '/locations/sharjah' }, { label: 'Ajman', href: '/locations/ajman' }] },
];

/** Homepage block: the six property-type pages */
export const PROPERTY_TYPES = bySubId([
  'villa-renovation',
  'apartment-renovation',
  'office-fit-out',
  'restaurant-cafe-fit-out',
  'salon-fit-out',
  'retail-shop-fit-out',
]);

export interface LocationItem {
  id: string;
  name: string;
  image: string;
  summary: string;
  body: string[];
  projectIds: string[];
}

export const LOCATIONS: LocationItem[] = [
  {
    id: 'sharjah',
    name: 'Sharjah',
    image: STOCK('sharjah'),
    summary:
      'Interior design, fit-out and renovation for homes and businesses in Sharjah: villas, apartments, offices, shops, restaurants and salons.',
    body: [
      'Our Dubai office in Al Qusais, near Al Twar, is close to the Sharjah border, so Sharjah projects get the same team and site supervision as our Dubai work.',
      'We take on complete fit-outs and single trades: joinery, partitions, false ceilings, flooring and MEP works for villas, apartments and commercial spaces across Sharjah.',
    ],
    projectIds: ['monolithic-spa-bath-sharjah'],
  },
  {
    id: 'ajman',
    name: 'Ajman',
    image: STOCK('ajman'),
    summary:
      'Interior design, fit-out and renovation for homes and businesses in Ajman: shops, restaurants, offices, salons, villas and apartments.',
    body: [
      'Faguans works in Ajman from our Dubai office in Al Qusais, with the same design team, joinery and site crews we use on every project.',
      'From shop and hospitality fit-outs to villa and apartment renovations, we handle design, joinery, partitions, ceilings, flooring and MEP works for clients across Ajman.',
    ],
    projectIds: ['artisan-hospitality-counter'],
  },
];

export const findLocation = (id: string) => LOCATIONS.find((l) => l.id === id);
export const locationProjects = (l: LocationItem) => PROJECTS_LIST.filter((p) => l.projectIds.includes(p.id));
export const parentService = (s: SubService): ServiceItem => SERVICES_LIST.find((p) => p.id === s.parentId)!;
