export type Service = {
  slug: string;
  title: string;
  navLabel: string;
  eventType: string;
  summary: string;
  introduction: string;
  categories: string[];
  imageKey: "wedding" | "corporate" | "decoration" | "family" | "car" | "florals";
};

function readOrigin(value: string | undefined) {
  if (!value) return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.origin : "";
  } catch {
    return "";
  }
}

export const siteConfig = {
  name: "Shri Vighnaharta Events",
  tagline: "Turning Moments Into Memories.",
  supportingTagline: "Thoughtfully Designed. Beautifully Celebrated.",
  phoneDisplay: "+91 9529360739",
  phoneHref: "tel:+919529360739",
  whatsappNumber: "919529360739",
  address: null as string | null,
  email: null as string | null,
  socialLinks: [] as { label: string; href: string }[],
  instagramPhotos: [] as { src: string; alt: string }[],
  origin: readOrigin(import.meta.env.VITE_SITE_URL),
  mapEmbedUrl: null as string | null,
  googleBusinessUrl: null as string | null,
  googleWriteReviewUrl: null as string | null,
  reviewsEnabled: import.meta.env.VITE_ENABLE_GOOGLE_REVIEWS === "true",
  analyticsId: import.meta.env.VITE_GA_MEASUREMENT_ID || "",
};

export const faq = [
  [
    "What types of events do you handle?",
    "We offer wedding, corporate and family event styling, venue and car decoration, and floral design for varmala, jewellery and bouquets.",
  ],
  [
    "Can I customise my decoration theme?",
    "Yes. Share your preferred colours, flowers, venue and occasion so we can discuss a design that fits your celebration.",
  ],
  [
    "How early should I enquire?",
    "Get in touch as soon as you have a date or venue in mind so we can discuss availability and the details of your setup.",
  ],
  [
    "Can I share reference photographs?",
    "Yes. You can attach your reference photos in WhatsApp after opening your enquiry.",
  ],
  [
    "How do I request a quotation?",
    "Use the enquiry form or message us with your event date, venue and decoration requirements for a tailored quotation.",
  ],
  [
    "Do you provide car decoration and floral arrangements?",
    "Yes. You can enquire about floral and ribbon styling for cars, wedding varmala, floral jewellery and custom bouquets.",
  ],
] as const;

export const floralEventType = "Varmala, Floral Jewellery and Bouquets";

export const services: Service[] = [
  {
    slug: "wedding-events",
    title: "Wedding Events",
    navLabel: "Wedding Events",
    eventType: "Wedding",
    summary: "Mandaps, floral stages, and thoughtful details for the day you have imagined.",
    introduction:
      "From a welcoming entrance to a beautifully considered mandap, wedding decoration brings the setting together around your celebration.",
    categories: [
      "Maharashtrian wedding setups",
      "Mandap decoration",
      "Floral stages",
      "Wedding entrances",
      "Haldi styling",
      "Mehendi styling",
      "Engagements",
      "Reception decoration",
      "Ceremony seating",
    ],
    imageKey: "wedding",
  },
  {
    slug: "corporate-events",
    title: "Corporate Events",
    navLabel: "Corporate Events",
    eventType: "Corporate Event",
    summary: "Considered stages and event settings for meetings, launches, and gatherings.",
    introduction:
      "Clear layouts, welcoming spaces, and a considered visual identity help a corporate gathering feel composed from arrival to closing.",
    categories: [
      "Meetings",
      "Conferences",
      "Product launches",
      "Award ceremonies",
      "Annual days",
      "Business gatherings",
      "Stage and LED setups",
      "Brand events",
    ],
    imageKey: "corporate",
  },
  {
    slug: "event-decoration",
    title: "Event Setup & Decoration",
    navLabel: "Event Setup & Decoration",
    eventType: "Event Decoration",
    summary: "A thoughtful setting, shaped through flowers, lighting, and the details around it.",
    introduction:
      "The right arrangement can give a familiar room a new feeling. Explore ideas for stages, entrances, backdrops, and lighting.",
    categories: [
      "Stage styling",
      "Floral arrangements",
      "Entrances",
      "Backdrops",
      "Lighting concepts",
      "Themed decoration",
      "Seating layouts",
      "Decorative props",
    ],
    imageKey: "decoration",
  },
  {
    slug: "family-events",
    title: "Family Events",
    navLabel: "Family Events",
    eventType: "Family Event",
    summary: "Warm, personal decoration for milestones shared with family and friends.",
    introduction:
      "From a birthday to a naming ceremony, family celebrations feel special when the setting reflects the people gathered there.",
    categories: [
      "Birthdays",
      "Anniversaries",
      "Baby showers",
      "Naming ceremonies",
      "Housewarming celebrations",
      "Traditional ceremonies",
      "Family gatherings",
      "Private celebrations",
    ],
    imageKey: "family",
  },
  {
    slug: "car-decoration",
    title: "Car Decoration",
    navLabel: "Car Decoration",
    eventType: "Car Decoration",
    summary: "Flower-led and ribbon details for a graceful wedding send-off.",
    introduction:
      "A floral arrangement can carry the celebration from the venue to the journey ahead, with a look chosen around your occasion.",
    categories: [
      "Wedding car flowers",
      "Rose details",
      "Ribbon styling",
      "Bridal car concepts",
      "Custom car decoration",
    ],
    imageKey: "car",
  },
  {
    slug: "varmala-bouquets",
    title: "Varmala, Floral Jewellery & Bouquets",
    navLabel: "Varmala & Floral Jewellery",
    eventType: floralEventType,
    summary: "Wedding garlands, wearable flowers and bouquets styled around your occasion.",
    introduction:
      "Coordinate your wedding varmala, floral jewellery and bouquets with your outfit, ceremony and colour palette. Share your preferred flowers and styles when you enquire.",
    categories: [
      "Traditional varmala",
      "Rose garlands",
      "White floral varmala",
      "Floral earrings, bracelets and hair accessories",
      "Orchid designs",
      "Rose bouquets",
      "Mixed bouquets",
      "Custom arrangements",
    ],
    imageKey: "florals",
  },
];

export const eventTypes = [...services.map(({ eventType }) => eventType), "Other"];

export const budgetOptions = [
  "Below ₹25,000",
  "₹25,000–₹50,000",
  "₹50,000–₹1,00,000",
  "₹1,00,000–₹3,00,000",
  "Above ₹3,00,000",
  "Not Decided",
];

export const mainNavigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Our Events", href: "/our-events" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];
