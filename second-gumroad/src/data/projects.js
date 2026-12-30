import { MEDIA } from './media';

export const PROJECTS = [
  {
    id: 'nova',
    number: '01',
    name: 'NOVA',
    industry: 'Technology & Innovation',
    year: '2026',
    shortDesc:
      'A dark spatial computing identity and flagship web experience engineered around real-time optics and luminous restraint.',
    image: MEDIA.projects.nova,
    alt: 'NOVA anodized matte-black titanium monolith with floating smoked-glass optical ring lit by subtle lavender glow',
    aspect: 'aspect-[16/10]',
    gridClass: 'md:col-span-8',
    client: 'Nova Spatial Labs',
    location: 'San Francisco / Tokyo',
    services: ['Digital Experience', '3D Direction', 'Creative Development'],
    overview:
      'Nova approached AURORA® ahead of unveiling their flagship spatial computing hardware. Rather than echoing loud sci-fi clichés, we designed a quiet, museum-grade digital monograph that lets anodized aluminum, light refraction, and deliberate pacing do the talking.',
    challenge:
      'Communicate breakthrough optical engineering to both technical investors and discerning luxury early adopters without overwhelming the interface with specifications.',
    solution:
      'We crafted a scroll-paced dark narrative paired with custom WebGL-inspired lighting cues, crisp architectural typography, and progressive technical reveals that transform complex optics into visceral clarity.',
    metrics: [
      { label: 'Time on Experience', value: '4m 38s' },
      { label: 'Launch Waitlist', value: '+214%' },
      { label: 'Frame Rate', value: '60 fps' },
    ],
  },
  {
    id: 'monarch',
    number: '02',
    name: 'MONARCH',
    industry: 'Luxury E-commerce',
    year: '2026',
    shortDesc:
      'An editorial fragrance storefront uniting warm architectural stillness with effortless tactile commerce.',
    image: MEDIA.projects.monarch,
    alt: 'MONARCH sculptural amber glass perfume flacon with travertine cap on cream limestone plinth beside pale linen silk',
    aspect: 'aspect-[4/5]',
    gridClass: 'md:col-span-4 md:mt-16',
    client: 'Maison Monarch',
    location: 'Paris / London',
    services: ['Brand & Identity', 'Editorial E-Commerce', 'Art Direction'],
    overview:
      'For Paris-based perfumery house Maison Monarch, scent is inseparable from light, shadow, and raw mineral texture. We replaced conventional grid-heavy e-commerce with an intimate digital flagship inspired by print art books.',
    challenge:
      'Translate the tactile sensuality of botanical glasswork and travertine stone into a fast, conversion-focused online boutique.',
    solution:
      'Warm bone and limestone photography juxtaposed against razor-thin editorial grids, fluid product-story drawers, and a whisper-quiet checkout journey elevated both perception and revenue.',
    metrics: [
      { label: 'Conversion Lift', value: '+64%' },
      { label: 'Avg. Order Value', value: '$340' },
      { label: 'Return Visitors', value: '58%' },
    ],
  },
  {
    id: 'vertex',
    number: '03',
    name: 'VERTEX',
    industry: 'Architecture Studio',
    year: '2025',
    shortDesc:
      'A serene digital archive showcasing monolithic concrete and glass residences across twilight landscapes.',
    image: MEDIA.projects.vertex,
    alt: 'VERTEX cantilevered dark concrete and glass minimalist pavilion floating above mirror-still water at twilight',
    aspect: 'aspect-[4/5]',
    gridClass: 'md:col-span-5',
    client: 'Vertex Architects',
    location: 'Zurich / Copenhagen',
    services: ['Digital Strategy', 'Web Architecture', 'Motion Design'],
    overview:
      'Vertex designs contemplative spaces defined by cantilevered concrete, quiet water, and natural light. Their digital portfolio needed to embody the exact calm and structural discipline of their built work.',
    challenge:
      'Present thirty years of monumental architectural photography inside a cohesive, non-distracting spatial grid that rewards slow exploration.',
    solution:
      'An asymmetric gallery rhythm governed by mathematical proportion, paired with delicate clip-path transitions and twilight color calibration that honors every frame.',
    metrics: [
      { label: 'Press Inquiries', value: '3.2x' },
      { label: 'Global Awards', value: '07' },
      { label: 'Page Load (LCP)', value: '1.1s' },
    ],
  },
  {
    id: 'forma',
    number: '04',
    name: 'FORMA',
    industry: 'Creative Agency',
    year: '2025',
    shortDesc:
      'Experimental typography, brutalist Swiss grids, and living kinetic layouts for a multidisciplinary collective.',
    image: MEDIA.projects.forma,
    alt: 'FORMA open ivory sculptural monograph book and layered charcoal architectural paper sheets with electric violet painted edge',
    aspect: 'aspect-[16/10]',
    gridClass: 'md:col-span-7 md:mt-20',
    client: 'Forma Collective',
    location: 'Berlin / Amsterdam',
    services: ['Brand System', 'Creative Development', 'Interactive Direction'],
    overview:
      'When an independent agency seeks a studio to reimagine its own voice, the bar is uncompromising. Together with Forma, we stripped back ornament to expose pure structure, shadow, and bold typographic friction.',
    challenge:
      'Build an expressive, experimental identity system capable of shifting effortlessly from static print monographs to fluid interactive web canvases.',
    solution:
      'A modular Swiss grid reinforced by razor-sharp violet accents, variable-scale display typography, and tactile choreography that responds organically to pointer velocity.',
    metrics: [
      { label: 'Inbound Leads', value: '+148%' },
      { label: 'Bounce Rate', value: '-41%' },
      { label: 'Design Mentions', value: '24+' },
    ],
  },
];
