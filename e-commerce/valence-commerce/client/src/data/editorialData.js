export const TICKER_ITEMS = [
  'CNC GRADE-5 TITANIUM',
  'ZERO-LATENCY AUDIO',
  '240W GAN ARCHITECTURE',
  'DESIGNED FOR LONGEVITY',
  '0.15MS PLANAR TRANSIENTS',
  'TOOL-LESS DISASSEMBLY',
  'ZURICH METROLOGY LAB',
  'SERIES 04 // 2026',
];

export const CATEGORY_PANELS = [
  {
    key: 'Audio',
    index: '01',
    code: 'AUD-SYS',
    title: 'Audio',
    subtitle: 'Planar acoustics & solid-state MEMS monitors.',
    countLabel: '03 INSTRUMENTS',
    image:
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=1200&q=85',
  },
  {
    key: 'Computing',
    index: '02',
    code: 'CMP-ARC',
    title: 'Computing',
    subtitle: 'Hall-effect decks, silent nodes & 6K matte displays.',
    countLabel: '03 INSTRUMENTS',
    image:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=85',
  },
  {
    key: 'Spatial',
    index: '03',
    code: 'SPT-OPT',
    title: 'Spatial',
    subtitle: 'Waveguide eyewear, 4K micro-OLED & LiDAR cinema.',
    countLabel: '03 INSTRUMENTS',
    image:
      'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=1200&q=85',
  },
  {
    key: 'Power',
    index: '04',
    code: 'PWR-GAN',
    title: 'Power',
    subtitle: 'GaN-IV desk matrices & silicon-carbon field packs.',
    countLabel: '03 INSTRUMENTS',
    image:
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1200&q=85',
  },
];

export const XRAY_HOTSPOTS = [
  {
    id: 'driver',
    code: 'HP-01',
    label: '50mm Planar Driver',
    summary:
      'Dual-sided neodymium magnet array suspending a 1.8-micron tensioned diaphragm for instantaneous transient accuracy across 5Hz–45kHz.',
    metric: '0.15 ms',
    metricLabel: 'Impulse Rise',
    tolerance: '±0.4 dB L/R',
    pin: { x: 46, y: 56 },
    callout: { x: 18, y: 34 },
  },
  {
    id: 'chamber',
    code: 'HP-02',
    label: 'Acoustic Chamber',
    summary:
      'Internal Helmholtz micro-baffles milled directly from solid 6061-T6 aluminum cancel standing waves without foam damping degradation.',
    metric: '-44 dB',
    metricLabel: 'Hybrid ANC',
    tolerance: '0.02 mm CNC',
    pin: { x: 61, y: 49 },
    callout: { x: 82, y: 28 },
  },
  {
    id: 'hinge',
    code: 'HP-03',
    label: 'CNC Gimbal Hinge',
    summary:
      'Sealed stainless radial bearings pressed into billet titanium yokes deliver dead-silent articulation tested past 150,000 flex cycles.',
    metric: '150K',
    metricLabel: 'Cycle Rated',
    tolerance: 'Zero Play',
    pin: { x: 52, y: 28 },
    callout: { x: 76, y: 15 },
  },
  {
    id: 'battery',
    code: 'HP-04',
    label: 'Dual-Cell Vault',
    summary:
      'Split silicon-doped lithium cells balance left/right mass to the gram while delivering 68 hours of continuous lossless studio runtime.',
    metric: '68 hrs',
    metricLabel: 'Endurance',
    tolerance: '10m = +8h',
    pin: { x: 38, y: 69 },
    callout: { x: 20, y: 76 },
  },
];

export const PRESS_QUOTES = [
  {
    publication: 'WALLPAPER*',
    issue: 'DESIGN AWARDS 2026',
    quote:
      'VALENCE builds consumer technology with the quiet permanence of a Swiss mechanical chronograph.',
  },
  {
    publication: 'THE VERGE',
    issue: 'HARDWARE REVIEW',
    quote:
      'Not a single creaking seam, zero subscription gimmicks, and tolerances that shame incumbents.',
  },
  {
    publication: 'MONOCLE',
    issue: 'INDUSTRIAL REPORT',
    quote:
      'Proof that minimalism is not the absence of detail — it is the obsessive engineering of every millimeter.',
  },
  {
    publication: 'CORE77',
    issue: 'NOTABLE HONOREE',
    quote:
      'From the knurled encoders to the repairable Torx-T6 shells, this is anti-obsolescence made desirable.',
  },
];

export const LAB_MATERIALS = [
  {
    code: 'MAT-01',
    name: 'Grade-5 Titanium (Ti-6Al-4V)',
    spec: '950 MPa tensile · 4.43 g/cm³',
    finish: 'Micro-bead blasted matte PVD',
    application: 'OPTIC-1 frames, MONOLITH yokes, PRISM temples',
    description:
      'Chosen for its unmatched stiffness-to-weight ratio and warm, skin-neutral thermal conductivity across extended wearing sessions.',
  },
  {
    code: 'MAT-02',
    name: 'CNC 6061-T6 Billet Aluminum',
    spec: '±0.02 mm machining tolerance',
    finish: 'Type-III hard anodized obsidian',
    application: 'SLATE-75 deck, CORE-X monolith, RESONANCE enclosure',
    description:
      'Milled on 5-axis spindles from recycled aerospace ingots to kill parasitic vibration and serve as a passive structural heatsink.',
  },
  {
    code: 'MAT-03',
    name: 'Gallium Nitride Gen-IV',
    spec: '95.4% switching efficiency',
    finish: 'Encapsulated graphene thermal matrix',
    application: 'CELL-240 Matrix Hub, CORE-X 450W internal PSU',
    description:
      'Enables 240W continuous delivery inside a pocketable aluminum chassis running 14°C cooler than legacy silicon transformers.',
  },
  {
    code: 'MAT-04',
    name: 'Sapphire & Nano-Etch Glass',
    spec: '9 Mohs hardness · 0.3% reflectance',
    finish: 'Sub-wavelength anti-glare etch',
    application: 'AXIS-M viewfinder, VECTOR-32 6K canvas',
    description:
      'Chemically etched optical glass diffuses ambient skylight smoothly while preserving pixel-level micro-contrast and typography clarity.',
  },
];

export const LAB_TIMELINE = [
  {
    year: '2021',
    code: 'EPOCH 01',
    title: 'Zurich Acoustic Foundry',
    detail:
      'Three ex-broadcast acoustic engineers and a horology machinist lease a 90 m² workshop to build the first hand-milled planar prototype.',
  },
  {
    year: '2022',
    code: 'EPOCH 02',
    title: 'Anti-Glue Charter Signed',
    detail:
      'Every VALENCE chassis must open cleanly using a single Torx-T6 driver—zero ultrasonic welds, zero proprietary battery locks.',
  },
  {
    year: '2024',
    code: 'EPOCH 03',
    title: 'Series 03 Computing & Power',
    detail:
      'Expanded into Hall-effect workstation decks and GaN-IV thermal architecture, shipping 42,000 serialized instruments globally.',
  },
  {
    year: '2026',
    code: 'EPOCH 04',
    title: 'Spatial Optics & Series 04',
    detail:
      'Debut of the 215-gram OPTIC-1 spatial headset, 46-gram PRISM waveguide glasses, and unified lossless ecosystem telemetry.',
  },
];

export const JOURNAL_ARTICLES = [
  {
    id: 'acoustic-deadening-billet-aluminum',
    issue: 'ISSUE 04',
    date: 'NOV 2026',
    readTime: '6 MIN READ',
    tag: 'ACOUSTICS',
    title: 'Acoustic Deadening Without Foam: Inside the MONOLITH-01 Chamber',
    excerpt:
      'How five-axis Helmholtz micro-baffles replaced degrading synthetic foam inside our flagship 50mm planar magnetic enclosure.',
    image:
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=1400&q=85',
    author: 'Lukas Meyer',
    role: 'Principal Acoustic Engineer',
    relatedSlug: 'monolith-01-headphones',
    metrics: [
      { label: 'THD @ 1kHz', value: '< 0.08%' },
      { label: 'Chamber Mass', value: '41.2 g' },
      { label: 'Peak Isolation', value: '-44 dB' },
    ],
    sections: [
      {
        heading: 'The hidden flaw in studio headphones',
        body: 'Traditional closed-back enclosures pack earcups with open-cell polyurethane foam to absorb rearward wave energy. It works on day one—and quietly deteriorates by year four, shifting frequency response by up to 3.5 dB as the foam compresses.',
      },
      {
        heading: 'Milling silence into solid aluminum',
        body: 'For MONOLITH-01 we approached the earcup like a gun suppressor and an optical lens barrel simultaneously. Behind the 50mm planar diaphragm sit 19 CNC-milled Helmholtz micro-cavities tuned to distinct resonant modes between 180 Hz and 6.4 kHz.',
      },
      {
        heading: 'Measurable permanence',
        body: 'After 500 hours of thermal humidity cycling in our Zurich lab, frequency curves stayed within ±0.2 dB of day-zero calibration. Every pair ships with the raw impulse measurement recorded right before serial laser etching.',
      },
    ],
  },
  {
    id: 'thermal-silence-core-x',
    issue: 'ISSUE 03',
    date: 'SEP 2026',
    readTime: '5 MIN READ',
    tag: 'THERMALS',
    title: '140 Watts at 14 Decibels: Designing the 5.5-Liter CORE-X Monolith',
    excerpt:
      'Eliminating whine, turbulence, and desktop bulk by turning the entire extruded chassis into a vertical convection chimney.',
    image:
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1400&q=85',
    author: 'Kenji Sato',
    role: 'Thermal Systems Lead',
    relatedSlug: 'core-x-compute-node',
    metrics: [
      { label: 'Idle Noise', value: '14 dBA' },
      { label: 'Sustained TDP', value: '140 W' },
      { label: 'Volume', value: '5.5 L' },
    ],
    sections: [
      {
        heading: 'Acoustic pitch matters more than decibels',
        body: 'A whisper-quiet 30 dBA laptop running a tiny 40 mm fan at 6,000 RPM sounds far more exhausting than a slow 140 mm turbine moving double the air at sub-400 Hz pitch. Our goal with CORE-X was zero audible high-frequency whine during studio microphone sessions.',
      },
      {
        heading: 'Stack-effect vertical geometry',
        body: 'Cool air enters silently around a 360° chamfered base shadow gap, sweeps up across copper vapor-chamber fins coupled directly to the billet wall, and exhausts unimpeded through the top grille. No elbows, no dead eddy pockets.',
      },
      {
        heading: 'Tool-less serviceability',
        body: 'Sliding a single anodized thumb-latch releases the outer sleeve, exposing two PCIe Gen5 NVMe slots and magnetic intake meshes that rinse clean under water in ten seconds.',
      },
    ],
  },
  {
    id: 'solid-state-gan-iv-architecture',
    issue: 'ISSUE 02',
    date: 'JUL 2026',
    readTime: '4 MIN READ',
    tag: 'POWER',
    title: 'Why We Put a Live Wattage Oscilloscope on a Desk Charger',
    excerpt:
      'Gallium Nitride Gen-IV efficiency lets CELL-240 sustain 240W cold—and the flush amber OLED rail eliminates cable guesswork forever.',
    image:
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1400&q=85',
    author: 'Elena Richter',
    role: 'Power Electronics Director',
    relatedSlug: 'cell-240-gan-hub',
    metrics: [
      { label: 'Efficiency', value: '95.4%' },
      { label: 'Peak Core', value: '38 °C' },
      { label: 'Poll Rate', value: '50 ms' },
    ],
    sections: [
      {
        heading: 'Invisible power is broken UX',
        body: 'USB-C promised one cable for everything, yet left engineers guessing whether a cable is delivering 15W fallback or 140W EPR. A hairline monochrome OLED readout removes friction instantly—glance down, verify handshake, keep working.',
      },
      {
        heading: 'Ribbed chassis over potted plastic',
        body: 'Most travel chargers trap heat inside glued polycarbonate bricks that throttle after twenty minutes. CELL-240 bonds GaN-IV switching FETs directly to CNC aluminum cooling fins with graphene pads, sustaining continuous full load without thermal foldback.',
      },
    ],
  },
  {
    id: 'design-for-disassembly-charter',
    issue: 'ISSUE 01',
    date: 'MAY 2026',
    readTime: '7 MIN READ',
    tag: 'MANIFESTO',
    title: 'Changelog 2026: Our Zero-Glue Repairability Charter',
    excerpt:
      'Luxury hardware should age like cast iron and Leica brass—not end up in e-waste when a single lithium cell hits 800 cycles.',
    image:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1400&q=85',
    author: 'VALENCE Industrial Lab',
    role: 'Series 04 Publication',
    relatedSlug: 'slate-75-keyboard',
    metrics: [
      { label: 'Fastener', value: 'Torx-T6' },
      { label: 'Glue Seams', value: '0' },
      { label: 'Spare Life', value: '10 yrs' },
    ],
    sections: [
      {
        heading: 'Thinness is an excuse for disposability',
        body: 'Over the past decade, adhesive-sealed enclosures normalized throwing away $1,000 instruments over a $19 worn battery or scuffed cushion. We reject sealed planned obsolescence outright.',
      },
      {
        heading: 'One driver, full access',
        body: 'Every Series 04 product uses captive stainless Torx-T6 fasteners and keyed ribbon connectors. Pads, switches, batteries, NVMe blades, and light seals are stocked as modular parts for ten years after production ends.',
      },
      {
        heading: 'Calibrated software minimalism',
        body: 'Hardware should outlive cloud servers. Our devices expose local WebHID and USB-C telemetry with zero mandatory accounts, zero telemetry tracking, and offline firmware images signed permanently.',
      },
    ],
  },
];
