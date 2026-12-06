export type ProjectCategory =
  | 'Luxury Residences'
  | 'Modern Villas'
  | 'Classical Architecture'
  | 'Interior Spaces'
  | 'Commercial Projects';

export const PROJECT_CATEGORIES: readonly ('All' | ProjectCategory)[] = [
  'All',
  'Luxury Residences',
  'Modern Villas',
  'Classical Architecture',
  'Interior Spaces',
  'Commercial Projects',
];

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  scaleLabel: string;
  scope: string;
  heroImage: string;
  gallery: {
    src: string;
    caption: string;
  }[];
  summary: string;
  architecturalConcept: string;
  spatialHighlights: string[];
  materialPalette: string[];
  placeholderNotice: string;
  featured: boolean;
}

export const projects: ProjectItem[] = [
  {
    slug: 'fairways-courtyard-residence',
    title: 'The Fairways Courtyard Residence',
    category: 'Luxury Residences',
    location: 'DHA Lahore · Concept Study',
    scaleLabel: '2 Kanal · Architecture & Turnkey',
    scope: 'Architectural Design · Interior Design · Construction',
    heroImage: '/images/hero-residence.jpg',
    gallery: [
      {
        src: '/images/hero-residence.jpg',
        caption: 'Twilight elevation with cantilevered travertine planes and reflecting court',
      },
      {
        src: '/images/landscape-courtyard.jpg',
        caption: 'Private courtyard terrace overlooking infinity lap pool and pavilion',
      },
      {
        src: '/images/double-height-interior.jpg',
        caption: 'Double-height main reception bathed in diffused courtyard daylight',
      },
    ],
    summary:
      'A serene two-kanal residential study balancing monumental limestone massing with shaded outdoor verandas and quiet internal courts tailored for Lahore’s climate.',
    architecturalConcept:
      'Organized around a central water court and deep cantilevered soffits, this placeholder study illustrates Mazhar Munir’s approach to privacy, cross-ventilation, and proportion-driven residential architecture.',
    spatialHighlights: [
      'Deep recessed sun-shading bronze louvers along the primary street facade',
      'Seamless indoor-outdoor axis connecting formal drawing rooms to the lap pool',
      'Double-height entrance atrium anchoring private family quarters above',
    ],
    materialPalette: ['Roman Travertine', 'Anodized Bronze', 'Low-Iron Glazing', 'Honed Basalt'],
    placeholderNotice:
      'Curated architectural placeholder visual illustrating residential typology until official Mazhar Munir photography is added.',
    featured: true,
  },
  {
    slug: 'cantilever-pavilion-villa',
    title: 'Cantilever Pavilion Villa',
    category: 'Modern Villas',
    location: 'Lahore · Concept Study',
    scaleLabel: '1 Kanal · Contemporary Villa',
    scope: 'Architectural Design · Landscape Integration',
    heroImage: '/images/modern-villa.jpg',
    gallery: [
      {
        src: '/images/modern-villa.jpg',
        caption: 'Golden-hour facade revealing crisp horizontal slabs and warm timber soffits',
      },
      {
        src: '/images/landscape-courtyard.jpg',
        caption: 'Rear garden veranda and serene evening lighting composition',
      },
      {
        src: '/images/marble-staircase.jpg',
        caption: 'Sculptural vertical circulation linking double-height living zones',
      },
    ],
    summary:
      'Clean horizontal concrete volumes, warm stone cladding, and full-height glazing define a modern villa study calibrated for effortless family living.',
    architecturalConcept:
      'Floating roof planes extend generously beyond the glass envelope, creating calm transitional decks that temper summer heat while framing manicured courtyard greenery.',
    spatialHighlights: [
      'Column-free corner glazing opening the lounge to landscaped terraces',
      'Integrated linear soffit lighting emphasizing clean structural geometry',
      'Dedicated guest wing and rooftop sunset deck with framed views',
    ],
    materialPalette: ['Fair-Face Concrete', 'Silver Travertine', 'Thermal Teak', 'Blackened Steel'],
    placeholderNotice:
      'Curated architectural placeholder visual illustrating modern villa typology until official Mazhar Munir photography is added.',
    featured: true,
  },
  {
    slug: 'neoclassical-limestone-estate',
    title: 'Neo-Classical Limestone Estate',
    category: 'Classical Architecture',
    location: 'Lahore · Concept Study',
    scaleLabel: '4 Kanal · Classical Mansion',
    scope: 'Classical Elevation · Interior Detailing · Execution',
    heroImage: '/images/classical-mansion.jpg',
    gallery: [
      {
        src: '/images/classical-mansion.jpg',
        caption: 'Symmetrical limestone portico with fluted columns and formal arrival court',
      },
      {
        src: '/images/marble-staircase.jpg',
        caption: 'Grand foyer vertical gallery in bookmatched natural stone',
      },
      {
        src: '/images/bespoke-studio-detail.jpg',
        caption: 'Bespoke walnut library and carved hearth suite',
      },
    ],
    summary:
      'Timeless classical proportions executed in hand-dressed limestone, fluted columns, and disciplined symmetry with modern structural precision beneath.',
    architecturalConcept:
      'Honoring enduring classical grammar without excess ornament, every cornice, pilaster, and arched aperture follows strict proportional ratios for commanding curb presence.',
    spatialHighlights: [
      'Grand double-height arrival portico overlooking a formal fountain court',
      'Symmetrical reception halls designed for elevated hospitality',
      'Hand-forged minimalist ironwork paired with carved stone balustrades',
    ],
    materialPalette: ['Ivory Limestone', 'Statuario Marble', 'Hand-Patina Bronze', 'Quarter-Sawn Walnut'],
    placeholderNotice:
      'Curated architectural placeholder visual illustrating classical architecture typology until official Mazhar Munir photography is added.',
    featured: true,
  },
  {
    slug: 'calacatta-double-height-atrium',
    title: 'Calacatta Double-Height Atrium',
    category: 'Interior Spaces',
    location: 'DHA Lahore · Concept Study',
    scaleLabel: '9,500 sq. ft. · Bespoke Interior',
    scope: 'Interior Architecture · Lighting & Millwork',
    heroImage: '/images/double-height-interior.jpg',
    gallery: [
      {
        src: '/images/double-height-interior.jpg',
        caption: 'Monumental bookmatched Calacatta marble hearth and timber acoustic ceiling',
      },
      {
        src: '/images/bespoke-studio-detail.jpg',
        caption: 'Adjoining private lounge with fluted walnut paneling and travertine island',
      },
      {
        src: '/images/marble-staircase.jpg',
        caption: 'Cantilevered stone stair rising beside the main living gallery',
      },
    ],
    summary:
      'An understated luxury interior study composed around natural stone veining, custom fluted walnut joinery, and quiet architectural light.',
    architecturalConcept:
      'Rather than crowding the volume with surface decoration, the interior lets monumental material honesty—bookmatched stone slabs, warm timber, and soft linen—command the room.',
    spatialHighlights: [
      '22-foot double-height marble focal plane anchoring the formal living gallery',
      'Custom architectural ceiling baffles concealing linear ambient illumination',
      'Curated sightlines extending directly out to the courtyard water garden',
    ],
    materialPalette: ['Calacatta Gold Marble', 'Fluted American Walnut', 'Brushed Brass', 'Belgian Linen'],
    placeholderNotice:
      'Curated architectural placeholder visual illustrating luxury interior design until official Mazhar Munir photography is added.',
    featured: true,
  },
  {
    slug: 'sculptural-marble-foyer',
    title: 'Sculptural Marble Foyer & Lounge',
    category: 'Interior Spaces',
    location: 'Lahore · Concept Study',
    scaleLabel: '6,800 sq. ft. · Interior Architecture',
    scope: 'Interior Design · Custom Staircase & Study',
    heroImage: '/images/marble-staircase.jpg',
    gallery: [
      {
        src: '/images/marble-staircase.jpg',
        caption: 'Cantilevered marble treads with recessed step glow and skylight wash',
      },
      {
        src: '/images/bespoke-studio-detail.jpg',
        caption: 'Executive private study and lounge rendered in walnut and silver travertine',
      },
      {
        src: '/images/double-height-interior.jpg',
        caption: 'Connected reception volume bathed in natural courtyard light',
      },
    ],
    summary:
      'Vertical circulation elevated into sculpture—cantilevered marble treads paired with frameless glass and warm concealed illumination.',
    architecturalConcept:
      'Engineered to appear weightless within a sunlit double-height foyer, the staircase acts as the architectural spine linking public and private living levels.',
    spatialHighlights: [
      'Structural steel core concealed within solid stone stair treads',
      'Top-lit skylight slot washing textured travertine walls throughout the day',
      'Integrated study suite featuring bespoke stone millwork and bronze accents',
    ],
    materialPalette: ['Bianco Carrara', 'Silver Travertine', 'Ultra-Clear Glass', 'Oiled Walnut'],
    placeholderNotice:
      'Curated architectural placeholder visual illustrating interior staircase craftsmanship until official Mazhar Munir photography is added.',
    featured: true,
  },
  {
    slug: 'travertine-corporate-pavilion',
    title: 'Travertine Corporate Pavilion',
    category: 'Commercial Projects',
    location: 'Lahore · Concept Study',
    scaleLabel: '32,000 sq. ft. · Commercial HQ',
    scope: 'Commercial Architecture · Facade Engineering · Consultancy',
    heroImage: '/images/commercial-architecture.jpg',
    gallery: [
      {
        src: '/images/commercial-architecture.jpg',
        caption: 'Rhythmic vertical travertine fins framing dark bronze curtain-wall glazing',
      },
      {
        src: '/images/bespoke-studio-detail.jpg',
        caption: 'Executive boardroom lounge and stone reception materiality',
      },
      {
        src: '/images/landscape-courtyard.jpg',
        caption: 'Landscaped arrival plaza and architectural night lighting',
      },
    ],
    summary:
      'A disciplined commercial facade study combining vertical travertine solar fins with high-performance bronze curtain walling for an enduring corporate landmark.',
    architecturalConcept:
      'Designed for civic presence and thermal efficiency, rhythmic stone piers modulate harsh solar gain while projecting architectural authority along the commercial boulevard.',
    spatialHighlights: [
      'Double-height glazed corporate arrival lobby with stone feature wall',
      'Solar-responsive vertical stone fins reducing western heat load',
      'Flexible column-grid floor plates supporting bespoke executive suites',
    ],
    materialPalette: ['Honed Travertine Fins', 'Bronze Curtain Wall', 'Granite Plaza Pavers', 'Acoustic Timber'],
    placeholderNotice:
      'Curated architectural placeholder visual illustrating commercial architecture until official Mazhar Munir photography is added.',
    featured: true,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
