import type { LucideIcon } from 'lucide-react'
import {
  Wrench,
  Sprout,
  PencilRuler,
  Waves,
  Droplets,
  TreePine,
  Layers,
  Trees,
  Lightbulb,
  CalendarClock,
  ClipboardCheck,
  LayoutGrid,
} from 'lucide-react'

export const COMPANY = {
  name: 'Advanced Sprinkler Repair, Design & Install',
  shortName: 'Advanced Sprinkler',
  tagline: 'Your Satisfaction is Our Guarantee!',
  established: 1981,
  owner: 'Dan Newberg',
  license: 'LI0018237',
  phone: '972-881-3335',
  phoneHref: 'tel:+19728813335',
  email: 'info@advancedsprinklerrepair.com',
  address: {
    street: '4421 County Road 660',
    city: 'Farmersville, TX 75442',
  },
  hours: 'Mon–Fri: 7:00 AM – 6:00 PM · Sat: 8:00 AM – 2:00 PM',
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
}

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
]

export type Service = {
  slug: string
  title: string
  icon: LucideIcon
  short: string
  overview: string
  benefits: string[]
  process: { step: string; detail: string }[]
}

export const SERVICES: Service[] = [
  {
    slug: 'sprinkler-repair',
    title: 'Sprinkler Repair',
    icon: Wrench,
    short:
      'Fast, reliable repair of leaks, broken heads, valves, and controllers for any system.',
    overview:
      'When your irrigation system fails, dry spots, wasted water, and rising bills follow quickly. Our licensed technicians diagnose and repair every brand of sprinkler system — from broken heads and leaking valves to faulty wiring and controller issues — restoring even, efficient coverage to your landscape.',
    benefits: [
      'Repairs for all major sprinkler brands',
      'Leak detection and water-waste correction',
      'Valve, head, and controller replacement',
      'Same-week scheduling on most repairs',
    ],
    process: [
      { step: 'Inspection', detail: 'We test every zone to pinpoint the issue.' },
      { step: 'Diagnosis', detail: 'You get an honest, up-front assessment and quote.' },
      { step: 'Repair', detail: 'We fix the problem with quality replacement parts.' },
      { step: 'Verification', detail: 'We run the system to confirm full coverage.' },
    ],
  },
  {
    slug: 'sprinkler-system-installation',
    title: 'Sprinkler System Installation',
    icon: Sprout,
    short:
      'Custom-designed sprinkler systems engineered for full, efficient coverage.',
    overview:
      'A professionally installed sprinkler system protects your investment and keeps your landscape healthy year-round. We design and install efficient, code-compliant systems tailored to your property size, soil, and plant types — minimizing water waste while maximizing coverage.',
    benefits: [
      'Custom zone design for your property',
      'Water-efficient, code-compliant systems',
      'Smart controller options available',
      'Workmanship backed by warranty',
    ],
    process: [
      { step: 'Site Survey', detail: 'We assess your property, soil, and water pressure.' },
      { step: 'Design', detail: 'We engineer zones for complete, efficient coverage.' },
      { step: 'Installation', detail: 'Clean, professional install with minimal disruption.' },
      { step: 'Walkthrough', detail: 'We teach you how to operate and adjust the system.' },
    ],
  },
  {
    slug: 'irrigation-design',
    title: 'Irrigation Design',
    icon: PencilRuler,
    short:
      'Engineered irrigation plans that conserve water and keep landscapes thriving.',
    overview:
      'Great irrigation starts with great design. We create detailed, water-wise irrigation plans that account for your property layout, plant zones, slope, and local water requirements — ensuring every drop is used efficiently.',
    benefits: [
      'Hydrozone-based planning',
      'Reduced long-term water costs',
      'Designs that meet North Texas codes',
      'Scalable for future landscape changes',
    ],
    process: [
      { step: 'Consultation', detail: 'We learn your goals and property details.' },
      { step: 'Mapping', detail: 'We map zones, pressure, and coverage needs.' },
      { step: 'Plan', detail: 'You receive a clear, detailed irrigation design.' },
      { step: 'Handoff', detail: 'Ready to install or share with your team.' },
    ],
  },
  {
    slug: 'drainage-solutions',
    title: 'Drainage Solutions',
    icon: Waves,
    short:
      'Protect your property from standing water, erosion, and foundation issues.',
    overview:
      'Poor drainage damages lawns, landscaping, and even foundations. We design and install drainage systems that move water away from your home and turf — eliminating standing water, soggy spots, and erosion for good.',
    benefits: [
      'Eliminates standing water and soggy turf',
      'Protects foundations and hardscapes',
      'Custom grading and surface solutions',
      'Durable, low-maintenance systems',
    ],
    process: [
      { step: 'Assessment', detail: 'We identify where and why water collects.' },
      { step: 'Plan', detail: 'We design a drainage solution for your property.' },
      { step: 'Install', detail: 'We build the system to move water effectively.' },
      { step: 'Test', detail: 'We confirm proper flow and drainage.' },
    ],
  },
  {
    slug: 'french-drains',
    title: 'French Drains',
    icon: Droplets,
    short:
      'Subsurface French drains that redirect groundwater away from your property.',
    overview:
      'French drains are one of the most effective ways to manage subsurface water. We install gravel-bedded, perforated-pipe systems that collect and redirect groundwater, keeping your yard and foundation dry through North Texas storms.',
    benefits: [
      'Redirects groundwater efficiently',
      'Prevents foundation and soil damage',
      'Concealed, landscape-friendly install',
      'Long-lasting, durable materials',
    ],
    process: [
      { step: 'Evaluation', detail: 'We assess water flow and problem areas.' },
      { step: 'Excavation', detail: 'We trench and bed the drain correctly.' },
      { step: 'Install', detail: 'Perforated pipe, gravel, and fabric are placed.' },
      { step: 'Restore', detail: 'We restore the surface cleanly.' },
    ],
  },
  {
    slug: 'landscape-design',
    title: 'Landscape Design',
    icon: TreePine,
    short:
      'Beautiful, functional landscape designs tailored to Texas climate and your style.',
    overview:
      'Your landscape is the first thing people see. Our designers create stunning, climate-appropriate landscape plans that balance beauty, function, and low maintenance — built to thrive in North Texas.',
    benefits: [
      'Custom designs for your property and taste',
      'Climate-appropriate plant selection',
      'Curb appeal and added home value',
      'Plans that pair with irrigation and drainage',
    ],
    process: [
      { step: 'Discovery', detail: 'We learn your style, needs, and budget.' },
      { step: 'Concept', detail: 'We present a tailored design concept.' },
      { step: 'Refine', detail: 'We adjust the plan to your feedback.' },
      { step: 'Deliver', detail: 'You get a plan ready to install.' },
    ],
  },
  {
    slug: 'landscape-installation',
    title: 'Landscape Installation',
    icon: Layers,
    short:
      'Expert installation that brings your landscape design to life with precision.',
    overview:
      'We turn designs into reality with meticulous installation — beds, borders, plantings, hardscape, and more. Our crews work cleanly and efficiently to transform your outdoor space.',
    benefits: [
      'Skilled, professional installation crews',
      'Quality plants and materials',
      'Clean, efficient project execution',
      'Results built to last',
    ],
    process: [
      { step: 'Prep', detail: 'We prepare soil, beds, and grading.' },
      { step: 'Build', detail: 'We install plantings and hardscape features.' },
      { step: 'Plant', detail: 'We place healthy, climate-ready plants.' },
      { step: 'Finish', detail: 'We clean up and walk you through care.' },
    ],
  },
  {
    slug: 'sod-installation',
    title: 'Sod Installation',
    icon: LayoutGrid,
    short:
      'Instant, lush lawns with professionally installed, climate-suited sod.',
    overview:
      'Get an instant, healthy lawn with professional sod installation. We prepare the soil, select the right grass for your conditions, and install sod for a seamless, green result.',
    benefits: [
      'Instant green, usable lawn',
      'Proper soil prep for strong roots',
      'Grass varieties suited to North Texas',
      'Even, seamless installation',
    ],
    process: [
      { step: 'Soil Prep', detail: 'We grade and prepare the soil base.' },
      { step: 'Select', detail: 'We choose the right sod for your yard.' },
      { step: 'Install', detail: 'We lay sod tightly for a seamless lawn.' },
      { step: 'Care Plan', detail: 'We provide watering and care guidance.' },
    ],
  },
  {
    slug: 'tree-shrub-installation',
    title: 'Tree & Shrub Installation',
    icon: Trees,
    short:
      'Healthy trees and shrubs, properly placed and planted for lasting growth.',
    overview:
      'Trees and shrubs add structure, shade, and value to your property. We help select the right species and plant them properly to ensure strong, lasting growth.',
    benefits: [
      'Expert plant selection and placement',
      'Proper planting for healthy roots',
      'Adds shade, privacy, and value',
      'Pairs with irrigation for easy care',
    ],
    process: [
      { step: 'Select', detail: 'We choose species suited to your site.' },
      { step: 'Place', detail: 'We position for growth and aesthetics.' },
      { step: 'Plant', detail: 'We plant with proper technique and soil.' },
      { step: 'Guide', detail: 'We share care and watering tips.' },
    ],
  },
  {
    slug: 'outdoor-lighting',
    title: 'Outdoor Lighting',
    icon: Lightbulb,
    short:
      'Landscape and architectural lighting that adds beauty, safety, and value.',
    overview:
      'Extend the enjoyment of your outdoor spaces with professional landscape lighting. We design and install lighting that highlights your home and landscape while improving safety and security.',
    benefits: [
      'Enhances curb appeal at night',
      'Improves safety and security',
      'Energy-efficient LED options',
      'Custom designs for your property',
    ],
    process: [
      { step: 'Design', detail: 'We plan a lighting layout for your home.' },
      { step: 'Select', detail: 'We choose durable, efficient fixtures.' },
      { step: 'Install', detail: 'We install and wire the system cleanly.' },
      { step: 'Adjust', detail: 'We fine-tune the lighting at night.' },
    ],
  },
  {
    slug: 'seasonal-maintenance',
    title: 'Seasonal Maintenance',
    icon: CalendarClock,
    short:
      'Keep your irrigation and landscape healthy year-round with routine care.',
    overview:
      'Protect your investment with seasonal maintenance. We tune systems for the growing season, winterize them before freezes, and keep your landscape healthy all year.',
    benefits: [
      'Spring start-up and summer tuning',
      'Winterization to prevent freeze damage',
      'Early detection of small problems',
      'Lower long-term repair costs',
    ],
    process: [
      { step: 'Inspect', detail: 'We check the full system and landscape.' },
      { step: 'Adjust', detail: 'We tune zones and settings for the season.' },
      { step: 'Service', detail: 'We perform needed maintenance tasks.' },
      { step: 'Report', detail: 'We report any items needing attention.' },
    ],
  },
  {
    slug: 'system-inspections',
    title: 'System Inspections',
    icon: ClipboardCheck,
    short:
      'Thorough irrigation inspections to catch issues before they cost you.',
    overview:
      'Whether you are buying a home or maintaining your system, a professional inspection gives peace of mind. We test every zone and component and provide a clear report of system health.',
    benefits: [
      'Complete zone-by-zone testing',
      'Detailed, honest condition report',
      'Ideal for home buyers and sellers',
      'Identifies water-saving opportunities',
    ],
    process: [
      { step: 'Run Test', detail: 'We activate and observe every zone.' },
      { step: 'Inspect', detail: 'We check heads, valves, and controllers.' },
      { step: 'Document', detail: 'We record findings and recommendations.' },
      { step: 'Review', detail: 'We walk you through the results.' },
    ],
  },
]

export const SERVICE_AREAS = [
  'Farmersville',
  'McKinney',
  'Allen',
  'Plano',
  'Frisco',
  'Prosper',
  'Anna',
  'Melissa',
  'Princeton',
  'Celina',
  'Fairview',
  'Lucas',
]

export const REVIEWS = [
  {
    name: 'Robert M.',
    city: 'McKinney, TX',
    text: 'Excellent service and fair pricing. Dan and his team got our sprinkler system running better than ever.',
  },
  {
    name: 'Sarah L.',
    city: 'Plano, TX',
    text: 'They fixed issues multiple companies couldn\u2019t solve. Honest, knowledgeable, and professional.',
  },
  {
    name: 'James T.',
    city: 'Frisco, TX',
    text: 'Professional team and outstanding results. Our new landscape and irrigation look incredible.',
  },
  {
    name: 'Maria G.',
    city: 'Allen, TX',
    text: 'Highly recommend for sprinkler and drainage work. They solved our standing water problem for good.',
  },
  {
    name: 'David W.',
    city: 'Prosper, TX',
    text: 'Fast response and quality workmanship. The French drain they installed completely fixed our yard.',
  },
  {
    name: 'Karen B.',
    city: 'Farmersville, TX',
    text: 'Locally owned and it shows. They treat your property like their own. Couldn\u2019t be happier.',
  },
]

export const FAQS = [
  {
    q: 'Do you offer free estimates?',
    a: 'Yes. We provide free, no-obligation estimates for sprinkler repair, irrigation, drainage, and landscaping projects throughout North Texas.',
  },
  {
    q: 'How quickly can you schedule service?',
    a: 'We pride ourselves on fast response. Most repairs can be scheduled within the same week, and we offer prompt scheduling for new projects.',
  },
  {
    q: 'Do you repair all sprinkler brands?',
    a: 'Yes. Our licensed technicians service and repair all major sprinkler and irrigation brands and controllers.',
  },
  {
    q: 'Do you install new systems?',
    a: 'Absolutely. We design and install custom, water-efficient sprinkler and irrigation systems tailored to your property.',
  },
  {
    q: 'Do you offer drainage solutions?',
    a: 'Yes. We design and install drainage systems and French drains to eliminate standing water and protect your property.',
  },
  {
    q: 'What areas do you serve?',
    a: 'We serve Farmersville, McKinney, Allen, Plano, Frisco, Prosper, Anna, Melissa, Princeton, Celina, Fairview, Lucas, and surrounding North Texas communities.',
  },
]

export const SERVICE_CATEGORIES = [
  {
    title: 'Landscape Services',
    icon: TreePine,
    items: [
      'Landscape Installation',
      'Stone Borders & Retaining Walls',
      'Outdoor Kitchens',
      'Patios & Walkways',
      'Design Services',
      'Fences',
      'Fire Features',
      'Landscape Lighting',
      'Outdoor Structures',
      'Sod & Artificial Grass',
      'Outdoor Living Spaces',
      'Water Features',
    ],
  },
  {
    title: 'Irrigation Services',
    icon: Droplets,
    items: [
      'New System Installation',
      'Irrigation Repairs',
      'Irrigation Modifications',
      'Water Conservation',
      'System Check',
      'Irrigation Design',
      'Backflow Certification',
      'Copper Systems',
      'Hydraulic Systems',
    ],
  },
  {
    title: 'Drainage & Grading',
    icon: Waves,
    items: [
      'Drainage Solutions',
      'Standing Water Correction',
      'Rough Grading',
      'Final Grading',
      'Site Work',
      'Preparation',
      'Trenches',
      'Excavation',
      'Commercial & Residential',
    ],
  },
]

export const TEAM = [
  {
    name: 'Dan Newberg',
    role: 'Owner, Licensed Irrigator',
    bio: 'Founder and licensed irrigation professional leading every project with decades of hands-on expertise.',
  },
  {
    name: 'Henry Herber',
    role: 'Chief Irrigation Technician',
    bio: 'Lead technician specializing in diagnostics, repairs, and precision system installation.',
  },
  {
    name: 'Angel Ramos',
    role: 'Landscape Foreman',
    bio: 'Oversees landscape installation crews, ensuring clean, high-quality results on every job.',
  },
]

export const TRUST_SIGNALS = [
  { label: 'Established 1981', detail: 'Over four decades of trusted service' },
  { label: 'Licensed Irrigation Professional', detail: `License #${'LI0018237'}` },
  { label: 'Google Reviews', detail: 'Highly rated by local homeowners' },
  { label: 'Yelp Reviews', detail: 'Trusted across North Texas' },
  { label: 'Angi Reviews', detail: 'Verified, top-rated pro' },
  { label: 'BBB Accredited', detail: 'Committed to customer satisfaction' },
]
