import { getAppPortalUrl } from '@/lib/env';

export const SITE_CONTACT = {
  brand: 'CLOX',
  tradingName: 'CLOX Freight Forwarding',
  legalEntity: 'Achieve Global Enterprises Pty Ltd',
  abn: '48 626 269 387',
  phoneDisplay: '+61 452 373 335',
  phoneHref: 'tel:+61452373335',
  email: 'info@clox.com.au',
  emailHref: 'mailto:info@clox.com.au',
  location: 'Melbourne, Victoria, Australia',
  hours: 'Mon – Fri, 8:00 AM – 6:00 PM AEST',
  socials: {
    facebook: 'https://www.facebook.com/profile.php?id=61592014374030',
    instagram: 'https://www.instagram.com/clox.freight.forwarding/',
    linkedin: 'https://www.linkedin.com/company/142899689/',
  },
} as const;

export function getPortalLoginUrl() {
  return getAppPortalUrl();
}

export type VehicleClassItem = {
  id: string;
  name: string;
  badge: string;
  capacity: string;
  bestFor: string;
  image: string;
};

export const VEHICLE_CLASSES: VehicleClassItem[] = [
  {
    id: 'ute',
    name: 'Ute',
    badge: 'Up to 1T',
    capacity: 'Up to 1 tonne · 1–2 pallets',
    bestFor: 'Urgent site deliveries, trade supplies, and metro point-to-point loads.',
    image: '/landing/matching-vehicle-ute.webp',
  },
  {
    id: 'van',
    name: 'Van',
    badge: '1–2T Enclosed',
    capacity: '1–2 tonnes · 2–3 pallets',
    bestFor: 'Weather-protected commercial freight, parts, and metro distribution.',
    image: '/landing/matching-vehicle-van.webp',
  },
  {
    id: 'rigid',
    name: 'Rigid Truck',
    badge: '4–12T Rigid',
    capacity: '4–12 tonnes · 6–14 pallets',
    bestFor: 'Full-load metro and regional palletised freight with tautliner or pan options.',
    image: '/landing/matching-vehicle-rigid.webp',
  },
  {
    id: '4x2-6x2',
    name: '4x2 / 6x2 Truck',
    badge: 'Heavy Rigid',
    capacity: '10–14 tonnes · 10–14 pallets',
    bestFor: 'Industrial deliveries, construction materials, and scheduled warehouse runs.',
    image: '/landing/matching-vehicle-4x2-6x2.webp',
  },
  {
    id: 'articulated',
    name: 'Articulated / Semi',
    badge: '22–24 Pallets',
    capacity: 'Up to 24 tonnes · 22 pallets',
    bestFor: 'Interstate and regional full-truckload linehaul across Australia.',
    image: '/landing/matching-vehicle-articulated.webp',
  },
  {
    id: 'tipper',
    name: 'Tipper',
    badge: 'Bulk & Quarry',
    capacity: '12–32 tonnes bulk payload',
    bestFor: 'Aggregates, grain, soil, quarry products, and civil construction bulk haulage.',
    image: '/landing/matching-vehicle-tipper.webp',
  },
  {
    id: 'flatbed',
    name: 'Flatbed / Drop Deck',
    badge: 'Open Deck',
    capacity: '12–24 tonnes · crane/forklift load',
    bestFor: 'Steel, timber, prefabricated frames, machinery, and side-loaded freight.',
    image: '/landing/matching-vehicle-flatbed.webp',
  },
  {
    id: 'refrigerated',
    name: 'Refrigerated',
    badge: 'Cold Chain',
    capacity: 'Chilled & frozen full loads',
    bestFor: 'Temperature-controlled food, produce, dairy, and pharmaceutical transport.',
    image: '/landing/matching-vehicle-refrigerated.webp',
  },
  {
    id: 'b-double',
    name: 'B-Double',
    badge: 'High-Volume Linehaul',
    capacity: 'Up to 34–36 pallets · 40+ tonnes',
    bestFor: 'High-volume interstate corridors and major distribution centre transfers.',
    image: '/landing/matching-vehicle-b-double.webp',
  },
  {
    id: 'oversize',
    name: 'Oversize / Heavy Haulage',
    badge: 'Low Loader / OSOM',
    capacity: 'Heavy plant & over-dimensional',
    bestFor: 'Earthmoving machinery, mining equipment, and permit-escorted heavy loads.',
    image: '/landing/matching-vehicle-oversize.webp',
  },
];

export const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Enter Details',
    subtitle: 'Declare your load in minutes',
    description:
      'Enter pickup and delivery suburbs, load weight/dimensions, required vehicle class, and schedule. CLOX validates full-load requirements automatically.',
    image: '/landing/journey-enter-details.webp',
  },
  {
    step: '02',
    title: 'Compare & Book',
    subtitle: 'Transparent bids from vetted carriers',
    description:
      'Review side-by-side pricing, vehicle specs, and verified compliance profiles from independent Australian carriers — with zero hidden broker markups.',
    image: '/landing/journey-compare-book.webp',
  },
  {
    step: '03',
    title: 'Move & Track',
    subtitle: 'Live visibility from pickup to drop-off',
    description:
      'Follow milestone updates, live GPS tracking, and automated approaching-arrival notifications across every leg of the trip.',
    image: '/landing/journey-move-track.webp',
  },
  {
    step: '04',
    title: 'Deliver',
    subtitle: 'Digital POD & protected settlement',
    description:
      'Capture Sign-on-Glass Proof of Delivery and cargo photos on arrival, triggering fast, transparent carrier settlement through protected payment rails.',
    image: '/landing/journey-deliver.webp',
  },
] as const;

export type FaqItem = {
  category: string;
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'General',
    question: 'What is CLOX and how does carrier matching work?',
    answer:
      'CLOX is Australia’s digital marketplace and fleet coordination platform for full-load road freight. Corporate senders post their consignment details and required vehicle class, and CLOX matches the load directly with vetted heavy-vehicle operators who submit transparent bids.',
  },
  {
    category: 'General',
    question: 'What freight can I list and which locations does CLOX cover?',
    answer:
      'CLOX is built for full-load commercial freight from Utes (1T) and Vans through Rigid Trucks, Semi-Trailers, Tippers, Flatbeds, Refrigerated units, B-Doubles, and Oversize Heavy Haulage. We are launching with a Victoria (VIC) pilot and expanding across all Australian freight corridors.',
  },
  {
    category: 'Payments',
    question: 'How does Protected Upfront Payment work?',
    answer:
      'When a sender accepts a carrier bid, the agreed inc-GST freight fare is secured upfront via Stripe before dispatch locks. Funds are held safely and settled to the carrier once delivery and digital Proof of Delivery (POD) are confirmed.',
  },
  {
    category: 'Marketplace',
    question: 'Can I compare carrier bids and arrange recurring freight?',
    answer:
      'Yes. You can compare multiple carrier proposals side by side on price, vehicle class, and availability. For regular lanes or contract schedules, CLOX supports repeat bookings and direct fleet coordination.',
  },
  {
    category: 'Compliance',
    question: 'How are carriers and drivers vetted on CLOX?',
    answer:
      'Every carrier undergoes manual Australian business and compliance verification — including ABN checks, vehicle registration, Roadworthy Certificates (RWC), Certificate of Insurance (COI), and driver licence expiry tracking.',
  },
  {
    category: 'Fleet Management',
    question: 'What is included in CLOX Fleet Management?',
    answer:
      'Carriers get a centralised vehicle registry (class, GVM/GCM, RWC/COI expiry alerts), a driver hub with licence tracking and availability scheduling, and fleet analytics covering utilisation, revenue margins, and idle-time monitoring.',
  },
  {
    category: 'Support',
    question: 'How can I speak with the CLOX team?',
    answer:
      'Call us directly on +61 452 373 335 during business hours (Mon–Fri, 8:00 AM – 6:00 PM AEST), email info@clox.com.au, or submit an enquiry through our Contact page and our team will respond within one business day.',
  },
];
