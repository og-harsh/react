export const SITE = {
  monogram: 'K.',
  monogramLetter: 'K',
  name: 'KAIRO',
  displayName: 'Kairo',
  role: 'Creative Developer',
  heroEyebrow: 'Independent Creative Developer',
  location: 'BASED IN LONDON · AVAILABLE WORLDWIDE',
  locationShort: 'London · Worldwide',
  country: 'United Kingdom',
  countryCode: 'UK',
  // Any valid IANA timezone (e.g., 'Europe/London', 'America/New_York', 'Asia/Kolkata')
  timeZone: 'Europe/London',
  timeZoneLabel: 'GMT',
  email: 'hello@kairo.studio',
  availability: 'Available for select projects',
  availabilityShort: 'Available',
  availabilitySub: 'Q1 / Q2 — Open',
  tagline: 'Form follows feeling.',
  heroPortrait: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1200',
  personalPortrait: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1200',
  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/' },
    { label: 'Instagram', href: 'https://instagram.com/' },
  ],
  navLinks: [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Works', href: '#works', id: 'works' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ],
}

export const STATS = [
  { value: 6, suffix: '+', label: 'Years of experience' },
  { value: 24, suffix: '+', label: 'Projects shipped' },
  { value: 100, suffix: '%', label: 'Client satisfaction' },
]

export const PROJECTS = [
  {
    id: 'vyoma',
    number: '01',
    name: 'VYOMA',
    category: 'Digital Experience / Creative Development',
    year: '2026',
    description: 'A premium futuristic digital platform.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400',
    imageAlt: 'VYOMA futuristic digital experience platform displayed on screen',
    overview:
      'Conceived as a quiet, spatial product showcase, VYOMA merges editorial pacing with responsive motion choreography. Every surface, transition, and typographic interval is tuned to keep focus on clarity and visual poise.',
    role: 'Creative Direction & Frontend Engineering',
    stack: ['React', 'GSAP', 'ScrollTrigger', 'Tailwind CSS'],
    deliverables: [
      'Interactive editorial landing architecture',
      'Scroll-driven section choreography',
      'Modular design token system',
    ],
    layout: 'feature-left',
    liveUrl: '#contact',
  },
  {
    id: 'elyxir',
    number: '02',
    name: 'ELYXIR',
    category: 'E-commerce / UI Engineering',
    year: '2026',
    description: 'A modern digital commerce experience.',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=1400',
    imageAlt: 'ELYXIR modern e-commerce interface design composition',
    overview:
      'ELYXIR rethinks online retail through restrained editorial framing and fluid product discovery. Designed to remove visual clutter so imagery, materiality, and conversion moments feel effortless.',
    role: 'UI Engineering & Interaction Design',
    stack: ['React', 'Framer Motion', 'Tailwind CSS', 'Vite'],
    deliverables: [
      'Asymmetrical product gallery system',
      'Fluid drawer transitions & micro-states',
      'Mobile-first responsive shopping flow',
    ],
    layout: 'portrait-right',
    liveUrl: '#contact',
  },
  {
    id: 'nexora',
    number: '03',
    name: 'NEXORA',
    category: 'SaaS / Web Application',
    year: '2025',
    description: 'A clean and intelligent productivity platform.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400',
    imageAlt: 'NEXORA clean SaaS analytics and productivity dashboard interface',
    overview:
      'NEXORA brings calm hierarchy to dense operational data. Built with sharp typographic contrast, structured grid rhythms, and deliberate interaction feedback for daily focus.',
    role: 'Frontend Architecture & UX Systems',
    stack: ['React', 'JavaScript', 'REST APIs', 'Tailwind CSS'],
    deliverables: [
      'Scalable component library & patterns',
      'Keyboard-friendly workflow views',
      'Accessible dark-theme contrast tokens',
    ],
    layout: 'offset-left',
    liveUrl: '#contact',
  },
  {
    id: 'kalpa-labs',
    number: '04',
    name: 'KALPA LABS',
    category: 'Creative Technology / Branding',
    year: '2025',
    description: 'Exploring the intersection of imagination and technology.',
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=1400',
    imageAlt: 'KALPA LABS abstract creative technology and digital art composition',
    overview:
      'An experimental identity and web playground exploring generative rhythm, sculptural form, and bold digital art direction where curiosity guides the technical execution.',
    role: 'Visual Exploration & Creative Coding',
    stack: ['Three.js', 'GSAP', 'React', 'Motion Design'],
    deliverables: [
      'Interactive visual direction & prototypes',
      'Digital brand atmosphere & typography',
      'Custom cursor & ambient motion system',
    ],
    layout: 'wide-right',
    liveUrl: '#contact',
  },
]

export const EXPERTISE = [
  {
    number: '01',
    title: 'FRONTEND DEVELOPMENT',
    summary: 'React, JavaScript, Tailwind CSS, Responsive Interfaces.',
    detail:
      'Translating expressive visual concepts into fast, resilient, semantic interfaces that hold their composure across every viewport and device.',
    keywords: ['React', 'ES6+', 'Tailwind CSS', 'Accessibility'],
  },
  {
    number: '02',
    title: 'CREATIVE DEVELOPMENT',
    summary: 'GSAP, Motion Design, Interactive Experiences, Web Animations.',
    detail:
      'Choreographing scroll narratives, micro-interactions, and subtle spatial scenes so motion clarifies hierarchy and gives products unmistakable character.',
    keywords: ['GSAP', 'ScrollTrigger', 'Lenis', 'Framer Motion'],
  },
  {
    number: '03',
    title: 'UI ENGINEERING',
    summary: 'Design Systems, Component Architecture, User Experience.',
    detail:
      'Structuring reusable component foundations, typography scales, and clean spacing rhythms that keep ambitious interfaces maintainable as they grow.',
    keywords: ['Design Tokens', 'Systems', 'Typography', 'Prototyping'],
  },
  {
    number: '04',
    title: 'BACKEND & AI',
    summary: 'Python, APIs, Databases, AI Integration.',
    detail:
      'Connecting refined frontends to dependable logic, structured data pipelines, and thoughtful AI-assisted workflows that genuinely elevate utility.',
    keywords: ['Python', 'APIs', 'Databases', 'AI Workflows'],
  },
]

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'DISCOVER',
    description: 'Understanding the problem, audience, and vision.',
    note: 'Research · Alignment',
  },
  {
    number: '02',
    title: 'STRATEGIZE',
    description: 'Planning the structure, experience, and direction.',
    note: 'Architecture · Concept',
  },
  {
    number: '03',
    title: 'DESIGN & BUILD',
    description: 'Turning ideas into refined digital experiences.',
    note: 'Craft · Engineering',
  },
  {
    number: '04',
    title: 'REFINE & LAUNCH',
    description: 'Testing, optimizing, and delivering the final product.',
    note: 'Polish · Performance',
  },
]

export const INTERESTS = [
  'Technology',
  'Design',
  'Creativity',
  'Learning',
  'Innovation',
]