export interface ServiceDiscipline {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  route: string;
  image: string;
}

export const services: ServiceDiscipline[] = [
  {
    number: '01',
    id: 'architectural-design',
    title: 'Architectural Design',
    subtitle: 'Site-Responsive Form & Timeless Proportion',
    description:
      'Complete conceptual massing, spatial planning, facade articulation, and 3D architectural visualization tailored to climate, light, and client individuality.',
    deliverables: ['Master Site Planning', 'Concept & Elevation Studies', 'Municipal & DHA Approvals'],
    route: '/architecture',
    image: '/images/hero-residence.jpg',
  },
  {
    number: '02',
    id: 'interior-design',
    title: 'Interior Design',
    subtitle: 'Tactile Materiality & Tailored Atmosphere',
    description:
      'Bespoke interior architecture uniting bookmatched stone, custom millwork, architectural lighting, and curated furnishings into cohesive living galleries.',
    deliverables: ['Spatial Interior Architecture', 'Custom Millwork & Stonework', 'Lighting & FF&E Curation'],
    route: '/interior-design',
    image: '/images/double-height-interior.jpg',
  },
  {
    number: '03',
    id: 'construction',
    title: 'Construction',
    subtitle: 'Precision Execution & Turnkey Craftsmanship',
    description:
      'End-to-end structural and finishing execution managed with disciplined engineering oversight, transparent milestones, and uncompromised material standards.',
    deliverables: ['Grey Structure Engineering', 'MEP & Smart Integration', 'Luxury Turnkey Finishing'],
    route: '/construction',
    image: '/images/landscape-courtyard.jpg',
  },
  {
    number: '04',
    id: 'residential-design',
    title: 'Residential Design',
    subtitle: 'Private Sanctuaries Across Pakistan',
    description:
      'Contemporary villas, two-kanal courtyard homes, and classical mansions crafted around family rhythm, serene privacy, and enduring architectural grace.',
    deliverables: ['Modern & Classical Villas', 'Courtyard & Poolscapes', 'Multi-Generational Estates'],
    route: '/projects?category=Luxury+Residences',
    image: '/images/modern-villa.jpg',
  },
  {
    number: '05',
    id: 'commercial-architecture',
    title: 'Commercial Architecture',
    subtitle: 'Landmarks of Commerce & Identity',
    description:
      'Corporate headquarters, boutique retail destinations, and signature mixed-use buildings that elevate urban streetscapes with refined material permanence.',
    deliverables: ['Corporate & Boutique Buildings', 'Facade Engineering', 'Executive Workplace Interiors'],
    route: '/projects?category=Commercial+Projects',
    image: '/images/commercial-architecture.jpg',
  },
  {
    number: '06',
    id: 'design-consultancy',
    title: 'Design Consultancy',
    subtitle: '25 Years of Advisory Clarity',
    description:
      'Strategic feasibility reviews, architectural peer audits, material specification advisory, and owner representation from land acquisition to handover.',
    deliverables: ['Feasibility & Plot Evaluation', 'Technical Working Drawings', 'Site Supervision & QA'],
    route: '/contact',
    image: '/images/bespoke-studio-detail.jpg',
  },
];
