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
    image: "/images/interior-living.jpg",
  },
  {
    num: "02",
    title: "Sell Property",
    text: "Realistic pricing, qualified buyer visits, and complete paperwork through closing.",
    image: "/images/suntek.jpg",
  },
  {
    num: "03",
    title: "Rent Property",
    text: "Screened rental apartments and commercial units for families and working professionals.",
    image: "/images/interior-bedroom.jpg",
  },
  {
    num: "04",
    title: "Investment Guidance",
    text: "Clear yield and appreciation numbers across high-growth Mumbai corridors.",
    image: "/images/jp-north.jpg",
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
    slug: "the-palace-gold",
    name: "The Palace Gold",
    short: "The Palace",
    type: "Residential",
    statusBadge: "Residential",
    location: "WEH, Mira Road (E)",
    image: "/images/palace-gold.jpg",
    tagline: "Homes above the skyline",
    summary:
      "High-rise 2, 3 & 4 bed residences off Western Express Highway with clubhouse amenities and open city views.",
    metaStrip: "2, 3 & 4 Bed  ·  WEH, Mira Road (E)",
    priceLabel: "Starting ₹1.15 Cr*",
    facts: [
      { label: "Configuration", value: "2, 3 & 4 Bed Residences" },
      { label: "Starting price", value: "₹1.15 Cr*" },
      { label: "Location", value: "WEH, Mira Road (E)" },
      { label: "Category", value: "Luxury residences" },
    ],
    overview: [
      "The Palace Gold sits directly off the Western Express Highway in Mira Road East, offering spacious 2, 3, and 4 bed layouts built around natural light and cross-ventilation.",
      "Residents have direct access to podium recreational zones, fitness facilities, and quick highway connectivity toward Borivali, Kandivali, and Andheri.",
    ],
    amenities: [
      "Skyline Viewing Deck",
      "Double-Height Entrance Lobby",
      "Landscaped Podium",
      "Fitness Studio",
      "Indoor Lounge",
      "24×7 Security",
    ],
    gallery: [
      "/images/interior-living.jpg",
      "/images/interior-bedroom.jpg",
      "/images/interior-lounge.jpg",
      "/images/villa-pool.jpg",
    ],
    note: "*T&C apply. Artist’s impression.",
    detail: true,
    enquireUrl: whatsappUrl(
      "Hi PropAngel, I am interested in The Palace Gold. Please share more details."
    ),
  },
  {
    slug: "jp-connect",
    name: "JP Connect",
    type: "Commercial",
    statusBadge: "Commercial",
    location: "Vinay Nagar, Mira Road East",
    image: "/images/jp-connect.jpg",
    tagline: "Connect. Grow. Succeed.",
    summary:
      "RERA-registered commercial offices and retail spaces (295–436 sq. ft.) by JP Infra near JP North Barcelona.",
    metaStrip: "295–436 sq. ft.  ·  1.03 Acres",
    priceLabel: "PC1330002502082",
    facts: [
      { label: "Developer", value: "JP Infra" },
      { label: "Typology", value: "Office & retail spaces" },
      { label: "Carpet area", value: "295 – 436 sq. ft." },
      { label: "Land parcel", value: "1.03 Acres" },
      { label: "Launch", value: "January 2026" },
      { label: "Possession", value: "December 2032" },
      { label: "Status", value: "Under Construction" },
      { label: "MahaRERA", value: "PC1330002502082" },
    ],
    overview: [
      "JP Connect Mira Road is a RERA-registered commercial development by JP Infra in Vinay Nagar, Mira Road East, offering office and retail spaces from 295 to 436 sq. ft. carpet area inside an established residential catchment.",
      "Eligible owners gain access to participating shared meeting rooms and professional workspaces across the JP Connect Network, subject to availability and booking terms.",
    ],
    amenities: [
      "Grand Lobby",
      "CCTV",
      "Elevator",
      "Parking",
      "Power Backup",
      "Water Supply",
      "Fire Safety",
      "Business Centre",
      "Café Zone",
      "Indoor Games",
      "Visitor Lounge",
      "Conference Room",
    ],
    highlights: [
      {
        title: "Market opportunity",
        items: [
          "Rising demand for organised commercial spaces",
          "Shift towards decentralised business hubs",
          "Established residential catchment nearby",
        ],
      },
      {
        title: "Value drivers",
        items: [
          "Early-mover entry pricing",
          "Long-term capital appreciation potential",
          "Steady rental demand prospects",
          "Developed by JP Infra",
        ],
      },
    ],
    connectivity: [
      {
        title: "Connectivity",
        items: [
          "Western Express Highway",
          "Kashigaon Metro Station",
          "NH 48 Highway",
          "Ghodbunder Road",
          "Mira Road Railway Station",
        ],
      },
      {
        title: "Retail & Entertainment",
        items: ["D-Mart", "Thakur Mall", "Rassaz Mall", "Mexus Mall"],
      },
      {
        title: "Educational Institutes",
        items: [
          "Podar International School",
          "Vedant International High School",
          "St. Xavier’s International School",
          "N.L. Dalmia Inst. of Mgmt. Studies & Research",
          "Holy Cross Convent School",
          "Singapore International School",
        ],
      },
      {
        title: "Healthcare",
        items: [
          "Samartha Hospital",
          "Bhaktivedanta Hospitals",
          "Life Care Hospitals",
          "Wockhardt Hospitals",
        ],
      },
      {
        title: "Hotels & Restaurants",
        items: ["GCC Hotel", "Sai Palace Hotel", "Delhi Darbar", "The Boat Club"],
      },
    ],
    gallery: [
      "/images/jp-connect.jpg",
      "/images/interior-lobby.jpg",
      "/images/interior-modern.jpg",
      "/images/interior-lounge.jpg",
    ],
    detail: true,
    enquireUrl: whatsappUrl(
      "Hi PropAngel, I am interested in JP Connect. Please share more details."
    ),
  },
  {
    slug: "kalpataru-srishti",
    name: "Kalpataru Srishti",
    type: "Residential",
    statusBadge: "Ready to Move",
    location: "Poonam Garden, Mira Road East",
    image: "/images/kalpataru-srishti.jpg",
    tagline: "Ready to move, set in 9.36 acres",
    summary:
      "9.36-acre gated community by Kalpataru Group offering ready-to-move 1, 2 & 3 BHK residences with pool and clubhouse.",
    metaStrip: "1, 2 & 3 BHK  ·  394–878 sq. ft.",
    priceLabel: "Ready to Move",
    facts: [
      { label: "Developer", value: "Kalpataru Group" },
      { label: "Configuration", value: "1, 2 & 3 BHK" },
      { label: "Unit sizes", value: "394 – 878 sq. ft." },
      { label: "Land area", value: "9.36 Acres" },
      { label: "Status", value: "Ready to Move" },
      { label: "Community", value: "Gated" },
    ],
    overview: [
      "Kalpataru Srishti is a ready-to-move residential complex by Kalpataru Group in Mira Road East, offering 1, 2 and 3 BHK apartments ranging from 394 to 878 sq. ft. across 9.36 acres.",
      "The gated campus includes a clubhouse, swimming pool, gymnasium, squash court, landscaped gardens, power backup, and 24×7 security near established schools.",
    ],
    amenities: [
      "Yoga / Meditation Area",
      "Fountains",
      "Children’s Play Area",
      "Swimming Pool",
      "Indoor Games",
      "Landscape Garden",
      "Entrance Lobby",
      "Club House",
      "Gym",
      "Squash Court",
      "Power Backup",
      "24×7 Security",
    ],
    gallery: [
      "/images/interior-lounge.jpg",
      "/images/interior-living.jpg",
      "/images/interior-bedroom.jpg",
      "/images/interior-lobby.jpg",
    ],
    address: "Srishti Complex, Mira Road East, Mira Bhayandar, Maharashtra",
    mapEmbed:
      "https://maps.google.com/maps?q=Srishti%20Complex%2C%20Mira%20Road%20East%2C%20Mira%20Bhayandar%2C%20Maharashtra&t=m&z=15&output=embed&iwloc=near",
    detail: true,
    enquireUrl: whatsappUrl(
      "Hi PropAngel, I am interested in Kalpataru Srishti. Please share more details."
    ),
  },
  {
    slug: "jp-north-garden-city",
    name: "JP North Garden City",
    type: "Residential",
    statusBadge: "Residential",
    location: "Kashimira, Mira Road East",
    image: "/images/jp-north.jpg",
    tagline: "Homes amid green environs",
    summary:
      "Integrated township with 1, 2 & 3 BHK towers, 3 clubhouses, theme gardens, school, hospital, and multiplex.",
    metaStrip: "1, 2 & 3 BHK  ·  3 Clubhouses",
    priceLabel: "Township",
    facts: [
      { label: "Configuration", value: "1, 2 & 3 BHK" },
      { label: "Clubhouses", value: "3" },
      { label: "Location", value: "Vinay Nagar Rd, Kashimira" },
      {
        label: "Within the complex",
        value: "School, hospital, multiplex & mall",
      },
    ],
    overview: [
      "Surrounded by landscaped theme parks in Kashimira, Mira Road East, JP North Garden City offers 1, 2 & 3 BHK apartments within an integrated township.",
      "The complex features 3 clubhouses, swimming pools (including dedicated women's pool facilities), gym, yoga studio, mini theatre, school, hospital, and retail mall.",
    ],
    amenities: [
      "Club House",
      "Library",
      "Amphitheatre",
      "Gym",
      "Swimming Pool",
      "Banquet Hall",
      "Creche",
      "Game Room",
      "Mini Theatre",
      "Spa",
      "Yoga Space",
      "Café",
    ],
    gallery: [
      "/images/interior-living.jpg",
      "/images/interior-modern.jpg",
      "/images/interior-lounge.jpg",
      "/images/interior-bedroom.jpg",
    ],
    address:
      "Atria 3A, Vinay Nagar Rd, Kashimira, Mira Road East, Mira Bhayandar, Maharashtra 401107",
    mapEmbed:
      "https://maps.google.com/maps?q=Atria%203A%2C%20Vinay%20Nagar%20Rd%2C%20Kashimira%2C%20Mira%20Road%20East%2C%20Mira%20Bhayandar%2C%20Maharashtra%20401107&t=m&z=15&output=embed&iwloc=near",
    detail: true,
    enquireUrl: whatsappUrl(
      "Hi PropAngel, I am interested in JP North Garden City. Please share more details."
    ),
  },
  {
    slug: "suntek",
    name: "Suntek",
    type: "Residential",
    statusBadge: "Residential",
    location: "Shanti Park, Mira Road",
    image: "/images/suntek.jpg",
    tagline: "Connected urban living in Shanti Park",
    summary:
      "Residential options in Shanti Park close to metro stations, schools, and local retail.",
    metaStrip: "Shanti Park, Mira Road",
    priceLabel: "Enquire",
    facts: [
      { label: "Location", value: "Shanti Park, Mira Road" },
      { label: "Category", value: "Residential" },
    ],
    overview: [],
    amenities: [],
    gallery: [],
    detail: false,
    enquireUrl: whatsappUrl(
      "Hi PropAngel, I am interested in Suntek, Shanti Park. Please share more details."
    ),
  },
  {
    slug: "vihang",
    name: "Vihang",
    type: "Residential",
    statusBadge: "Residential",
    location: "Naya Nagar, Mira Road",
    image: "/images/vihang.jpg",
    tagline: "Apartments in Naya Nagar",
    summary:
      "Modern apartments in Naya Nagar with direct access to Mira Road station and arterial roads.",
    metaStrip: "Naya Nagar, Mira Road",
    priceLabel: "Enquire",
    facts: [
      { label: "Location", value: "Naya Nagar, Mira Road" },
      { label: "Category", value: "Residential" },
    ],
    overview: [],
    amenities: [],
    gallery: [],
    detail: false,
    enquireUrl: whatsappUrl(
      "Hi PropAngel, I am interested in Vihang, Naya Nagar. Please share more details."
    ),
  },
  {
    slug: "mayfair",
    name: "Mayfair",
    type: "Residential",
    statusBadge: "Residential",
    location: "Kanakia Road, Mira Road",
    image: "/images/mayfair.jpg",
    tagline: "Residences along Kanakia Road",
    summary:
      "Residential towers along Kanakia Road combining quiet streets with neighbourhood access.",
    metaStrip: "Kanakia Road, Mira Road",
    priceLabel: "Enquire",
    facts: [
      { label: "Location", value: "Kanakia Road, Mira Road" },
      { label: "Category", value: "Residential" },
    ],
    overview: [],
    amenities: [],
    gallery: [],
    detail: false,
    enquireUrl: whatsappUrl(
      "Hi PropAngel, I am interested in Mayfair, Kanakia Road. Please share more details."
    ),
  },
  {
    slug: "sanghavi",
    name: "Sanghavi",
    type: "Residential",
    statusBadge: "Residential",
    location: "Mira-Bhayandar",
    image: "/images/sanghavi.jpg",
    tagline: "Residences in Mira-Bhayandar",
    summary:
      "RERA-compliant residential units in the Mira-Bhayandar corridor.",
    metaStrip: "Mira-Bhayandar",
    priceLabel: "Enquire",
    facts: [
      { label: "Location", value: "Mira-Bhayandar" },
      { label: "Category", value: "Residential" },
    ],
    overview: [],
    amenities: [],
    gallery: [],
    detail: false,
    enquireUrl: whatsappUrl(
      "Hi PropAngel, I am interested in Sanghavi, Mira-Bhayandar. Please share more details."
    ),
  },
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
