export const COLLECTIONS = [
  {
    id: 'col-01',
    number: '01',
    slug: 'mediterranean-edit',
    title: 'The Mediterranean Edit',
    subtitle: 'Sun-washed linens, limestone light & unhurried mornings.',
    description:
      'Inspired by quiet terraces between Mallorca, Puglia, and Pondicherry. Airy European flax linens, hand-braided raffia, and tailored proportions built to move naturally from bright midday plazas to long twilight dinners.',
    image: '/images/col-mediterranean.jpg',
    heroImage: '/images/campaign-colour.jpg',
    accentBg: '#F6EEDC',
    accentBlock: '#E95D3F',
    accentText: '#FFFFFF',
    accentLabel: 'VOL. 01 · COASTAL STUDY',
    moodNote: 'Warm salt air, pressed cotton, terracotta shadows.',
    layoutSpan: 'lg:col-span-7',
  },
  {
    id: 'col-02',
    number: '02',
    slug: 'everyday-icons',
    title: 'Everyday Icons',
    subtitle: 'Architectural essentials designed for effortless repetition.',
    description:
      'The considered backbone of a modern wardrobe. Crisp long-staple poplin shirts, double-pleat fluid trousers, cropped gabardine outerwear, and vegetable-tanned leather slides refined to outlast seasonal noise.',
    image: '/images/col-everyday.jpg',
    heroImage: '/images/cat-essentials.jpg',
    accentBg: '#D6E6A4',
    accentBlock: '#292820',
    accentText: '#F6EEDC',
    accentLabel: 'CORE · PERMANENT LINE',
    moodNote: 'Clean lines, quiet conviction, worn ten ways.',
    layoutSpan: 'lg:col-span-5',
  },
  {
    id: 'col-03',
    number: '03',
    slug: 'colour-theory',
    title: 'Colour Theory',
    subtitle: 'Tomato red, electric blue, pistachio & blush in conversation.',
    description:
      'Why wait for muted neutrals when pigment tells a clearer story? Colour Theory pairs saturated editorial tailoring with soft sunwashed pastels — composed so every hue balances the next without ever shouting.',
    image: '/images/col-colour-theory.jpg',
    heroImage: '/images/cat-statement.jpg',
    accentBg: '#244DB7',
    accentBlock: '#E95D3F',
    accentText: '#FFFFFF',
    accentLabel: 'CAPSULE · PIGMENT ARCHIVE',
    moodNote: 'Bold silhouettes for unapologetic mornings.',
    layoutSpan: 'lg:col-span-5',
  },
  {
    id: 'col-04',
    number: '04',
    slug: 'after-hours',
    title: 'After Hours',
    subtitle: 'Liquid mulberry silk & dark espresso silhouettes after sunset.',
    description:
      'When golden hour gives way to candlelit courtyards. Bias-cut 22-momme silk slips, sculptural evening draping, and understated hardware crafted for late conversations and unforced elegance.',
    image: '/images/col-after-hours.jpg',
    heroImage: '/images/prod-slip-1.jpg',
    accentBg: '#E8A9B8',
    accentBlock: '#292820',
    accentText: '#F6EEDC',
    accentLabel: 'EDITION · EVENING CAPSULE',
    moodNote: 'Soft sheen, deep shadow, quiet magnetism.',
    layoutSpan: 'lg:col-span-7',
  },
];

export const HOME_CATEGORIES = [
  {
    number: '01',
    title: 'Everyday Essentials',
    description: 'Crisp poplin, washed linen & tailored foundations made to live in.',
    image: '/images/cat-essentials.jpg',
    link: '/collections/everyday-icons',
    accent: '#D6E6A4',
  },
  {
    number: '02',
    title: 'Statement Pieces',
    description: 'Architectural cuts and saturated pigments built to anchor the room.',
    image: '/images/cat-statement.jpg',
    link: '/collections/colour-theory',
    accent: '#244DB7',
  },
  {
    number: '03',
    title: 'The Weekend Edit',
    description: 'Breezy layers, woven raffia & sunlit separates for slow days away.',
    image: '/images/cat-weekend.jpg',
    link: '/collections/mediterranean-edit',
    accent: '#E8A9B8',
  },
];

export function getCollectionBySlug(slug) {
  return COLLECTIONS.find((c) => c.slug === slug);
}
