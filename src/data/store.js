/**
 * Single Source of Truth for Store Configuration.
 * Update the fields below with the client's exact Google Maps listing details
 * (business name, address, phone, WhatsApp number, opening hours, and sold brands).
 */
export const STORE_CONFIG = {
  brandName: 'APEX MOTO',
  brandSuffix: '& BATTERY',
  fullName: 'Apex Moto & Battery',
  tagline: 'Two-Wheelers · Bike & CPU/UPS Batteries · Brand-Exclusive Workshop',
  shortSummary:
    'Your neighborhood destination for new two-wheelers, genuine bike and CPU/UPS backup batteries, and precision repairs exclusively for the companies we sell.',
  mapsUrl: 'https://maps.app.goo.gl/RphZqhu4wsR15dL86',
  phoneDisplay: '+91 98765 43210',
  phoneHref: '+919876543210',
  whatsappNumber: '919876543210', // Digits only with country code
  email: 'sales@apexmotobattery.example',
  addressLines: [
    'Main Commercial Road, Showroom Block',
    'Two-Wheeler & Express Battery Desk',
    'Open Google Maps below for exact directions',
  ],
  hours: [
    { days: 'Mon – Sat', time: '9:30 AM – 8:00 PM' },
    { days: 'Sunday', time: '10:30 AM – 5:00 PM (Showroom & Battery Desk)' },
  ],
  metrics: [
    { value: '4 Brands', label: 'Authorized Sales & Service' },
    { value: '2W + UPS', label: 'Bike, CPU & Inverter Batteries' },
    { value: '100% OEM', label: 'Genuine Spare Parts Only' },
  ],
};

/**
 * Partner companies sold by the showroom.
 * IMPORTANT: The workshop repair eligibility checker automatically derives
 * accepted brands from this exact list so policy always matches inventory.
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
 * Featured two-wheeler showcase categories and models.
 * Replace names, indicative prices, and specifications with current showroom stock.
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
    categoryLabel: 'Scooters',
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
      { label: 'Engine Displacement', value: '124.8 cc, Air-Cooled, Eco-Injected' },
      { label: 'Max Power', value: '8.4 bhp @ 6,500 rpm' },
      { label: 'Transmission', value: 'Automatic CVT' },
      { label: 'Storage', value: '24 L Under-Seat + Front Glove Pocket' },
      { label: 'Wheel & Brakes', value: '12-inch Alloys, Front Disc / Combi-Brake' },
      { label: 'Battery Unit', value: '12V 4Ah / 5Ah Sealed AGM Scooter Battery' },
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
 * Battery Division lineup covering two-wheelers, desktop CPU/UPS systems, and inverter backups.
 */
export const BATTERY_GROUPS = [
  {
    id: 'two-wheeler',
    label: 'Bike & Scooter Batteries',
    headline: 'Instant electric start, built for Indian summers and stop-go traffic.',
    summary:
      'Sealed VRLA / AGM maintenance-free batteries sized for commuters, scooters, and high-displacement motorcycles. Includes free voltage check and on-spot terminal fitting.',
    specs: [
      { name: '4Ah / 5Ah MF Series', fit: 'Scooters & 100cc–150cc bikes', warranty: '24–48 Months*' },
      { name: '6Ah / 7Ah High-CCA', fit: '160cc–250cc electric-start bikes', warranty: '36–48 Months*' },
      { name: '8Ah / 9Ah AGM Heavy', fit: '300cc+ cruisers & touring models', warranty: '36–48 Months*' },
    ],
    perks: [
      'Free alternator & charging coil check before replacement',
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

/**
 * Authorized workshop service workflow & packages.
 */
export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Brand Check & Intake',
    desc: 'We verify your bike belongs to a partner company we sell, inspect visible wear, and log a digital job checklist.',
  },
  {
    step: '02',
    title: 'Upfront Estimate',
    desc: 'No surprise charges. We share labor, genuine oil, and OEM spare part costs before turning a single wrench.',
  },
  {
    step: '03',
    title: 'Precision Service & Volt Test',
    desc: 'Brand-trained mechanics service engine, brakes, chain, and run a load check on your bike battery and charging unit.',
  },
  {
    step: '04',
    title: 'Road Test & Handover',
    desc: 'Wash, final safety inspection, warranty stamp update, and clear recommendations for your next scheduled interval.',
  },
];

export const SERVICE_PACKAGES = [
  {
    name: 'Periodic General Service',
    turnaround: 'Same Day',
    price: 'From ₹799*',
    includes: 'Engine oil check/replacement, air filter clean, chain slack & lube, brake adjustment, electrical & battery volt test.',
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
    includes: 'Digital CCA load test, rectifier/alternator output check, parasitic drain check, terminal descaling & fitting.',
  },
  {
    name: 'Full Engine & Clutch Overhaul',
    turnaround: '1 – 2 Days',
    price: 'By Inspection',
    includes: 'Genuine OEM gasket/plate replacement, valve clearance tuning, throttle body clean & post-repair compression verification.',
  },
];

/**
 * Store FAQ accordion items.
 */
export const FAQS = [
  {
    q: 'Why do you repair only the two-wheeler brands you sell?',
    a: 'We stock genuine OEM spare parts, dedicated diagnostic cables, and brand-trained technicians specifically for our partner companies. Servicing outside brands often requires non-OEM parts, which compromises reliability and safety—so we focus strictly on delivering dealership-grade work for the brands we represent.',
  },
  {
    q: 'Do you keep batteries for desktop CPU UPS systems as well as motorcycles?',
    a: 'Yes. Along with sealed maintenance-free batteries for motorcycles and scooters, we stock 12V SMF batteries for computer CPU UPS units, Wi-Fi routers, billing machines, CCTV systems, and home inverters.',
  },
  {
    q: 'Can I exchange my old bike or UPS battery for a discount?',
    a: 'Yes. Bring in your old dead or weak lead-acid battery when purchasing a replacement to receive an instant scrap buyback value deducted from your bill.',
  },
  {
    q: 'Do I need an appointment for periodic servicing or a battery check?',
    a: 'Walk-ins are welcome during store hours for battery voltage checks and express care. Booking a service slot via phone or WhatsApp helps guarantee same-day completion for full periodic servicing.',
  },
  {
    q: 'How can I verify pricing, offers, and exact stock availability?',
    a: 'Prices shown on this showcase site are indicative. Tap Call, WhatsApp, or Open in Google Maps to check today’s ex-showroom pricing, finance options, and ready-delivery colors.',
  },
];
