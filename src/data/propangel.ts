export interface PropertyFact {
  label: string;
  value: string;
}

export interface PropertyHighlightGroup {
  title: string;
  items: string[];
}

export interface PropertyItem {
  slug: string;
  name: string;
  short?: string;
  type: "Residential" | "Commercial";
  statusBadge: string;
  location: string;
  image: string;
  tagline: string;
  summary: string;
  metaStrip: string;
  priceLabel: string;
  facts: PropertyFact[];
  overview: string[];
  amenities: string[];
  highlights?: PropertyHighlightGroup[];
  connectivity?: PropertyHighlightGroup[];
  gallery: string[];
  address?: string;
  mapEmbed?: string;
  note?: string;
  detail: boolean;
  enquireUrl: string;
}

export const BRAND = {
  name: "PropAngel",
  legalLine: "Real Estate Agency in Mira Road",
  rera: "A51700042696",
  founder: "Pardeep Madhyani",
  phoneDisplay: "+91 84510 11999",
  phoneHref: "tel:+918451011999",
  whatsappNumber: "918451011999",
  email: "propangel@gmail.com",
  address:
    "Office no. 204, Wing T2, JP North Imperia, Vinay Nagar Rd, Kashimira, Mira Road East, Thane, Mira Bhayandar, Maharashtra 401107",
  addressShort: "Office 204, Wing T2, JP North Imperia, Mira Road East",
  mapsLink: "https://maps.app.goo.gl/wigyHgmYUfSCW9Mq8",
  mapEmbed:
    "https://maps.google.com/maps?q=Prop%20Angel%20Imperia%2C%20Office%20no.%20204%2C%20Wing%20T2%2C%20JP%20North%20Rd%2C%20Vinay%20Nagar%2C%20Mira%20Road%20East%2C%20Thane%2C%20Maharashtra%20401107&t=m&z=14&output=embed&iwloc=near",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/prop_angel/" },
    { label: "Facebook", href: "https://www.facebook.com/propangelproperty/" },
  ],
};

export const whatsappUrl = (message: string) =>
  `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const DEFAULT_WHATSAPP_MSG =
  "Hi PropAngel Real Estate, I am interested in a property.";

export const STATS = [
  {
    value: 15,
    suffix: "+",
    label: "Years of expertise",
    format: false,
  },
  {
    value: 3200,
    suffix: "+",
    label: "Broker network",
    format: true,
  },
  {
    value: 150,
    suffix: "+",
    label: "Happy clients",
    format: false,
  },
  {
    value: 100,
    suffix: "%",
    label: "RERA compliant",
    format: false,
  },
];

export const CORRIDORS = [
  "Mira Road",
  "Bhayandar",
  "Andheri",
  "Thane",
  "Navi Mumbai",
  "South Mumbai",
];

export const SERVICES = [
  {
    num: "01",
    title: "Buy Property",
    text: "Verified homes and commercial spaces matched to your budget, location, and timeline.",
    image: "/images/editorial/about-clients.jpg",
  },
  {
    num: "02",
    title: "Sell Property",
    text: "Realistic pricing, qualified buyer visits, and complete paperwork through closing.",
    image: "/images/properties/sunteck-1.jpg",
  },
  {
    num: "03",
    title: "Rent Property",
    text: "Screened rental apartments and commercial units for families and working professionals.",
    image: "/images/editorial/why-oversight.jpg",
  },
  {
    num: "04",
    title: "Investment Guidance",
    text: "Clear yield and appreciation numbers across high-growth Mumbai corridors.",
    image: "/images/editorial/why-reach.jpg",
  },
];

export const WHY_DIFFERENT = [
  {
    title: "Every client gets direct senior attention",
    text: "First-time buyers and repeat investors receive the same candid pricing advice, site walkthroughs, and founder oversight through closing.",
  },
  {
    title: "3,200+ broker network across Mumbai",
    text: "Broad inventory access and direct co-broking across Mira Road, Thane, Andheri, Navi Mumbai, and South Mumbai shorten search and sale timelines.",
  },
  {
    title: "MahaRERA registered (A51700042696)",
    text: "We verify RERA filings, title documents, and builder timelines before recommending a project. No verbal promises without paperwork.",
  },
  {
    title: "Written fee structure upfront",
    text: "Brokerage terms are documented in writing before you commit. No last-minute markups or hidden charges.",
  },
];

export const FULL_SERVICE_CHECKLIST = [
  "Buy residential apartments across Mira Road and Mumbai",
  "Commercial offices and retail units for business or yield",
  "Resale pricing and buyer-matching for owners",
  "Rental advisory for families and corporate tenants",
  "Access to RERA-approved new launches",
  "MahaRERA project and title verification",
  "Home loan coordination and registration paperwork",
  "Portfolio comparison across Mumbai corridors",
  "Free property valuation for sellers",
  "On-ground support from first site visit to possession",
];

export const MUMBAI_MARKET_REASONS = [
  {
    title: "Consistent long-term appreciation",
    text: "Mumbai residential values have historically appreciated 8–12% annually across infrastructure-backed corridors.",
  },
  {
    title: "Steady rental demand",
    text: "Strong working-population inflow keeps residential and compact commercial occupancy resilient.",
  },
  {
    title: "Metro & highway connectivity",
    text: "Metro Line 9, Western Express Highway upgrades, and Ghodbunder links cut commute times from Mira Road.",
  },
  {
    title: "RERA buyer protection",
    text: "Escrow rules and public MahaRERA disclosures make project delivery timelines far easier to track.",
  },
  {
    title: "Integrated townships",
    text: "Newer developments combine schools, healthcare, retail, and green open spaces inside single gated layouts.",
  },
  {
    title: "Employment hub resilience",
    text: "Mumbai remains India's primary financial and commercial anchor, sustaining end-user housing demand.",
  },
];

export const COMPARISON_ROWS = [
  {
    title: "Verified MahaRERA registration",
    text: "PropAngel operates openly under MahaRERA number A51700042696, verifiable on the state RERA portal at any time.",
  },
  {
    title: "Real citywide reach",
    text: "Single-office brokers miss off-market units. Our 3,200+ broker network surfaces matching inventory faster for both buyers and sellers.",
  },
  {
    title: "Founder-level accountability",
    text: "Founder Pardeep Madhyani stays involved in negotiations, documentation checks, and major client handovers.",
  },
  {
    title: "Full transaction coverage",
    text: "Buying, selling, renting, home loan coordination, legal paperwork, and free valuation handled under one team.",
  },
  {
    title: "Documented fees",
    text: "Every brokerage percentage is confirmed in writing before site visits or token payments.",
  },
  {
    title: "Active local presence",
    text: "Headquartered at JP North Imperia in Mira Road East, with active coverage across Bhayandar, Andheri, Thane, Navi Mumbai, and South Mumbai.",
  },
];

export const PROPERTIES: PropertyItem[] = [
  {
    slug: "jp-infra-endgame", name: "JP Infra Endgame", type: "Residential", statusBadge: "Residential",
    location: "Mira Road East", image: "/images/properties/jp-infra-endgame-1.jpg",
    tagline: "JP Infra Endgame", summary: "JP Infra Endgame — verified listing by PropAngel. Enquire for configurations, pricing and site visit.",
    metaStrip: "Mira Road East", priceLabel: "Enquire",
    facts: [{ label: "Location", value: "Mira Road East" }, { label: "Category", value: "Residential" }],
    overview: ["JP Infra Endgame is listed with PropAngel in Mira Road East. Contact us for the latest configurations, pricing, availability and a guided site visit."],
    amenities: [], gallery: ["/images/properties/jp-infra-endgame-1.jpg", "/images/properties/jp-infra-endgame-2.jpg", "/images/properties/jp-infra-endgame-3.jpg"], detail: true,
    enquireUrl: whatsappUrl("Hi PropAngel, I am interested in JP Infra Endgame. Please share more details."),
  },
  {
    slug: "sunteck", name: "SUNTECK Sky Park", type: "Residential", statusBadge: "Residential",
    location: "Mira Road", image: "/images/properties/sunteck-1.jpg",
    tagline: "SUNTECK Sky Park", summary: "SUNTECK Sky Park — verified listing by PropAngel. Enquire for configurations, pricing and site visit.",
    metaStrip: "Mira Road", priceLabel: "Enquire",
    facts: [{ label: "Location", value: "Mira Road" }, { label: "Category", value: "Residential" }],
    overview: ["SUNTECK Sky Park is listed with PropAngel in Mira Road. Contact us for the latest configurations, pricing, availability and a guided site visit."],
    amenities: [], gallery: ["/images/properties/sunteck-1.jpg", "/images/properties/sunteck-2.jpg", "/images/properties/sunteck-3.jpg"], detail: true,
    enquireUrl: whatsappUrl("Hi PropAngel, I am interested in SUNTECK Sky Park. Please share more details."),
  },
  {
    slug: "kalpataru", name: "KALPATARU Srishti Namaah", type: "Residential", statusBadge: "Residential",
    location: "Mira Road East", image: "/images/properties/kalpataru-1.jpg",
    tagline: "KALPATARU Srishti Namaah", summary: "KALPATARU Srishti Namaah — verified listing by PropAngel. Enquire for configurations, pricing and site visit.",
    metaStrip: "Mira Road East", priceLabel: "Enquire",
    facts: [{ label: "Location", value: "Mira Road East" }, { label: "Category", value: "Residential" }],
    overview: ["KALPATARU Srishti Namaah is listed with PropAngel in Mira Road East. Contact us for the latest configurations, pricing, availability and a guided site visit."],
    amenities: [], gallery: ["/images/properties/kalpataru-1.jpg", "/images/properties/kalpataru-2.jpg", "/images/properties/kalpataru-3.jpg"], detail: true,
    enquireUrl: whatsappUrl("Hi PropAngel, I am interested in KALPATARU Srishti Namaah. Please share more details."),
  },
  {
    slug: "hiraco", name: "HIRRACO Forest Vista", type: "Residential", statusBadge: "Residential",
    location: "Mira Road", image: "/images/properties/hiraco-1.jpg",
    tagline: "HIRRACO Forest Vista", summary: "HIRRACO Forest Vista — verified listing by PropAngel. Enquire for configurations, pricing and site visit.",
    metaStrip: "Mira Road", priceLabel: "Enquire",
    facts: [{ label: "Location", value: "Mira Road" }, { label: "Category", value: "Residential" }],
    overview: ["HIRRACO Forest Vista is listed with PropAngel in Mira Road. Contact us for the latest configurations, pricing, availability and a guided site visit."],
    amenities: [], gallery: ["/images/properties/hiraco-1.jpg", "/images/properties/hiraco-2.jpg", "/images/properties/hiraco-3.jpg"], detail: true,
    enquireUrl: whatsappUrl("Hi PropAngel, I am interested in HIRRACO Forest Vista. Please share more details."),
  },
  {
    slug: "srkg", name: "SRKG — Shree Ram Krishna Garden", type: "Residential", statusBadge: "Residential",
    location: "Mira Road", image: "/images/properties/srkg-1.jpg",
    tagline: "SRKG — Shree Ram Krishna Garden", summary: "SRKG — Shree Ram Krishna Garden — verified listing by PropAngel. Enquire for configurations, pricing and site visit.",
    metaStrip: "Mira Road", priceLabel: "Enquire",
    facts: [{ label: "Location", value: "Mira Road" }, { label: "Category", value: "Residential" }],
    overview: ["SRKG — Shree Ram Krishna Garden is listed with PropAngel in Mira Road. Contact us for the latest configurations, pricing, availability and a guided site visit."],
    amenities: [], gallery: ["/images/properties/srkg-1.jpg", "/images/properties/srkg-2.jpg", "/images/properties/srkg-3.jpg"], detail: true,
    enquireUrl: whatsappUrl("Hi PropAngel, I am interested in SRKG — Shree Ram Krishna Garden. Please share more details."),
  },
  {
    slug: "sanghvi", name: "SANGHVI Skygreens", type: "Residential", statusBadge: "Residential",
    location: "Mira Road", image: "/images/properties/sanghvi-1.jpg",
    tagline: "SANGHVI Skygreens", summary: "SANGHVI Skygreens — verified listing by PropAngel. Enquire for configurations, pricing and site visit.",
    metaStrip: "Mira Road", priceLabel: "Enquire",
    facts: [{ label: "Location", value: "Mira Road" }, { label: "Category", value: "Residential" }],
    overview: ["SANGHVI Skygreens is listed with PropAngel in Mira Road. Contact us for the latest configurations, pricing, availability and a guided site visit."],
    amenities: [], gallery: ["/images/properties/sanghvi-1.jpg", "/images/properties/sanghvi-2.jpg", "/images/properties/sanghvi-3.jpg"], detail: true,
    enquireUrl: whatsappUrl("Hi PropAngel, I am interested in SANGHVI Skygreens. Please share more details."),
  },
  {
    slug: "mayfair", name: "MAYFAIR Codename Coral", type: "Residential", statusBadge: "Residential",
    location: "Mira Road", image: "/images/properties/mayfair-1.jpg",
    tagline: "MAYFAIR Codename Coral", summary: "MAYFAIR Codename Coral — verified listing by PropAngel. Enquire for configurations, pricing and site visit.",
    metaStrip: "Mira Road", priceLabel: "Enquire",
    facts: [{ label: "Location", value: "Mira Road" }, { label: "Category", value: "Residential" }],
    overview: ["MAYFAIR Codename Coral is listed with PropAngel in Mira Road. Contact us for the latest configurations, pricing, availability and a guided site visit."],
    amenities: [], gallery: ["/images/properties/mayfair-1.jpg", "/images/properties/mayfair-2.jpg", "/images/properties/mayfair-3.jpg"], detail: true,
    enquireUrl: whatsappUrl("Hi PropAngel, I am interested in MAYFAIR Codename Coral. Please share more details."),
  },
  {
    slug: "umaiya-oasis", name: "UMAYA OSIAS — Umaiya Oasis", type: "Residential", statusBadge: "Residential",
    location: "Mira Road", image: "/images/properties/umaiya-oasis-1.jpg",
    tagline: "UMAYA OSIAS — Umaiya Oasis", summary: "UMAYA OSIAS — Umaiya Oasis — verified listing by PropAngel. Enquire for configurations, pricing and site visit.",
    metaStrip: "Mira Road", priceLabel: "Enquire",
    facts: [{ label: "Location", value: "Mira Road" }, { label: "Category", value: "Residential" }],
    overview: ["UMAYA OSIAS — Umaiya Oasis is listed with PropAngel in Mira Road. Contact us for the latest configurations, pricing, availability and a guided site visit."],
    amenities: [], gallery: ["/images/properties/umaiya-oasis-1.jpg", "/images/properties/umaiya-oasis-2.jpg", "/images/properties/umaiya-oasis-3.jpg"], detail: true,
    enquireUrl: whatsappUrl("Hi PropAngel, I am interested in UMAYA OSIAS — Umaiya Oasis. Please share more details."),
  },
  {
    slug: "walchand", name: "Walchand Parkview", type: "Residential", statusBadge: "Residential",
    location: "Mira Road", image: "/images/properties/walchand-1.jpg",
    tagline: "Walchand Parkview", summary: "Walchand Parkview — verified listing by PropAngel. Enquire for configurations, pricing and site visit.",
    metaStrip: "Mira Road", priceLabel: "Enquire",
    facts: [{ label: "Location", value: "Mira Road" }, { label: "Category", value: "Residential" }],
    overview: ["Walchand Parkview is listed with PropAngel in Mira Road. Contact us for the latest configurations, pricing, availability and a guided site visit."],
    amenities: [], gallery: ["/images/properties/walchand-1.jpg", "/images/properties/walchand-2.jpg", "/images/properties/walchand-3.jpg"], detail: true,
    enquireUrl: whatsappUrl("Hi PropAngel, I am interested in Walchand Parkview. Please share more details."),
  },
  {
    slug: "prestige", name: "Prestige", type: "Residential", statusBadge: "Residential",
    location: "Mira Road", image: "/images/properties/prestige-1.jpg",
    tagline: "Prestige", summary: "Prestige — verified listing by PropAngel. Enquire for configurations, pricing and site visit.",
    metaStrip: "Mira Road", priceLabel: "Enquire",
    facts: [{ label: "Location", value: "Mira Road" }, { label: "Category", value: "Residential" }],
    overview: ["Prestige is listed with PropAngel in Mira Road. Contact us for the latest configurations, pricing, availability and a guided site visit."],
    amenities: [], gallery: ["/images/properties/prestige-1.jpg"], detail: true,
    enquireUrl: whatsappUrl("Hi PropAngel, I am interested in Prestige. Please share more details."),
  }
];

export const ENQUIRY_LOOKING_TO = [
  "Buy a property",
  "Sell a property",
  "Rent a property",
  "Investment guidance",
  "Commercial space",
  "Home loan & documentation",
  "Free property valuation",
];
