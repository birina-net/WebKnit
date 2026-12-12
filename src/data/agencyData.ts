export type ProjectCategory =
  | 'All Work'
  | 'E-Commerce'
  | 'Immigration & CBI'
  | 'Brand Flagships'
  | 'Restaurant';

export interface ProjectMetric {
  value: string;
  label: string;
  context: string;
}

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All Work'>;
  categories?: Exclude<ProjectCategory, 'All Work'>[];
  year: string;
  duration: string;
  featured: boolean;
  summary: string;
  challenge: string;
  architecture: string;
  deliverables: string[];
  stack: string[];
  metrics: ProjectMetric[];
  image?: string;
  imageAlt?: string;
  url?: string;
  visualVariant?: 'vellum' | 'helix';
}

export interface CapabilityItem {
  number: string;
  title: string;
  summary: string;
  outcomes: string[];
}

export const HERO_IMAGE = '/assets/aistudio/Moody_Teal_Creative_Office_Night_cc6114b8.png';

export const HERO_METRICS = [
  {
    value: '27',
    label: 'Production Platforms Shipped this Year',
    detail: 'Across ecommerce, education, SMEs.',
  },
  {
    value: '99.4%',
    label: 'Median Lighthouse Score',
    detail: 'Verified on real 4G mobile devices',
  },
  {
    value: '$38M+',
    label: 'Client Pipeline Influenced',
    detail: 'Measured within 12 months of launch',
  },
  {
    value: '14 Days',
    label: 'Median Release Velocity',
    detail: 'From technical discovery to live staging',
  },
];

export const PORTFOLIO_CATEGORIES: ProjectCategory[] = [
  'All Work',
  'Restaurant',
  'E-Commerce',
  'Immigration & CBI',
  'Brand Flagships',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'aura-audio',
    index: '01',
    title: 'Molly Restro & Sports Bar',
    client: 'Molly Restro & Sports Bar',
    category: 'Restaurant',
    year: '2026',
    duration: '12 Weeks',
    featured: true,
    summary: 'Resto & Sports Bar in Dubai, UAE',
    challenge:
      'Aura’s legacy monolithic storefront suffered a 4.2s mobile load time and forced audiophiles to cross-reference PDF spec sheets before purchasing compatible preamp and DAC modules.',
    architecture:
      'We engineered an edge-cached storefront paired with a real-time impedance and chassis compatibility validator, optimistic cart state, and sub-second high-resolution media transitions.',
    deliverables: [
      'Headless Storefront Architecture',
      'Interactive Rack & Module Configurator',
      'Design System & Checkout Flow',
    ],
    stack: ['React 19', 'TypeScript', 'Edge SSR'],
    metrics: [
      { value: '+164%', label: 'Advance Booking', context: '90 days post-launch' },
      { value: '0.38s', label: 'Global LCP', context: 'P75 mobile benchmark' },
      { value: '3.1x', label: 'Multi-Module Carts', context: 'Up from 1.2 modules avg.' },
    ],
    image: '/assets/aistudio/image_7ae48412.png',
    imageAlt: 'Molly Restro & Sports Bar Dubai website hero showcase featuring Food. Drinks. Game Day.',
    url: 'https://www.webknit.co.in/',
  },
  {
    id: 'kestrel-treasury',
    index: '02',
    title: 'Trissam - Products from the Tribal Communities of Assam.',
    client: 'Trissam',
    category: 'E-Commerce',
    categories: ['E-Commerce', 'Brand Flagships'],
    year: '2018',
    duration: '16 Weeks',
    featured: false,
    summary:
      'We created the very 1st version of Trissam website back in 2018 and managed till 2022, under our primary banner NEDM',
    challenge:
      'Corporate treasurers managing 40+ bank accounts experienced UI freezes whenever filtering 25,000+ daily ledger rows or comparing rolling FX hedge scenarios.',
    architecture:
      'Web Knit built a virtualized tabular engine backed by Web Workers, deterministic state snapshots, and keyboard-first command workflows adhering strictly to WCAG AA contrast.',
    deliverables: [
      'Virtualized Ledger & FX Workspace',
      'Real-Time Streaming Chart Engine',
      'Role-Based Approval Workflows',
    ],
    stack: ['Wordpress', 'TypeScript', 'Web Workers', 'Canvas Charts', 'PostgreSQL'],
    metrics: [
      { value: '62ms', label: 'P95 Filter Latency', context: 'Across 50k ledger entries' },
      { value: '₹ Gateway', label: 'Daily Tracked Liquidity', context: 'Active enterprise volume' },
      { value: '100%', label: 'WCAG AA Compliance', context: 'Audited keyboard navigation' },
    ],
    image: '/assets/aistudio/TRISSAM_Assam_Tech_Showcase_e578a36c.png',
    imageAlt: 'TRISSAM From the Tribes of Assam responsive desktop and mobile e-commerce showcase for www.trissam.com',
  },
  {
    id: 'studio-architecturae',
    index: '03',
    title: 'Notionz.ie',
    client: 'Notionz - Dublin',
    category: 'E-Commerce',
    year: '2024',
    duration: '10 Weeks',
    featured: false,
    summary: 'A physical gift-store in Dublin, Ireland adding their online storefront.',
    challenge:
      'Flat image PDFs failed to convey light angles, spatial scale, and material joints to international competition juries and museum curators.',
    architecture:
      'We crafted a custom KTX2-compressed WebGL pipeline with dynamic sun-path lighting, silky inertia camera rails, and instant fallback typography for low-power devices.',
    deliverables: [
      'Custom Three.js / WebGL Scene Engine',
      'Editorial Monograph Archive',
      'Adaptive Asset Compression Pipeline',
    ],
    stack: ['Shopify Storefront', 'Three.js', 'GLSL Shaders', 'React', 'KTX2 Textures'],
    metrics: [
      { value: 'Catalogue', label: 'Sorted for 300+ Products', context: 'Structured gift store inventory' },
      { value: 'GDPR', label: 'Compliances in Ireland', context: 'EU & Irish eCommerce compliance' },
      { value: 'POS', label: 'Shopify PoS Integration', context: 'Synced Dublin retail inventory' },
    ],
    image: '/assets/aistudio/NOTIONZ.ie_Christmas_Collection_Showcase_1383ba4a.png',
    imageAlt: 'NOTIONZ.ie Christmas collection e-commerce storefront grid showcase for www.notionz.ie',
  },
  {
    id: 'gridconnect-uk',
    index: '04',
    title: 'Penchant Immigration',
    client: 'Penchant Immigration',
    category: 'Immigration & CBI',
    year: '2025',
    duration: '14 Weeks',
    featured: true,
    summary:
      'Penchant Immigration & Visa Inc. headed by Mr. Murali in Canada. We created their website.',
    challenge:
      'Control room engineers had to toggle between four legacy regional dashboards during peak wind curtailment events, slowing fault isolation.',
    architecture:
      'Web Knit unified regional telemetry feeds into a synchronized dual-screen command interface with vector transmission maps, deterministic alert prioritization, and zero-flicker updates.',
    deliverables: [
      'Unified Telemetry Command Interface',
      'Interactive Vector Transmission Map',
      'High-Contrast Night-Shift Design System',
    ],
    stack: ['TypeScript', 'WebSockets', 'Wordpress Inject', 'Node.js'],
    metrics: [
      { value: 'Leads', label: 'Immigration Qualified', context: 'Online visa assessments' },
      { value: '-71%', label: 'Fault Triage Time', context: 'Verified across 3 control hubs' },
      { value: '99.98%', label: 'Portal Uptime', context: '12-month operational SLA' },
    ],
    image: '/assets/aistudio/Free_Online_Visa_Assessment_Banner_47cb85f1.png',
    imageAlt: 'Penchant Immigration and Visa Consultancy free online visa assessment banner for www.penchantimmigrationvisa.ca',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01.',
    title: 'Interactive Frontends & Motion Architecture',
    summary:
      'Clean layouts with light animation and smooth scrolling, built so the site feels polished and still opens quickly on an ordinary phone.',
    outcomes: [
      'Smooth scrolling and transitions',
      'Works on phones and slower connections',
      'Respects reduced-motion settings',
    ],
  },
  {
    number: '02.',
    title: 'Headless Commerce & Brand Flagships',
    summary:
      'Storefronts and brand sites that make your products easy to find and easy to buy, with your story and look carried through every page.',
    outcomes: [
      'Product catalogs with search and filters',
      'Checkout and payment setup',
      'Compressed images for quicker loading',
    ],
  },
  {
    number: '03.',
    title: 'Design Systems & UI Engineering',
    summary:
      'Design and layouts consistency applied across the whole site, so you can add products or pages later without things drifting out of style.',
    outcomes: [
      'Brand design & color guide.',
      'Reusable page templates.',
      'Proper accessibility checks',
    ],
  },
  {
    number: '04.',
    title: 'Full-Stack Platforms & Forward Deployment.',
    summary:
      'Data-intensive dashboards, workspaces, PMS, GitHub access with forward deployment concerns.',
    outcomes: ['Virtualized high-density tables', 'WebSocket & worker pipelines', 'End-to-end TypeScript contracts'],
  },
];
