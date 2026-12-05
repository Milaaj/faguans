export const IMAGES = {
  heroLiving: '/src/assets/images/hero_living_dining_1796382159290.jpg',
  aboutChair: '/src/assets/images/about_lounge_chair_1796382158461.jpg',
  kitchenTravertine: '/src/assets/images/kitchen_travertine_1796382159432.jpg',
  bathroomMonolith: '/src/assets/images/bathroom_monolith_1796382159991.jpg',
  beforeSite: '/src/assets/images/renovation_before_1796382162482.jpg',
  afterLiving: '/src/assets/images/renovation_after_1796382160830.jpg',
} as const;

export const COMPANY_INFO = {
  brandName: 'FAGUANS',
  legalName: 'Faguans Interior Designing & Contracting L.L.C',
  tradingName: 'Faguans Furnishing & Decor',
  establishedYear: '2017',
  founderName: 'Shamnaz',
  founderTitle: 'Founder & CEO',
  founderBio:
    'A visionary architectural designer and entrepreneur recognized across the UAE for keen attention to detail and deep understanding of client needs.',
  vision:
    'To be the leading provider of bespoke interior design and furnishing solutions in the UAE, known for our creativity, quality craftsmanship, and customer satisfaction.',
  mission:
    "To bring our clients' dream spaces to life through innovative designs, meticulous attention to detail, and personalized service.",
  credo: 'We believe in good values',
  addressLine1: 'Al Qusais, Near Al Twar',
  addressLine2: 'Dubai, United Arab Emirates',
  serviceAreas: 'Dubai, Sharjah & Ajman, UAE',
  phoneDisplay: '+971 58 663 2244',
  phoneHref: 'tel:+971586632244',
  email: 'info@faguans.com',
  website: 'www.faguans.ae',
  whatsappNumber: '971586632244',
  whatsappHref: 'https://wa.me/971586632244?text=' + encodeURIComponent('Hi Faguans, I would like to discuss an interior / fit-out project.'),
  instagramHandle: '@faguanss',
  instagramUrl: 'https://www.instagram.com/faguanss/',
} as const;

// Real project photography + client logos extracted from FAGUANS-COMPANY-PROFILE.pdf
const W = (name: string) => `/assets/profile/work/${name}.jpg`;
export const WORK = {
  office: W('office'),
  officeWorkstations: W('office-workstations'),
  restaurant: W('restaurant'),
  cafeteria: W('cafeteria'),
  mobileStore: W('mobile-store'),
  salon: W('salon'),
  gym: W('gym'),
  podcastRoom: W('podcast-room'),
  medicalStore: W('medical-store'),
  diningBooth: W('dining-booth'),
  retailGlass: W('retail-glass'),
  kitchenMarble: W('kitchen-marble'),
  villaLiving: W('villa-living'),
  livingPanorama: W('hero-living'),
  resBedroomSage: W('res-bedroom-sage'),
  resLivingTeal: W('res-living-teal'),
  resDiningMarble: W('res-dining-marble'),
  resDiningFeature: W('res-dining-feature'),
  resVanity: W('res-vanity'),
  resMasterSuite: W('res-master-suite'),
  resLounge: W('res-lounge'),
  resBedroomPanel: W('res-bedroom-panel'),
  resBath: W('res-bath'),
} as const;

export const PORTFOLIO_GALLERY: { src: string; label: string; group: 'Commercial' | 'Residential' }[] = [
  { src: WORK.office, label: 'Office', group: 'Commercial' },
  { src: WORK.restaurant, label: 'Restaurant', group: 'Commercial' },
  { src: WORK.cafeteria, label: 'Cafeteria', group: 'Commercial' },
  { src: WORK.mobileStore, label: 'Mobile Store', group: 'Commercial' },
  { src: WORK.salon, label: 'Salon', group: 'Commercial' },
  { src: WORK.gym, label: 'Gym', group: 'Commercial' },
  { src: WORK.podcastRoom, label: 'Podcast Room', group: 'Commercial' },
  { src: WORK.medicalStore, label: 'Medical Store', group: 'Commercial' },
  { src: WORK.officeWorkstations, label: 'Open-Plan Office', group: 'Commercial' },
  { src: WORK.diningBooth, label: 'Dining Booths', group: 'Commercial' },
  { src: WORK.retailGlass, label: 'Retail Interior', group: 'Commercial' },
  { src: WORK.resBedroomSage, label: 'Bedroom', group: 'Residential' },
  { src: WORK.resLivingTeal, label: 'Living Room', group: 'Residential' },
  { src: WORK.resDiningMarble, label: 'Dining Area', group: 'Residential' },
  { src: WORK.resVanity, label: 'Vanity', group: 'Residential' },
  { src: WORK.resMasterSuite, label: 'Master Suite', group: 'Residential' },
  { src: WORK.resLounge, label: 'Lounge', group: 'Residential' },
  { src: WORK.resBedroomPanel, label: 'Panelled Bedroom', group: 'Residential' },
  { src: WORK.resBath, label: 'Bathroom', group: 'Residential' },
  { src: WORK.resDiningFeature, label: 'Feature Dining Wall', group: 'Residential' },
  { src: WORK.villaLiving, label: 'Villa Living', group: 'Residential' },
];

const L = (name: string) => `/assets/profile/clients/${name}.png`;
export const ESTEEMED_CLIENTS = [
  { name: 'Arab Sweets', logo: L('arab-sweets') },
  { name: 'Truslink Trading LLC', logo: L('truslink') },
  { name: 'HMF Real Estate', logo: L('hmf-real-estate') },
  { name: 'Nawaf Gourmet', logo: L('nawaf') },
  { name: 'Al Waha Group', logo: L('al-waha-group') },
  { name: 'Top One Businessmen Services', logo: L('top-one') },
  { name: 'Milaaj', logo: L('milaaj') },
  { name: 'Cook Factor', logo: L('cook-factor') },
] as const;

export interface ServiceItem {
  id: string;
  title: string;
  shortLabel: string;
  image: string;
  imagePosition?: string;
  summary: string;
  timeline: string;
  startingBudget: string;
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  iconName: 'calendar' | 'brain' | 'plan' | 'handshake';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  category: string;
  image: string;
  imagePosition?: string;
  duration: string;
  areaSqFt: string;
  overview: string;
  highlights: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  initials: string;
  quote: string;
  rating: number;
  projectType: string;
}

export interface WhyUsPillar {
  id: string;
  title: string;
  description: string;
  iconName: 'chat' | 'shield' | 'speed' | 'team' | 'budget';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BlogArticle {
  id: string;
  date: string;
  readTime: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  imagePosition?: string;
  paragraphs: string[];
  /** Lexical rich text when the post comes from the Milaaj CMS (local articles use `paragraphs`) */
  content?: import('../lib/cms').LexicalContent;
  seoTitle?: string;
}

export const HERO_SERVICE_TAGS = [
  { id: 'interior-design-contracting', label: 'Interior Design & Contracting' },
  { id: 'commercial-fit-out', label: 'Commercial Fit Out' },
  { id: 'residential-fit-out', label: 'Residential Fit Out' },
  { id: 'joinery-partitions', label: 'Joinery & Partitions' },
  { id: 'flooring-ceiling-mep', label: 'Flooring, Ceiling & MEP' },
];

export const ABOUT_STATS = [
  {
    id: 'established',
    label: 'Serving Dubai, Sharjah\n& Ajman since',
    value: '2017',
  },
  {
    id: 'transparency',
    label: 'Dedication, transparency\n& client satisfaction',
    value: '100%',
  },
  {
    id: 'turnkey',
    label: 'Design, joinery, fit-out\n& MEP integration',
    value: '360°',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'interior-design-contracting',
    title: 'Interior Design & Contracting',
    shortLabel: 'Interior Design',
    image: WORK.resDiningFeature,
    imagePosition: 'object-center',
    summary:
      'End-to-end interior and exterior design solutions combining architectural proportion, functional space planning, and meticulous turnkey contracting across the UAE.',
    timeline: '6–14 Weeks',
    startingBudget: 'Tailored Turnkey Quote',
    deliverables: [
      'Bespoke interior & exterior concept design and 3D visualization',
      'Authority drawings, municipal approvals, and fit-out coordination',
      'Custom wall paneling, limewash textures, and architectural lighting',
      'Dedicated project supervision from concept to final handover',
    ],
  },
  {
    id: 'commercial-fit-out',
    title: 'Commercial Fit Out & Renovation',
    shortLabel: 'Commercial Fit Out',
    image: WORK.salon,
    imagePosition: 'object-center',
    summary:
      'Complete turnkey fit-outs for offices, cafes, restaurants, cafeterias, salons, jewellery and mobile showrooms, gyms, spas, medical clinics, and podcast studios.',
    timeline: '4–10 Weeks',
    startingBudget: 'Custom Commercial Scope',
    deliverables: [
      'Brand-aligned hospitality, retail, and executive office fit-outs',
      'Custom interior & exterior signage boards and display counters',
      'Acoustic podcast rooms, private cabins, and reception lobbies',
      'Full Dubai, Sharjah & Ajman authority compliance and rapid mobilization',
    ],
  },
  {
    id: 'residential-fit-out',
    title: 'Residential Fit Out & Renovation',
    shortLabel: 'Residential Fit Out',
    image: WORK.resMasterSuite,
    imagePosition: 'object-center',
    summary:
      'Refined villa and apartment renovations engineered for serene everyday living—from open-plan lounges and bespoke kitchens to monolithic stone bath suites.',
    timeline: '5–12 Weeks',
    startingBudget: 'Custom Villa & Flat Scope',
    deliverables: [
      'Complete villa & apartment remodeling, re-zoning, and structural upgrades',
      'Custom kitchen cabinetry, stone islands, and wardrobe systems',
      'Spa-grade bathroom waterproofing, tiling, and concealed fixtures',
      'Clean daily site management with transparent milestone reporting',
    ],
  },
  {
    id: 'joinery-partitions',
    title: 'Joinery & Partition Works',
    shortLabel: 'Joinery & Partitions',
    image: WORK.diningBooth,
    imagePosition: 'object-center',
    summary:
      'Precision architectural carpentry, bespoke furniture fabrication, fluted timber wall cladding, and modern glass or gypsum partition installations.',
    timeline: '2–5 Weeks',
    startingBudget: 'Made-to-Measure Fabrication',
    deliverables: [
      'Custom reception desks, retail display shelving, and dining booths',
      'Acoustic double-glazed office partitions and drywall framing',
      'Concealed storage walls, veneer doors, and decorative timber screens',
      'In-house finishing, hardware calibration, and site installation',
    ],
  },
  {
    id: 'flooring-ceiling-mep',
    title: 'Flooring, Ceiling & MEP Works',
    shortLabel: 'Flooring & MEP',
    image: WORK.officeWorkstations,
    imagePosition: 'object-center',
    summary:
      'Integrated interior infrastructure spanning luxury porcelain and wood flooring, architectural gypsum ceilings, interior painting, AC ducting, and full MEP works.',
    timeline: '3–8 Weeks',
    startingBudget: 'Full Technical Execution',
    deliverables: [
      'Marble, terrazzo, hardwood, and commercial vinyl flooring installation',
      'Architectural gypsum & cove-lit ceiling works and crisp painting',
      'AC ducting modifications, chilled-water balancing, and ventilation',
      'Certified Mechanical, Electrical & Plumbing (MEP) integration',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Site Survey & Briefing',
    description: 'On-site walkthrough in Dubai, Sharjah, or Ajman to evaluate layout and requirements.',
    iconName: 'calendar',
  },
  {
    number: '02',
    title: 'Bespoke Design Concept',
    description: 'Collaborate with Shamnaz and our design team on tailored spatial concepts.',
    iconName: 'brain',
  },
  {
    number: '03',
    title: 'Turnkey Contracting & MEP',
    description: 'Precision execution across joinery, partitions, flooring, ceilings, and MEP.',
    iconName: 'plan',
  },
  {
    number: '04',
    title: 'Inspection & Handover',
    description: 'Thorough troubleshooting, quality checks, and on-time project completion.',
    iconName: 'handshake',
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'luxury-villa-interior-dubai',
    title: 'Contemporary Villa Living',
    subtitle: 'Residential Fit Out in Dubai',
    location: 'Dubai, UAE',
    category: 'Residential Fit Out & Renovation',
    image: WORK.villaLiving,
    imagePosition: 'object-center',
    duration: '12 Weeks',
    areaSqFt: '3,400 sq ft',
    overview:
      'A full-scale residential transformation in Dubai unifying living, dining, and courtyard glazing under mineral wall finishes, recessed cove ceilings, and custom architectural joinery.',
    highlights: [
      'Complete gypsum ceiling works with concealed architectural lighting',
      'Full-height acoustic steel-framed glazing and marble flooring',
      'Integrated AC ducting upgrades and smart electrical distribution',
    ],
  },
  {
    id: 'executive-workspace-remodel',
    title: 'Architectural Lounge & Millwork',
    subtitle: 'Interior Design & Joinery in Dubai',
    location: 'Dubai, UAE',
    category: 'Interior Design & Contracting',
    image: WORK.livingPanorama,
    imagePosition: 'object-center',
    duration: '8 Weeks',
    areaSqFt: '1,850 sq ft',
    overview:
      'Crafted an arched reception corridor and custom timber wall joinery around a serene monochrome palette, balancing acoustic privacy with open daylight.',
    highlights: [
      'Curved architectural archways and seamless plaster transitions',
      'Custom floor-to-ceiling walnut shelving with warm LED reveals',
      'Acoustic partition integration for private meeting lounges',
    ],
  },
  {
    id: 'monolithic-spa-bath-sharjah',
    title: 'Monolithic Spa & Bath Suite',
    subtitle: 'Residential Contracting in Sharjah',
    location: 'Sharjah, UAE',
    category: 'Residential Fit Out & Renovation',
    image: IMAGES.bathroomMonolith,
    imagePosition: 'object-center',
    duration: '5 Weeks',
    areaSqFt: '360 sq ft',
    overview:
      'Engineered a hotel-caliber wet room featuring full-slab travertine cladding, a sculpted stone bath, frameless fluted glass enclosures, and concealed MEP plumbing.',
    highlights: [
      'Large-format honed stone wall and slip-resistant floor tiling',
      'Custom waterproof joinery vanity with dual architectural basins',
      'Concealed thermostatic valves and humidity-balanced extraction',
    ],
  },
  {
    id: 'artisan-hospitality-counter',
    title: 'Boutique Hospitality Counter',
    subtitle: 'Commercial Fit Out & Joinery in Ajman',
    location: 'Ajman, UAE',
    category: 'Commercial Fit Out & Renovation',
    image: WORK.mobileStore,
    imagePosition: 'object-center',
    duration: '6 Weeks',
    areaSqFt: '1,100 sq ft',
    overview:
      'Delivered a turnkey commercial counter and preparation lounge featuring fluted travertine stonework, custom hardwood display shelving, and commercial MEP coordination.',
    highlights: [
      'Bespoke fluted stone service island with mitered waterfall edges',
      'Precision commercial joinery, backlit display racks, and signage',
      'Continuous microcement flooring and commercial HVAC ducting',
    ],
  },
];

export const TESTIMONIALS_LIST: TestimonialItem[] = [
  {
    id: 'arab-sweets',
    name: 'Arab Sweets',
    role: 'Retail & Hospitality Fit Out · UAE',
    initials: 'AS',
    quote:
      'Faguans delivered our flagship retail interior with precision joinery, custom display counters, and seamless lighting—finished right on schedule for opening day.',
    rating: 5,
    projectType: 'Commercial Fit Out & Renovation',
  },
  {
    id: 'hmf-real-estate',
    name: 'HMF Real Estate',
    role: 'Corporate Office Interior · Dubai',
    initials: 'HR',
    quote:
      'From acoustic glass partitions and gypsum ceilings to bespoke reception carpentry, Shamnaz and the Faguans team translated our brand identity effortlessly.',
    rating: 5,
    projectType: 'Commercial Fit Out & Renovation',
  },
  {
    id: 'nawaf-gourmet',
    name: 'Nawaf Gourmet',
    role: 'Restaurant & Cafe Contracting · UAE',
    initials: 'NG',
    quote:
      'Their integrated handling of MEP works, AC ducting, custom signage, and warm dining finishes saved us weeks of coordination across multiple contractors.',
    rating: 5,
    projectType: 'Interior Design & Contracting',
  },
  {
    id: 'truslink-trading',
    name: 'Truslink Trading LLC',
    role: 'Executive Workspace · Dubai',
    initials: 'TT',
    quote:
      '100% transparency from initial costing to final inspection. Every partition, flooring seam, and custom workstation was executed with remarkable attention to detail.',
    rating: 5,
    projectType: 'Joinery & Partition Works',
  },
  {
    id: 'cook-factor',
    name: 'Cook Factor',
    role: 'Culinary & Dining Space · Dubai',
    initials: 'CF',
    quote:
      'Clean daily site supervision, dependable technical expertise, and durable stonework and cabinetry engineered to withstand heavy daily commercial service.',
    rating: 5,
    projectType: 'Flooring, Ceiling & MEP Works',
  },
  {
    id: 'al-waha-group',
    name: 'Al Waha Group',
    role: 'Turnkey Interior Partner · UAE',
    initials: 'AW',
    quote:
      'What sets Faguans Furnishing & Decor apart is their integrity—every inspection item is resolved thoroughly before handover.',
    rating: 5,
    projectType: 'Interior Design & Contracting',
  },
];

export const WHY_US_PILLARS: WhyUsPillar[] = [
  {
    id: 'communication',
    title: 'Personalized Solutions',
    description: 'Close collaboration tailored to your unique lifestyle or brand identity.',
    iconName: 'chat',
  },
  {
    id: 'quality',
    title: 'Guaranteed Quality',
    description: 'Finest architectural materials, vetted suppliers, and 100% transparency.',
    iconName: 'shield',
  },
  {
    id: 'speed',
    title: 'Timely Delivery',
    description: 'Disciplined UAE site execution completing projects on time and within budget.',
    iconName: 'speed',
  },
  {
    id: 'specialists',
    title: 'Creative Expertise',
    description: 'Experienced designers, engineers, and master joinery craftspeople.',
    iconName: 'team',
  },
  {
    id: 'budget',
    title: 'Attention to Detail',
    description: 'Meticulous troubleshooting and inspections down to the finest finish.',
    iconName: 'budget',
  },
];

export const FAQ_LIST: FaqItem[] = [
  {
    id: 'uae-locations',
    question: 'Which Emirates Does Faguans Serve?',
    answer:
      'From our headquarters in Al Qusais, Near Al Twar in Dubai, Faguans Interior Designing & Contracting L.L.C serves residential and commercial clients across Dubai, Sharjah, and Ajman.',
  },
  {
    id: 'commercial-sectors',
    question: 'What Commercial Fit Out Spaces Do You Handle?',
    answer:
      'We deliver complete commercial fit-outs for corporate offices, cafes, restaurants, cafeterias, beauty salons, spas, jewellery stores, mobile stores, gyms, medical stores, and acoustically treated podcast rooms.',
  },
  {
    id: 'turnkey-scope',
    question: 'Do You Handle Both Design and Technical MEP Contracting?',
    answer:
      'Yes. We provide true 360-degree turnkey execution covering interior and exterior design concepts, custom joinery, partitions, flooring, gypsum ceiling works, painting, signage boards, AC ducting, and certified MEP works under one roof.',
  },
  {
    id: 'villa-apartments',
    question: 'Do You Renovate Private Villas and Apartments?',
    answer:
      'Yes. Our residential team transforms villas and flats across the UAE—including kitchen upgrades, luxury bathrooms, custom wardrobes, flooring replacement, and full architectural interior renovations.',
  },
  {
    id: 'quality-guarantee',
    question: 'How Does Faguans Ensure On-Time and Transparent Delivery?',
    answer:
      'Since 2017, our workflow combines upfront itemized budgeting, dedicated site troubleshooting and inspections, reliable UAE material sourcing, and direct supervision led by Founder & CEO Shamnaz.',
  },
  {
    id: 'book-consultation',
    question: 'How Can I Request a Site Visit or Quotation?',
    answer:
      'Click Book Consultation anywhere on the site, email info@faguans.com, or call +971 58 663 2244 to schedule an on-site survey and consultation with our estimators in Dubai, Sharjah, or Ajman.',
  },
];

