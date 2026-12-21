import { IMAGES } from "./images";

/** Single source of truth for business facts — safe to edit without touching components. */
export const BUSINESS = {
  name: "Unique Interiors",
  phoneDisplay: "+91 90434 21630",
  phoneHref: "tel:+919043421630",
  whatsapp: "https://wa.me/919043421630",
  address:
    "Irudhayam Complex, Railway Station Road, Mendonsa Colony, Dindigul, Tamil Nadu 624005",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(
      "Unique Interiors, Irudhayam Complex, Railway Station Road, Mendonsa Colony, Dindigul, Tamil Nadu 624005"
    ),
  googleReviews:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "Unique Interiors, Irudhayam Complex, Railway Station Road, Mendonsa Colony, Dindigul, Tamil Nadu 624005"
    ),
  rating: "5.0",
  reviews: 21,
  hours: "Open · Closes at 7:00 PM",
} as const;

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
] as const;

/* ---------------------------------- Services --------------------------------- */

export type Service = { title: string; desc: string; img: string };

export const SERVICES: Service[] = [
  {
    title: "Residential Interiors",
    desc: "Full-home make-overs planned around the way you live — from floor plans and palettes to the last cushion.",
    img: IMAGES.serviceResidential,
  },
  {
    title: "Modular Kitchens",
    desc: "Storage-smart, workflow-first kitchens in premium finishes that stay beautiful under daily use.",
    img: IMAGES.serviceKitchens,
  },
  {
    title: "Bedroom Interiors",
    desc: "Calm, private retreats with layered lighting, hidden storage and textures that feel quietly expensive.",
    img: IMAGES.serviceBedrooms,
  },
  {
    title: "Living Room Designs",
    desc: "The heart of the home, composed with balance — proportion, palette and furniture that work as one.",
    img: IMAGES.serviceLiving,
  },
  {
    title: "Commercial Interiors",
    desc: "Shops, boutiques and studios designed to make a first impression and keep customers coming back.",
    img: IMAGES.serviceCommercial,
  },
  {
    title: "Office Interiors",
    desc: "Productive workspaces with character — layout, light and materials tuned to your team and your brand.",
    img: IMAGES.serviceOffices,
  },
  {
    title: "Salon & Retail Interiors",
    desc: "Signature salons and retail spaces where every mirror, shelf and light is placed on purpose.",
    img: IMAGES.serviceSalons,
  },
  {
    title: "False Ceiling & Lighting",
    desc: "Sculpted ceilings and layered mood lighting that change how a room feels after the sun goes down.",
    img: IMAGES.serviceCeiling,
  },
];

/* --------------------------------- Projects ---------------------------------- */

export type ProjectCategory = "Residential" | "Kitchens" | "Commercial" | "Bedrooms";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  blurb: string;
  img: string;
  aspect: string;
};

export const PROJECT_FILTERS = [
  "All Projects",
  "Residential",
  "Kitchens",
  "Commercial",
  "Bedrooms",
] as const;

export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export const PROJECTS: Project[] = [
  {
    id: "mendonsa",
    title: "Fluted TV Feature Wall",
    category: "Residential",
    location: "Mendonsa Colony, Dindigul",
    blurb:
      "A warm, backlit feature wall with vertical timber slats, a clean media console and carefully layered ambient lighting.",
    img: IMAGES.prMendonsa,
    aspect: "aspect-[4/5]",
  },
  {
    id: "goldleaf",
    title: "Green Arch Salon Studio",
    category: "Commercial",
    location: "Railway Station Road, Dindigul",
    blurb:
      "A fresh salon interior with illuminated arches, ribbed green panelling and a sculptural geometric feature wall.",
    img: IMAGES.prGoldleaf,
    aspect: "aspect-[3/4]",
  },
  {
    id: "sage-oak",
    title: "Sage Wardrobe Suite",
    category: "Kitchens",
    location: "Dindigul, Tamil Nadu",
    blurb:
      "A streamlined full-height wardrobe with a muted sage finish and minimal dark hardware.",
    img: IMAGES.prSageOak,
    aspect: "aspect-square",
  },
  {
    id: "cedar",
    title: "Warm Wood TV Unit",
    category: "Bedrooms",
    location: "Dindigul, Tamil Nadu",
    blurb:
      "A custom timber media unit with warm integrated lighting and practical built-in storage.",
    img: IMAGES.prCedar,
    aspect: "aspect-[4/5]",
  },
  {
    id: "emerald",
    title: "Marble Media Wall",
    category: "Residential",
    location: "Dindigul, Tamil Nadu",
    blurb:
      "A dramatic marble-look TV backdrop framed by vertical wood detailing and a low floating console.",
    img: IMAGES.prEmerald,
    aspect: "aspect-[3/4]",
  },
  {
    id: "railway",
    title: "Sona Bridal Studio",
    category: "Commercial",
    location: "Railway Station Road, Dindigul",
    blurb:
      "A distinctive bridal studio setting with a blush-pink palette, floral framing and coordinated display storage.",
    img: IMAGES.prRailway,
    aspect: "aspect-[4/3]",
  },
  {
    id: "ivory",
    title: "Minimal White TV Console",
    category: "Kitchens",
    location: "Dindigul, Tamil Nadu",
    blurb:
      "A clean, understated TV wall with a soft illuminated frame and a crisp white floating console.",
    img: IMAGES.prIvory,
    aspect: "aspect-[4/5]",
  },
  {
    id: "moonlit",
    title: "Illuminated TV Feature",
    category: "Bedrooms",
    location: "Dindigul, Tamil Nadu",
    blurb:
      "A statement media wall combining warm timber battens, concealed LED lighting and a minimalist centre panel.",
    img: IMAGES.prMoonlit,
    aspect: "aspect-[3/4]",
  },
  {
    id: "dusk",
    title: "Contemporary Marble TV Lounge",
    category: "Residential",
    location: "Dindigul, Tamil Nadu",
    blurb:
      "A contemporary living-room feature wall with marble-look surfaces, warm wood accents and a clean display arrangement.",
    img: IMAGES.prDusk,
    aspect: "aspect-square",
  },
];

/* ------------------------------- Testimonials --------------------------------- */

export type Testimonial = { quote: string; tag: string };

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I am extremely happy and satisfied with the interior work done for my shop. The entire work was amazing, beautifully designed, and perfectly executed.",
    tag: "Retail Shop Owner",
  },
  {
    quote:
      "Thank you so much for making our dream salon come true! The interior work was done beautifully, and every detail was finished with great care.",
    tag: "Salon Owner",
  },
  {
    quote:
      "I am extremely satisfied with the work done by Unique Interiors. Everything was handled smoothly and professionally. Truly wonderful service.",
    tag: "Client",
  },
];

/* --------------------------------- Why Us ------------------------------------ */

export type WhyItem = { title: string; desc: string };

export const WHY_ITEMS: WhyItem[] = [
  {
    title: "Creative Design Approach",
    desc: "Concepts shaped around your life, your site and your budget — never a copied plan.",
  },
  {
    title: "Quality Materials",
    desc: "Finishes, fabrics and hardware chosen to look better year after year, not just on handover day.",
  },
  {
    title: "Attention to Detail",
    desc: "Joints, edges, the fall of light and the line of shadow — the small things we obsess over.",
  },
  {
    title: "Professional Execution",
    desc: "Disciplined timelines, clean site practice and craftsmen who take pride in every corner.",
  },
  {
    title: "Customer Satisfaction",
    desc: "A five-star culture built on smooth communication from the first call to the final handover.",
  },
];
