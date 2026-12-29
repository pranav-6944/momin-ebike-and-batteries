/**
 * Single Source of Truth for Store Configuration.
 * Real name, address, and Google Maps link pulled directly from:
 * https://maps.app.goo.gl/RphZqhu4wsR15dL86
 *
 * Update phoneHref / whatsappNumber / partner brands / model prices once confirmed with the owner.
 */
export const STORE_CONFIG = {
  brandName: 'MOMIN E-BIKE',
  brandSuffix: 'AND BATTERIES',
  fullName: 'Momin E-bike and Batteries',
  tagline: 'E-Bikes · Two-Wheelers · Bike & CPU/UPS Batteries · Brand-Exclusive Repairs',
  shortSummary:
    'Electric two-wheelers, bikes, genuine batteries for bikes and desktop CPU/UPS systems, and repairs exclusively for the companies we sell — near Bus Stop, Nighoj.',
  mapsUrl: 'https://maps.app.goo.gl/RphZqhu4wsR15dL86',
  phoneDisplay: 'Not listed online — update in store.js',
  phoneHref: '', // Set e.g. '+919876543210' once owner confirms number
  whatsappNumber: '', // Digits only with country code e.g. '919876543210'
  addressLines: [
    'Nighoj Shirur Road, Parner, Near Bus Stop',
    'Nighoj, Ahmednagar, Maharashtra 414306, India',
    'Plus Code: X75J+XQ Nighoj',
  ],
  hours: [
    { days: 'Opening Time', time: 'Opens 8:00 AM (see Google Maps for live daily status)' },
  ],
  metrics: [
    { value: 'E-Bikes + 2W', label: 'Showroom & Delivery' },
    { value: '2W + CPU/UPS', label: 'Bike & Backup Batteries' },
    { value: '100% OEM', label: 'Sold-Brand Repairs Only' },
  ],
};

/**
 * Partner companies sold by the showroom.
 * IMPORTANT: The workshop repair eligibility checker and enquiry dropdown automatically
 * read from this list so policy always matches inventory.
 */
export const PARTNER_BRANDS = [
  {
    id: 'honda',
    name: 'Honda',
    specialty: 'Commuters & Scooters',
    established: 'Authorized Partner',
  },
  {
    id: 'bajaj',
    name: 'Bajaj',
    specialty: 'Street & Performance',
    established: 'Authorized Partner',
  },
  {
    id: 'tvs',
    name: 'TVS',
    specialty: 'Everyday & Sport',
    established: 'Authorized Partner',
  },
  {
    id: 'yamaha',
    name: 'Yamaha',
    specialty: 'Sport & Urban',
    established: 'Authorized Partner',
  },
];

/**
 * Featured two-wheeler showcase models (indicative catalog — replace with exact stock as needed).
 */
export const BIKES = [
  {
    id: 'commuter-150',
    category: 'commuter',
    categoryLabel: 'Commuter',
    brandId: 'honda',
    brandName: 'Honda',
    name: 'CityLine 150',
    subtitle: 'Refined daily mileage, upright ergonomics, and low upkeep.',
    priceLabel: '₹1,14,000*',
    priceNote: 'Indicative ex-showroom',
    image: './images/bike-commuter.jpg',
    imageAlt: 'Matte graphite black 150cc commuter motorcycle with vermilion red pinstripe tank accent in showroom lighting',
    highlights: ['149.2 cc', '58 km/L est.', 'Front Disc ABS'],
    specs: [
      { label: 'Engine Displacement', value: '149.2 cc, Air-Cooled, Single-Cylinder' },
      { label: 'Max Power', value: '12.9 bhp @ 7,500 rpm' },
      { label: 'Transmission', value: '5-Speed Manual' },
      { label: 'Fuel Efficiency', value: '55 – 60 km/L (typical city/highway)' },
      { label: 'Braking System', value: 'Single-Channel ABS with 240mm Front Disc' },
      { label: 'Battery Unit', value: '12V 4Ah Sealed Maintenance-Free (MF)' },
      { label: 'Workshop Coverage', value: 'Full OEM Service & Spare Parts In-House' },
    ],
  },
  {
    id: 'street-250',
    category: 'sport',
    categoryLabel: 'Sport & Naked',
    brandId: 'bajaj',
    brandName: 'Bajaj',
    name: 'Torque GT 250',
    subtitle: 'Sharp trellis frame agility tuned for spirited city and highway rides.',
    priceLabel: '₹1,78,000*',
    priceNote: 'Indicative ex-showroom',
    image: './images/bike-sport.jpg',
    imageAlt: 'Matte obsidian black 250cc naked streetfighter motorcycle with vermilion red trellis frame on polished showroom concrete',
    highlights: ['249 cc', 'Dual-Ch ABS', 'LED Projector'],
    specs: [
      { label: 'Engine Displacement', value: '249 cc, Oil-Cooled, Fuel-Injected' },
      { label: 'Max Power', value: '24.5 bhp @ 8,750 rpm' },
      { label: 'Transmission', value: '6-Speed with Assist & Slipper Clutch' },
      { label: 'Braking System', value: 'Dual-Channel ABS, 300mm Front Disc' },
      { label: 'Suspension', value: 'USD Front Forks, Preload Monoshock' },
      { label: 'Battery Unit', value: '12V 6Ah High-CCA Sealed MF' },
      { label: 'Workshop Coverage', value: 'Diagnostics, Tuning & OEM Parts In-House' },
    ],
  },
  {
    id: 'urban-125',
    category: 'scooter',
    categoryLabel: 'Scooters / E-Bikes',
    brandId: 'tvs',
    brandName: 'TVS',
    name: 'Alabaster Glide 125',
    subtitle: 'Quiet step-through convenience with generous under-seat storage.',
    priceLabel: '₹92,500*',
    priceNote: 'Indicative ex-showroom',
    image: './images/bike-scooter.jpg',
    imageAlt: 'Pearl alabaster white modern urban scooter with obsidian seat and brushed aluminum trim on studio concrete floor',
    highlights: ['124.8 cc', 'CVT Auto', 'USB Charge'],
    specs: [
      { label: 'Powertrain', value: 'Urban Commuter Platform — Ask In-Store for EV Variants' },
      { label: 'Max Power', value: '8.4 bhp @ 6,500 rpm' },
      { label: 'Transmission', value: 'Automatic CVT' },
      { label: 'Storage', value: '24 L Under-Seat + Front Glove Pocket' },
      { label: 'Wheel & Brakes', value: '12-inch Alloys, Front Disc / Combi-Brake' },
      { label: 'Battery Unit', value: '12V 4Ah / 5Ah Sealed AGM Battery' },
      { label: 'Workshop Coverage', value: 'Full Belt, Roller & OEM Periodic Care' },
    ],
  },
  {
    id: 'cruiser-350',
    category: 'cruiser',
    categoryLabel: 'Cruisers',
    brandId: 'yamaha',
    brandName: 'Yamaha',
    name: 'Brassline 350',
    subtitle: 'Relaxed low-end torque, classic round headlamp, and touring comfort.',
    priceLabel: '₹2,12,000*',
    priceNote: 'Indicative ex-showroom',
    image: './images/bike-cruiser.jpg',
    imageAlt: 'Burnt amber copper 350cc neo-retro cruiser motorcycle with chrome headlamp and stitched dark charcoal leather saddle',
    highlights: ['348 cc', 'Low-End Torque', 'Split Saddle'],
    specs: [
      { label: 'Engine Displacement', value: '348 cc, Long-Stroke Air-Cooled' },
      { label: 'Max Torque', value: '29.5 Nm @ 3,000 rpm' },
      { label: 'Transmission', value: '5-Speed Cruiser Ratio' },
      { label: 'Braking System', value: 'Dual-Channel ABS with Disc Front & Rear' },
      { label: 'Seat Height', value: '790 mm Stitched Dual-Tone Saddle' },
      { label: 'Battery Unit', value: '12V 8Ah Heavy-Duty AGM Battery' },
      { label: 'Workshop Coverage', value: 'Dedicated Bay & Genuine Accessories' },
    ],
  },
];

/**
 * Battery Division lineup covering two-wheelers/e-bikes, desktop CPU/UPS systems, and inverters.
 */
export const BATTERY_GROUPS = [
  {
    id: 'two-wheeler',
    label: 'Bike & E-Bike Batteries',
    headline: 'Instant start and reliable range, built for everyday riding.',
    summary:
      'Sealed VRLA / AGM maintenance-free batteries for motorcycles, scooters, and e-bike replacement packs. Includes free voltage check and on-spot terminal fitting.',
    specs: [
      { name: '4Ah / 5Ah MF Series', fit: 'Scooters & 100cc–150cc bikes', warranty: '24–48 Months*' },
      { name: '6Ah / 7Ah High-CCA', fit: '160cc–250cc electric-start bikes', warranty: '36–48 Months*' },
      { name: 'E-Bike / 8Ah–9Ah Packs', fit: 'Cruisers, touring & e-bike replacements', warranty: 'Check In-Store*' },
    ],
    perks: [
      'Free alternator & charging output check before replacement',
      'Instant buyback discount on your old scrap battery',
      'Clean anti-corrosion terminal grease & fitment',
    ],
  },
  {
    id: 'cpu-ups',
    label: 'CPU & UPS Batteries',
    headline: 'Clean, uninterrupted power for desktop PCs, billing desks, and routers.',
    summary:
      'Compact sealed SMF (Sealed Maintenance-Free) backup batteries engineered for desktop CPU UPS units, CCTV DVRs, POS billing machines, and home offices.',
    specs: [
      { name: '12V 7Ah SMF Unit', fit: '600VA–650VA Desktop CPU UPS', warranty: '12–24 Months*' },
      { name: '12V 9Ah High-Rate', fit: '1kVA Workstations & Billing POS', warranty: '12–24 Months*' },
      { name: '12V 12Ah / 18Ah Rack', fit: 'Extended router, CCTV & server UPS', warranty: '18–24 Months*' },
    ],
    perks: [
      'Zero fumes and spill-proof — safe under desks or indoors',
      'Load-tested with digital meter right at our counter',
      'Bulk replacement support for local shops & offices',
    ],
  },
  {
    id: 'inverter',
    label: 'Inverter & Home Backup',
    headline: 'Steady long-hour backup when grid power drops.',
    summary:
      'Reliable flat-plate and tall-tubular inverter batteries paired with routine distilled-water checks, gravity testing, and warranty registration assistance.',
    specs: [
      { name: '100Ah – 120Ah Flat Plate', fit: 'Compact apartments & shops', warranty: '24–36 Months*' },
      { name: '150Ah Tall Tubular', fit: 'Standard 2–3 BHK homes & offices', warranty: '36–60 Months*' },
      { name: '180Ah – 200Ah Heavy', fit: 'High-load homes & workshops', warranty: '48–60 Months*' },
    ],
    perks: [
      'Load calculation advice to match inverter & backup hours',
      'Serial-number warranty registration handled in-store',
      'Genuine acid/water top-up and gravity health testing',
    ],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Brand Check & Intake',
    desc: 'We verify your bike belongs to a partner company we sell, inspect visible wear, and log a clear job checklist.',
  },
  {
    step: '02',
    title: 'Upfront Estimate',
    desc: 'No surprise charges. We share labor, oil, and genuine spare part costs before turning a single wrench.',
  },
  {
    step: '03',
    title: 'Precision Service & Volt Test',
    desc: 'Trained technicians service brakes, drivetrain, electricals, and run a load test on your battery and charging unit.',
  },
  {
    step: '04',
    title: 'Road Test & Handover',
    desc: 'Final safety inspection, warranty stamp update, and clear recommendations for your next scheduled interval.',
  },
];

export const SERVICE_PACKAGES = [
  {
    name: 'Periodic General Service',
    turnaround: 'Same Day',
    price: 'From ₹799*',
    includes: 'Oil/fluid check, air filter clean, chain/belt adjustment, brake inspection, electrical & battery volt test.',
  },
  {
    name: 'Express Brake & Chain Care',
    turnaround: '2 Hours',
    price: 'From ₹399*',
    includes: 'Front/rear pad or shoe inspection, caliper cleaning, disc check, chain degrease, tension calibration & test ride.',
  },
  {
    name: 'Battery & Charging Diagnostics',
    turnaround: '30 Mins',
    price: '₹149* (Waived on swap)',
    includes: 'Digital load test, charger/alternator output check, parasitic drain check, terminal descaling & fitting.',
  },
  {
    name: 'Full Electrical / Engine Care',
    turnaround: '1 – 2 Days',
    price: 'By Inspection',
    includes: 'Genuine OEM parts replacement, controller/wiring check for e-bikes, tuning & post-repair road verification.',
  },
];

export const FAQS = [
  {
    q: 'Why do you repair only the two-wheeler brands you sell?',
    a: 'We stock genuine OEM spare parts, dedicated diagnostic tools, and trained technicians specifically for our partner companies. Servicing outside brands often requires non-OEM parts, which compromises reliability and safety—so we focus strictly on delivering dependable work for the brands we sell.',
  },
  {
    q: 'Do you keep batteries for desktop CPU UPS systems as well as e-bikes and motorcycles?',
    a: 'Yes. Along with batteries for e-bikes, motorcycles, and scooters, we stock 12V SMF batteries for computer CPU UPS units, Wi-Fi routers, billing machines, CCTV systems, and home inverters.',
  },
  {
    q: 'Can I exchange my old bike or UPS battery for a discount?',
    a: 'Yes. Bring in your old dead or weak lead-acid battery when purchasing a replacement to receive an instant buyback value deducted from your bill.',
  },
  {
    q: 'Where is Momin E-bike and Batteries located?',
    a: 'We are located on Nighoj Shirur Road, Parner, near Bus Stop, Nighoj, Ahmednagar, Maharashtra 414306 (Plus Code: X75J+XQ Nighoj). Use the Open in Google Maps button for turn-by-turn navigation.',
  },
  {
    q: 'How can I verify pricing, offers, and exact stock availability?',
    a: 'Prices shown on this showcase site are indicative. Visit the store or check our Google Maps listing to confirm today’s stock, models, and exact rates.',
  },
];
