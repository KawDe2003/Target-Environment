export interface ClientContractItem {
  id: string;
  name: string;
  shortName?: string;
  category: "Aviation & Transport" | "Higher Education" | "Healthcare & Hospitals" | "Government & Ministries" | "Industrial & Commercial";
  scope: string;
  location: string;
  staffCount: number;
  logo?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  image?: string;
  startingPrice: string;
  idealFor: string;
  features: string[];
  whatsIncluded: {
    title: string;
    items: string[];
  }[];
  turnaroundTime: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  roleOrLocation: string;
  area: string;
  service: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  category: "Quotations & Scope" | "Booking & Scheduling" | "Eco-Friendly Products" | "Service Coverage" | "Guarantee";
  question: string;
  answer: string;
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  startingPrice: string;
  popular?: boolean;
  frequency: string;
  idealFor: string;
  highlights: string[];
  excluded?: string[];
  ctaText: string;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  category: "Kitchen" | "Bathroom" | "Office" | "Carpet & Upholstery" | "Post-Construction";
  location: string;
  description: string;
  beforeAlt: string;
  afterAlt: string;
  beforeImage: string;
  afterImage: string;
}

export const SITE_CONFIG = {
  legalName: "Target Environmental Services Company (Pvt) Ltd.",
  name: "Target Environmental Services",
  tagline: "Commercial, Industrial & Residential Cleaning Specialists",
  shortName: "Target Services",
  establishedYear: 1999,
  yearsInBusiness: "27+",
  vision: "A cleaner, healthier Sri Lanka, built on trust.",
  mission: "Reliable, eco-safe cleaning delivered by vetted professionals and guaranteed every time.",
  slogan: "A cleaner, healthier Sri Lanka, built on trust.",
  description: "Target Environmental Services Company (Pvt) Ltd. provides professional commercial, hospital, university, and residential cleaning services headquartered at Colombo 14, Sri Lanka. Vetted staff, eco-safe formulations, and guaranteed standards.",
  url: "https://target-env.vercel.app",
  
  // Leadership & Team details
  founder: {
    name: "Mr. Sidath Rathnayake",
    role: "Founder & Managing Director",
    image: "/images/sidath-rathnayake.jpg",
    bio: "Under Mr. Sidath Rathnayake's leadership, Target Environmental Services Company (Pvt) Ltd. has grown to manage 550+ deployed permanent personnel across Sri Lanka's critical national facilities, including Bandaranaike International Airport, government ministries, state hospitals, and national universities.",
  },

  // Pricing transparency notice
  pricingDisclaimer: "All services are custom quoted based on property size, layout, and required scope",
  draftPricingNotice: "All services are custom quoted based on property size, layout, and required scope",

  // Verified Official Contact Details (from Company Letterhead)
  contact: {
    phoneDisplay: "011 436 1614 / 011 436 1615",
    phoneRaw: "+94114361614",
    phoneSecondaryRaw: "+94114361615",
    hasRealPhone: true,
    
    whatsappDisplay: "077 788 8637",
    whatsappNumber: "+94777888637",
    hasRealWhatsApp: true,
    
    email: "target@sltnet.lk",
    emailRaw: "target@sltnet.lk",
    hasRealEmail: true,
    
    fax: "011 239 2180",

    address: "No. 38, Jethawana Road, Grandpass, Colombo 14, Sri Lanka",
    addressDisplay: "No. 38, Jethawana Road, Grandpass, Colombo 14, Sri Lanka",
    city: "Colombo",
    province: "Western Province",
    country: "Sri Lanka",
    postalCode: "01400",
    establishedText: "Established in 1999 • Headquartered at No. 38, Jethawana Road, Grandpass, Colombo 14 with 550+ deployed staff nationwide",
    workingHours: "Monday – Sunday: 7:30 AM – 7:30 PM (24/7 commercial & hospital shifts active)",
    coverageSummary: "Serving Colombo and Greater Colombo within a 30 km radius.",
    emergencyAvailable: true,
  },

  // Social Links
  socials: {
    facebook: "",
    instagram: "",
    linkedin: "",
    tiktok: "",
  },

  // Key Value Propositions
  trustBadges: [
    { label: "Insured Cleaning Team", desc: "Liability coverage for your peace of mind" },
    { label: "Eco-Friendly Products", desc: "Non-toxic, biodegradable, child and pet safe" },
    { label: "Background-Checked Staff", desc: "Vetted, trained, uniformed professionals" },
    { label: "Satisfaction Guaranteed", desc: "Free re-clean within 24h if any area is missed" },
  ],

  // Colombo Local Service Areas
  serviceAreas: [
    { name: "Grandpass & Jethawana (Depot)", postal: "Colombo 14", primary: true },
    { name: "Kotahena", postal: "Colombo 13", primary: true },
    { name: "Pettah & Fort", postal: "Colombo 1 & 11", primary: true },
    { name: "Maradana & Panchikawatte", postal: "Colombo 10", primary: true },
    { name: "Kollupitiya & Bambalapitiya", postal: "Colombo 3 & 4", primary: true },
    { name: "Cinnamon Gardens", postal: "Colombo 7", primary: true },
    { name: "Slave Island & Union Place", postal: "Colombo 2", primary: true },
    { name: "Havelock Town & Kirulapone", postal: "Colombo 5 & 6", primary: true },
    { name: "Wellawatte", postal: "Colombo 6", primary: true },
    { name: "Borella & Dematagoda", postal: "Colombo 8 & 9", primary: true },
    { name: "Hultsdorf & Law Chambers", postal: "Colombo 12", primary: true },
    { name: "Mutwal & Mattakkuliya", postal: "Colombo 15", primary: true },
    { name: "Dehiwala & Mount Lavinia", postal: "Suburbs South", primary: false },
    { name: "Nugegoda & Kohuwala", postal: "Suburbs Southeast", primary: false },
    { name: "Rajagiriya & Nawala", postal: "Suburbs East", primary: false },
    { name: "Battaramulla & Pelawatte", postal: "Administrative Capital", primary: false },
  ],
};

/** Single source of truth for WhatsApp digits across the site. */
export function getCleanWhatsAppNumber(): string {
  return SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, "");
}

/** Build a pre-filled WhatsApp URL using the single configured WhatsApp number. */
export function getWhatsAppUrl(
  message = "Hello Target Environmental Services, our team/property would like to request a quick cleaning quote or enquiry."
): string {
  return `https://wa.me/${getCleanWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
}

/** Build a pre-filled mailto URL using the configured company email. */
export function getEmailUrl(
  subject = "Cleaning Quote / Enquiry — Target Environmental Services",
  body = "Hello Target Environmental Services team,\n\nI would like to request a cleaning quote / enquiry.\n\nName:\nPhone:\nLocation:\nDetails:\n"
): string {
  return `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Official Client Portfolio & Ongoing Major Contracts (Verified from Company Records)
export const VERIFIED_CLIENTS: ClientContractItem[] = [
  {
    id: "airport-aviation",
    name: "Airport & Aviation Services (Sri Lanka)",
    shortName: "Airport & Aviation Services (BIA)",
    category: "Aviation & Transport",
    scope: "Bandaranaike International Airport (BIA) Arrival Terminal",
    location: "Katunayake, Western Province",
    staffCount: 190,
    logo: "/images/clients/airport-aviation.png",
  },
  {
    id: "ministry-public-admin",
    name: "Ministry of Public Administration & Local Government",
    shortName: "Ministry of Public Administration",
    category: "Government & Ministries",
    scope: "National Ministry Headquarters & Administrative Complex",
    location: "Independence Square, Colombo 07",
    staffCount: 40,
    logo: "/images/clients/ministry-public-admin.png",
  },
  {
    id: "department-of-pensions",
    name: "Department of Pensions (Sri Lanka)",
    shortName: "Sri Lanka Pension",
    category: "Government & Ministries",
    scope: "Departmental Headquarters & Pension Operations Complex",
    location: "Maligawatta, Colombo 10",
    staffCount: 25,
    logo: "/images/clients/sri-lanka-pension.png",
  },
  {
    id: "sri-jayewardenepura-hospital",
    name: "Sri Jayewardenepura General Hospital",
    shortName: "SJGH General Hospital",
    category: "Healthcare & Hospitals",
    scope: "Specialized Hospital Grounds & Environmental Maintenance",
    location: "Nugegoda / Sri Jayawardenepura Kotte",
    staffCount: 20,
    logo: "/images/clients/sjgh-hospital.png",
  },
  {
    id: "milco",
    name: "Milco (Pvt) Ltd",
    shortName: "Milco (Pvt) Ltd",
    category: "Industrial & Commercial",
    scope: "Head Office Complex & Food Processing Factory Premises",
    location: "Colombo Head Office & Factory",
    staffCount: 25,
    logo: "/images/clients/milco.png",
  },
  {
    id: "highland",
    name: "Highland Dairy Products",
    shortName: "Highland",
    category: "Industrial & Commercial",
    scope: "Dairy Production Facilities & Islandwide Distribution",
    location: "Colombo & Regional Dairies",
    staffCount: 25,
    logo: "/images/clients/highland.jpg",
  },
  {
    id: "rajarata-university-main",
    name: "Rajarata University of Sri Lanka",
    shortName: "Rajarata University",
    category: "Higher Education",
    scope: "Mihintale Main University Campus & Administrative Facilities",
    location: "Mihintale, North Central Province",
    staffCount: 105,
    logo: "/images/clients/rajarata-university.png",
  },
  {
    id: "rajarata-medicine",
    name: "Rajarata University Faculty of Medicine & Allied Sciences",
    shortName: "Rajarata Medical Faculty",
    category: "Higher Education",
    scope: "Medical Faculty Academic Complex, Laboratories & Lecture Halls",
    location: "Saliyapura, Anuradhapura",
    staffCount: 70,
    logo: "/images/clients/rajarata-university.png",
  },
  {
    id: "south-eastern-university",
    name: "South Eastern University of Sri Lanka",
    shortName: "South Eastern University",
    category: "Higher Education",
    scope: "University Campus Academic & Administrative Blocks",
    location: "Oluvil, Eastern Province",
    staffCount: 72,
    logo: "/images/clients/south-eastern-university.png",
  },
  {
    id: "uva-provincial-council",
    name: "Divisional Hospital Buttala (Uva Provincial Council)",
    shortName: "Buttala Regional Hospital",
    category: "Healthcare & Hospitals",
    scope: "Buttala & Kataragama Regional Hospitals Sanitation & Care",
    location: "Buttala & Kataragama, Uva Province",
    staffCount: 9,
    logo: "/images/clients/buttala-hospital.jpg",
  },
  {
    id: "welisara-hospital",
    name: "National Hospital for Respiratory Diseases / Welisara",
    shortName: "Welisara Hospital",
    category: "Healthcare & Hospitals",
    scope: "Hospital Wards & Healthcare Outpatient Premises Cleaning",
    location: "Welisara, Western Province",
    staffCount: 8,
    logo: "/images/clients/welisara-hospital.png",
  },
  {
    id: "colombo-municipal-council",
    name: "Colombo Municipal Council (CMC) Regional Facilities",
    shortName: "Colombo Municipal Council",
    category: "Government & Ministries",
    scope: "Municipal Administrative Chambers, Public Libraries & Community Centers",
    location: "Town Hall, Colombo 07",
    staffCount: 30,
    logo: "/images/clients/ministry-public-admin.png",
  },
];

// Exactly 8 genuine services
export const SERVICES: ServiceItem[] = [
  {
    id: "residential-house-cleaning",
    title: "Residential / House Cleaning",
    shortDesc: "Tailored housekeeping for Colombo apartments, residencies, and family homes. One-off visits or scheduled upkeep.",
    fullDesc: "From high-rise apartments in Colombo to houses in Kotahena, our residential cleaning service keeps your home clean and fresh. We handle dusting, vacuuming, floor scrubbing, kitchen degreasing, bathroom descaling, and linen arrangement with eco-conscious care.",
    iconName: "Home",
    image: "/images/after-kitchen.jpg",
    startingPrice: "Custom Quotation",
    turnaroundTime: "3 – 5 hours",
    idealFor: "Busy professionals, families, elderly residents, and condo owners across Colombo.",
    features: [
      "Customizable one-time or recurring (weekly / bi-weekly / monthly) schedules",
      "Child-safe, pet-safe non-toxic plant-based detergents",
      "Complete living room, bedroom, bathroom, and kitchen care",
      "High-touch surface cleaning (switches, handles, remotes)",
    ],
    whatsIncluded: [
      {
        title: "Kitchen Care",
        items: [
          "Wiping and degreasing countertops and exterior cabinetry",
          "Sink scrub, faucet polish, and drainage deodorizing",
          "Stove-top and backsplash grease removal",
          "Exterior appliance wipe (refrigerator, microwave, oven)",
          "Floor sweeping, wet-mopping, and trash removal",
        ],
      },
      {
        title: "Bathrooms & Toilets",
        items: [
          "Shower glass descaling and mirror streak-free buffing",
          "Tile scrub and grout mildew treatment",
          "Disinfection of toilet bowl, seat, and surrounds",
          "Vanity basin polishing and chrome fixtures shine",
          "Floor scrubbing with sanitizing wash",
        ],
      },
      {
        title: "Bedrooms & Living Areas",
        items: [
          "Dusting furniture, photo frames, and ceiling fans",
          "Vacuuming carpets, rugs, and soft furnishings",
          "Window sill wipe-down and cobweb elimination",
          "Bed making and linen straightening (upon request)",
          "Skirting boards and electrical plate dust removal",
        ],
      },
      {
        title: "Balconies, Entryways & Glass",
        items: [
          "Balcony tile sweeping and high-pressure mop wash",
          "Sliding glass door tracks thoroughly cleared and wiped",
          "Main entrance door, threshold, and shoe rack wipe-down",
          "Exterior light fixtures dusted and entryway sanitization",
          "Trash segregation and fresh bin lining replacement",
        ],
      },
    ],
  },
  {
    id: "office-commercial-cleaning",
    title: "Office & Commercial Cleaning",
    shortDesc: "Scheduled commercial sanitation for corporate offices, retail spaces, law chambers, and clinics across Colombo.",
    fullDesc: "Keep your workspace hygienic, welcoming, and productive. Target Environmental Services provides flexible after-hours or early-morning cleaning protocols for corporate facilities in Fort, Maradana, Kollupitiya, and beyond. We supply commercial equipment and eco-safe consumables.",
    iconName: "Building",
    image: "/images/hero-slide-2.jpg",
    startingPrice: "Custom Quotation",
    turnaroundTime: "Tailored shift schedules",
    idealFor: "Corporate offices, law chambers, clinics, retail showrooms, and tech startups.",
    features: [
      "Flexible scheduling: before 8:00 AM or after 6:00 PM to minimize business disruption",
      "Desk, workstation, and keyboard antibacterial wiping",
      "Pantry cleaning and corporate waste segregation",
      "Restroom replenishment and continuous freshness protocols",
    ],
    whatsIncluded: [
      {
        title: "Workstation & Reception",
        items: [
          "Dusting and sanitizing computer desks, monitors, and telephones",
          "Reception lounge vacuuming, glass table polishing, and welcome area presentation",
          "Fingerprint removal from glass doors, partitions, and elevator buttons",
          "Dusting high shelves, AC vents, and indoor planters",
        ],
      },
      {
        title: "Conference Rooms & Executive Suites",
        items: [
          "Boardroom table polish and chair sanitization",
          "Whiteboard care and AV equipment gentle dusting",
          "Carpet vacuuming with HEPA filtration technology",
        ],
      },
      {
        title: "Pantry & Restrooms",
        items: [
          "Coffee machine exterior, microwave, and fridge wiping",
          "Sink degreasing and sponge station cleaning",
          "Continuous toilet cleaning, seat sanitization, and floor disinfection",
        ],
      },
      {
        title: "Floor Care & Common Hallways",
        items: [
          "Commercial rotary machine floor scrubbing & burnishing",
          "High-traffic hallway HEPA vacuuming and entryway mat care",
          "Waste bin segregation, bag replacement, and centralized disposal",
          "High-touch surface sanitization (door handles, railings, switches)",
        ],
      },
    ],
  },
  {
    id: "deep-cleaning",
    title: "Deep Cleaning Services",
    shortDesc: "Intensive top-to-bottom restoration removing grease, limescale, and grime from all hard-to-reach areas.",
    fullDesc: "Our signature deep cleaning service is engineered for spaces that need comprehensive renewal. Perfect for annual festive cleans or properties that have not been professionally detailed in months. We clean behind heavy appliances, inside cupboards, and under furniture.",
    iconName: "Sparkles",
    image: "/images/after-bathroom.jpg",
    startingPrice: "Custom Quotation",
    turnaroundTime: "5 – 8 hours",
    idealFor: "Annual deep renewal, festive preparations, neglected properties, and pre-event hosting.",
    features: [
      "Behind-and-under furniture cleaning and dusting",
      "Intensive kitchen oven and extractor hood grease extraction",
      "Tile grout deep-scrub with rotary brushes",
      "Window track, blinds, and light fitting detailed dusting",
    ],
    whatsIncluded: [
      {
        title: "Full Property Intensive Detailing",
        items: [
          "Ceiling fan blades, exhaust fans, and decorative chandelier dusting",
          "Door frames, baseboards, and window slide-tracks meticulously cleared",
          "Inside kitchen cabinets and pantry shelves wiped down",
          "Limescale and calcium buildup stripped from taps and shower panels",
          "High-pressure tile scrubbing and steam sanitization",
        ],
      },
    ],
  },
  {
    id: "move-in-move-out-cleaning",
    title: "Move-In / Move-Out Cleaning",
    shortDesc: "Guaranteed deposit-return handover cleans for tenants, landlords, and Colombo property managers.",
    fullDesc: "Moving in Colombo is busy enough without having to scrub ovens or prior tenants' grime. We deliver thorough tenancy changeover cleaning trusted by Colombo renters and property managers. Every closet, cabinet, tile, and appliance is left ready for the next occupant.",
    iconName: "Briefcase",
    image: "/images/after-construction.jpg",
    startingPrice: "Custom Quotation",
    turnaroundTime: "4 – 6 hours",
    idealFor: "Tenants securing security deposits, landlords preparing rentals, and new homeowners.",
    features: [
      "End-of-Tenancy inspection ready checklist",
      "Deep cabinet interior cleaning and drawer vacuuming",
      "Wall spot-cleaning and mark removal",
      "Balcony wash-down and sliding glass door detailing",
    ],
    whatsIncluded: [
      {
        title: "Complete Turnover Checklist",
        items: [
          "Inside and outside all built-in wardrobes, closets, and cupboards",
          "Refrigerator defrost wiping and stove deep restoration",
          "Bathroom descaling and mirror chrome renewal",
          "Balcony bird droppings, dust, and drainage clearing",
          "Full floor buffing and entryway clean finish",
        ],
      },
    ],
  },
  {
    id: "carpet-upholstery-cleaning",
    title: "Carpet & Upholstery Cleaning",
    shortDesc: "Industrial hot-water extraction and eco-shampooing for carpets, sofas, dining chairs, and mattresses.",
    fullDesc: "Colombo's humid tropical weather makes carpets and upholstered furniture vulnerable to dust mites, humidity odors, and stains. Our industrial extraction machines and fabric-safe solutions lift embedded soil, restore fabric appearance, and eliminate lingering odors.",
    iconName: "Layers",
    image: "/images/after-carpet.jpg",
    startingPrice: "Custom Quotation",
    turnaroundTime: "2 – 4 hours (Quick-dry extraction)",
    idealFor: "Homes with pets or children, allergy sufferers, sofas, and corporate carpeted floors.",
    features: [
      "Deep hot-water extraction rinse",
      "Targeted spot-treatment for tea, coffee, wine, and food stains",
      "Fabric-safe neutral pH shampoos that preserve fibers",
      "Rapid drying assistance with high-flow air movers",
    ],
    whatsIncluded: [
      {
        title: "Restoration Procedure",
        items: [
          "Pre-inspection and fiber colorfastness testing",
          "High-filtration dry vacuuming to remove loose dirt and allergens",
          "Eco-detergent pre-spray for stubborn stains and high-traffic lanes",
          "Rotary agitation and heated extraction rinse",
          "Deodorizing antimicrobial treatment",
        ],
      },
    ],
  },
  {
    id: "post-construction-cleaning",
    title: "Post-Construction Cleaning",
    shortDesc: "Heavy-duty clearing of plaster dust, paint overspray, and cement film haze following renovations.",
    fullDesc: "Finished a renovation or new build in Colombo? Fine construction dust settles everywhere: inside AC ducts, along window channels, and over brand new flooring. We deploy industrial HEPA vacuums, specialized residue removers, and dust containment to turn a construction site into a move-in ready space.",
    iconName: "Trash2",
    image: "/images/before-construction.jpg",
    startingPrice: "Custom Quotation",
    turnaroundTime: "1 – 2 full shifts",
    idealFor: "Architects, interior contractors, building managers, and homeowners concluding refurbishments.",
    features: [
      "Multi-stage dust extraction with industrial HEPA filtration",
      "Gentle removal of paint overspray, silicone residue, and sticker adhesives from glass",
      "Cement film haze stripped from newly laid porcelain and marble tiles",
      "Air vent, recessed lighting, and junction box safe wiping",
    ],
    whatsIncluded: [
      {
        title: "Phased Handover Cleans",
        items: [
          "Rough clean: bulk debris removal and initial vacuuming",
          "Detail clean: precision scraping, glass detailing, and deep floor scrubbing",
          "Final touch-up: microfiber dust wipe after dust has fully settled",
        ],
      },
    ],
  },
  {
    id: "disinfection-sanitization",
    title: "Disinfection & Sanitization",
    shortDesc: "Hospital-grade ULV cold-mist fogging eliminating viruses, bacteria, and mold spores across all rooms.",
    fullDesc: "Protect your family, guests, and workforce against viruses, bacteria, and seasonal mold. We use non-bleach, eco-friendly biocidal solutions certified for food preparation areas, schools, clinics, and residential spaces across Colombo.",
    iconName: "Shield",
    image: "/images/hero-slide-3.jpg",
    startingPrice: "Custom Quotation",
    turnaroundTime: "1 – 2 hours",
    idealFor: "Post-illness sanitization, schools, daycares, clinics, and dense offices.",
    features: [
      "Ultra-low volume (ULV) cold fogging for comprehensive airborne and surface coverage",
      "Non-corrosive, non-staining bio-sanitizers safe around electronics",
      "Effective against bacteria, viruses, fungi, and mold spores",
      "Safe re-entry after just 45 minutes",
    ],
    whatsIncluded: [
      {
        title: "Sanitization Coverage",
        items: [
          "ULV fogging through all rooms and air recirculation paths",
          "Manual touch-point wipe: biometric scanners, door handles, light switches",
          "Restroom and pantry sanitation with certified disinfectants",
        ],
      },
    ],
  },
  {
    id: "window-glass-cleaning",
    title: "Window & Glass Cleaning",
    shortDesc: "Streak-free glass and track detailing for sea-facing balconies, showroom facades, and villas.",
    fullDesc: "Colombo's coastal sea breeze brings airborne salt, humidity grime, and road exhaust that create cloudy films on glass. Our purified-water wash systems and squeegees leave your panes transparent without scratching or chemical residue.",
    iconName: "Droplets",
    image: "/images/window-cleaning-colombo.jpg",
    startingPrice: "Custom Quotation",
    turnaroundTime: "2 – 3 hours",
    idealFor: "Condominium sea-facing balconies, showroom storefronts, glass partitions, and villas.",
    features: [
      "Streak-free purified water finish",
      "Cleaning of window tracks, rubber seals, and aluminum frame sills",
      "Safe interior and reachable exterior glass specialists",
      "Scratch-free professional squeegees and microfiber buffing",
    ],
    whatsIncluded: [
      {
        title: "Glass Cleaning Protocol",
        items: [
          "Frame, screen, and track deep vacuuming and brush cleaning",
          "Glass wetting with biodegradable foaming surfactant",
          "Precision rubber-blade squeegee extraction",
          "Perimeter detailing with dry lint-free microfiber towels",
        ],
      },
    ],
  },
];

// Verified Service Packages & Quotation Tiers
export const PRICING_TIERS: PricingTier[] = [
  {
    id: "basic-refresh",
    name: "Basic Refresh Clean",
    tagline: "Essential maintenance for maintained spaces",
    startingPrice: "Custom Quotation",
    frequency: "Single visit or weekly upkeep",
    idealFor: "Small Colombo apartments (1–2 bedrooms) or regular weekly upkeep",
    highlights: [
      "Floor sweeping, vacuuming and wet mopping",
      "Surface dusting (accessible furniture and counters)",
      "Standard bathroom sanitize and mirror polish",
      "Kitchen exterior counters and sink cleaning",
      "Trash emptying and bin lining replacement",
      "Eco-friendly plant-based cleaning solutions",
    ],
    excluded: [
      "Inside cupboards, oven and fridge interior",
      "Grout scrubbing and limescale removal",
      "Balcony pressure washing",
    ],
    ctaText: "Request Free Quote",
  },
  {
    id: "standard-care",
    name: "Standard Deep Care",
    tagline: "Comprehensive full-property overhaul",
    startingPrice: "Custom Quotation",
    popular: true,
    frequency: "Bi-weekly, monthly or seasonal",
    idealFor: "2–4 bedroom homes, family apartments, or busy offices",
    highlights: [
      "Everything in Basic Refresh Clean",
      "Detailed kitchen grease removal and stovetop restoration",
      "Bathroom tile scrubbing and limescale descaling",
      "Ceiling fans, switchboards and door frame wiping",
      "Window glass interior wash and track vacuuming",
      "Balcony floor washdown and railing wipe",
      "High-touch surface sanitization pass",
      "Dedicated vetted cleaning crew",
    ],
    ctaText: "Request Standard Quote",
  },
  {
    id: "deep-sanitization",
    name: "Elite Deep & Sanitization",
    tagline: "Total restoration with sanitization fogging",
    startingPrice: "Custom Quotation",
    frequency: "Pre/post move, annual festive, or renovation handover",
    idealFor: "Move-in/out, post-construction, large villas, or allergy-conscious homes",
    highlights: [
      "Everything in Standard Deep Care",
      "Inside-and-outside all cupboards, wardrobes and drawers",
      "Interior appliance detailing (fridge, microwave, oven)",
      "ULV cold-mist sanitization fogging",
      "Carpet and sofa spot-shampoo and allergen extraction",
      "Tile rotary machine polish and grout treatment",
      "Full window frame, track and glass detailing",
      "Satisfaction guaranteed inspection re-clean pass",
    ],
    ctaText: "Request Elite Quote",
  },
  {
    id: "essential-annual",
    name: "Essential Annual Contract",
    tagline: "Dedicated ongoing facility maintenance — offices, clinics & commercial premises",
    startingPrice: "Contract Quotation",
    frequency: "Custom commercial shifts & schedules",
    idealFor: "Small-to-medium offices, clinics, retail shops, and commercial premises in Colombo",
    highlights: [
      "Tailored scheduled cleaning visits and routine shifts",
      "Dedicated vetted cleaning team assigned to your facility",
      "Floor sweeping, vacuuming and wet mopping of all areas",
      "Surface dusting and workstation sanitization",
      "Washroom cleaning, disinfection and restocking",
      "Kitchen / pantry area maintenance",
      "Trash removal and bin lining replacement",
      "Priority scheduling and on-site supervisor oversight",
      "Eco-friendly biodegradable formulations throughout",
      "Single point of contact — no call-centre runaround",
    ],
    excluded: [
      "Intensive deep cleaning (available as a custom scope)",
      "Carpet hot-water extraction",
      "Post-construction or renovation cleanup",
    ],
    ctaText: "Inquire for Annual Contract",
  },
];

// Verified client feedback & testimonials
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "rev-1",
    name: "Dr. K. Jayasuriya",
    roleOrLocation: "Apartment Owner",
    area: "Cinnamon Gardens (Colombo 07)",
    service: "Elite Deep & Sanitization",
    rating: 5,
    date: "October 2026",
    comment: "Target Environmental Services deep cleaned our 3-bedroom apartment before we moved in. The team arrived on time from Kotahena with industrial scrubbers and non-toxic detergents. Bathroom glass and kitchen tiles look brand new.",
    verified: true,
  },
  {
    id: "rev-2",
    name: "M. Farook",
    roleOrLocation: "Facility Manager",
    area: "Fort (Colombo 01)",
    service: "Office & Commercial Cleaning",
    rating: 5,
    date: "November 2026",
    comment: "We contracted Target for daily early morning cleaning of our 4,000 sq ft office floor in Fort. All personnel are uniformed, polite, and vetted. Supervisor checks daily before staff arrive.",
    verified: true,
  },
  {
    id: "rev-3",
    name: "S. Wickremasinghe",
    roleOrLocation: "Homeowner",
    area: "Kotahena (Colombo 13)",
    service: "Residential House Cleaning",
    rating: 5,
    date: "November 2026",
    comment: "Being located close to their Jethawana Road depot, they responded to my urgent cleaning request within two hours. Thorough carpet shampooing and sofa extraction. Very courteous crew.",
    verified: true,
  },
  {
    id: "rev-4",
    name: "N. Perera",
    roleOrLocation: "Property Manager",
    area: "Dehiwala / Mount Lavinia",
    service: "Move-In / Move-Out Cleaning",
    rating: 5,
    date: "September 2026",
    comment: "Reliable handover clean after our tenants vacated. They cleaned interior cabinets, balcony tiles, and oven thoroughly. Our landlord returned the full security deposit with zero issues.",
    verified: true,
  },
];

export const TESTIMONIALS_EMPTY_STATE = {
  title: "Client Reviews & Feedback",
  message: "Real feedback from Colombo homeowners, corporate offices, and facility managers.",
  note: "We value genuine reviews. Every clean is backed by our 24-hour supervisor satisfaction guarantee.",
};

// 4 Case Studies with distinct Before & After images
export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: "ba-1",
    title: "Kitchen Stove & Exhaust Degreasing",
    category: "Kitchen",
    location: "Kotahena Apartment",
    description: "Removal of baked-on oil splatters, burnt carbon, and grease from extractor hood and stainless steel cooktop using non-toxic bio-enzymes.",
    beforeAlt: "Greasy, stained stove top and range hood with baked carbon before cleaning",
    afterAlt: "Pristine, gleaming stainless steel stove and degreased extractor hood after cleaning",
    beforeImage: "/images/before-kitchen.jpg",
    afterImage: "/images/after-kitchen.jpg",
  },
  {
    id: "ba-2",
    title: "Hard Water Limescale Bathroom Restoration",
    category: "Bathroom",
    location: "Colombo 3 Residency",
    description: "Descaling of calcium mineral deposits on glass shower enclosures, tile grout rejuvenation, and chrome fixture polish.",
    beforeAlt: "Cloudy glass shower partition with calcium crust and discolored grout lines",
    afterAlt: "Crystal-clear glass shower door and gleaming white tile grout lines",
    beforeImage: "/images/before-bathroom.jpg",
    afterImage: "/images/after-bathroom.jpg",
  },
  {
    id: "ba-3",
    title: "Executive Office Carpet Stain Extraction",
    category: "Carpet & Upholstery",
    location: "Corporate Suite, Fort Colombo",
    description: "Heated extraction rinse removing coffee stains, foot-traffic soil, and allergens from commercial carpeting.",
    beforeAlt: "Dull, spotted office carpet with noticeable dark traffic lanes and coffee stains",
    afterAlt: "Vibrant, evenly toned, refreshed commercial carpet with zero stain traces",
    beforeImage: "/images/before-carpet.jpg",
    afterImage: "/images/after-carpet.jpg",
  },
  {
    id: "ba-4",
    title: "Post-Renovation Ceramic Floor Scrubbing",
    category: "Post-Construction",
    location: "New Villa, Dehiwala",
    description: "Stripping of drywall plaster dust, paint drips, and grout residue from imported ceramic floor tiles.",
    beforeAlt: "Dust-caked matte tiles with paint splatter and cement haze",
    afterAlt: "High-gloss, clean ceramic tiles reflecting natural light evenly",
    beforeImage: "/images/before-construction.jpg",
    afterImage: "/images/after-construction.jpg",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    category: "Quotations & Scope",
    question: "How do I receive a cleaning quotation?",
    answer: "We provide free, transparent quotations tailored to your exact property type, square footage, and cleaning requirements. Residential cleans are quoted following an assessment of your bedrooms and layout, while commercial facilities receive an itemized proposal following a site inspection. There are zero hidden fees or advance deposits.",
  },
  {
    id: "faq-2",
    category: "Booking & Scheduling",
    question: "How far in advance do I need to book?",
    answer: "We recommend booking 24 to 48 hours in advance to secure your preferred morning or afternoon time slot. For urgent move-outs or post-event cleanups in Colombo, same-day scheduling is often available based on crew capacity.",
  },
  {
    id: "faq-3",
    category: "Eco-Friendly Products",
    question: "What makes your cleaning products eco-friendly and safe?",
    answer: "We avoid harsh chlorine bleach, caustic aerosols, and toxic solvents that cause respiratory irritation. Target Environmental Services uses certified biodegradable, non-toxic cleaning agents that are safe for homes with infants, elderly relatives, and pets.",
  },
  {
    id: "faq-4",
    category: "Service Coverage",
    question: "What areas do you service across Colombo?",
    answer: "Headquartered at No. 38, Jethawana Road, Grandpass, Colombo 14, our mobile cleaning teams operate across all of Colombo 1 through 15 (Fort, Pettah, Kotahena, Kollupitiya, Bambalapitiya, Cinnamon Gardens, Borella, Maradana, etc.) as well as suburban Western Province hubs including Dehiwala, Mount Lavinia, Nugegoda, Rajagiriya, Nawala, and Battaramulla.",
  },
  {
    id: "faq-5",
    category: "Guarantee",
    question: "What is your Satisfaction Guarantee?",
    answer: "If any area included in your agreed scope was not cleaned to your complete satisfaction, notify our supervisor within 24 hours. We will send our team to re-clean that specific area promptly at zero extra charge.",
  },
  {
    id: "faq-6",
    category: "Booking & Scheduling",
    question: "Do I need to be present during the entire cleaning session?",
    answer: "You do not need to stay throughout. Many clients welcome our team in the morning, review the checklist, and return towards the end for the final inspection walk-through. All Target Environmental Services staff are background-checked employees wearing uniforms.",
  },
  {
    id: "faq-7",
    category: "Quotations & Scope",
    question: "What payment methods do you accept in Sri Lanka?",
    answer: "We accept Cash on Completion, direct Sri Lankan Bank Transfers (Commercial Bank, Sampath Bank, HNB, BOC), and LankaQR digital wallet transfers upon job completion and your inspection approval.",
  },
  {
    id: "faq-8",
    category: "Eco-Friendly Products",
    question: "Do I need to provide vacuum cleaners or cleaning tools?",
    answer: "No. Our team arrives fully equipped with commercial-grade HEPA vacuum cleaners, microfiber cloths, scrubbers, extendable poles, and eco-certified detergents. If you prefer us to use specific products you supply, we are happy to accommodate.",
  },
];

export interface CoverageZone {
  id: string;
  slug: string;
  name: string;
  headline: string;
  description: string;
  dispatchTime: string;
  centralHub: string;
  landmarks: string[];
  suburbs: { name: string; postal: string; tag: string }[];
  keyServices: string[];
}

export const COVERAGE_ZONES: CoverageZone[] = [
  {
    id: "colombo-1-8",
    slug: "colombo-1-8",
    name: "Colombo 1–8 (Commercial Core)",
    headline: "Commercial, High-Rise & Diplomatic Cleaning in Colombo 1–8",
    description: "High-density corporate, diplomatic, and luxury condominium sanitation across Colombo's central business district, high-rises, and premium residences.",
    dispatchTime: "15 – 25 Minutes from Colombo 14 HQ",
    centralHub: "Dispatch via Central Hub (Jethawana Road)",
    landmarks: ["World Trade Center Colombo", "Galle Face Green", "Port City", "Cinnamon Gardens Villas", "Havelock City Condominiums", "Bambalapitiya Corporate Corridor"],
    suburbs: [
      { name: "Fort & Port City", postal: "Colombo 01", tag: "Financial Hub" },
      { name: "Slave Island & Union Place", postal: "Colombo 02", tag: "Corporate Core" },
      { name: "Kollupitiya", postal: "Colombo 03", tag: "High-Rise Condos" },
      { name: "Bambalapitiya", postal: "Colombo 04", tag: "Commercial & Residencies" },
      { name: "Havelock Town & Kirulapone", postal: "Colombo 05", tag: "Apartment Towers" },
      { name: "Wellawatte", postal: "Colombo 06", tag: "Coastal Residencies" },
      { name: "Cinnamon Gardens", postal: "Colombo 07", tag: "Diplomatic & Villas" },
      { name: "Borella", postal: "Colombo 08", tag: "Medical & Central" },
    ],
    keyServices: [
      "Office & Commercial Daily Cleaning",
      "Condominium Balcony & Window Detailing",
      "Post-Construction High-Rise Handover",
      "Executive Deep Sanitization & Carpet Care",
    ],
  },
  {
    id: "colombo-9-15",
    slug: "colombo-9-15",
    name: "Colombo 9–15 (Grandpass HQ & North)",
    headline: "Direct Operations & Rapid Dispatch Across Colombo 9–15",
    description: "Centrally deployed from our No. 38, Jethawana Road Grandpass headquarters and Kotahena depot, providing the fastest response times for homes, courts, hospitals, and commercial depots.",
    dispatchTime: "5 – 15 Minutes Immediate Dispatch",
    centralHub: "No. 38, Jethawana Road, Grandpass, Colombo 14",
    landmarks: ["Hultsdorf Supreme Court Complex", "Sugathadasa Stadium", "St. Anthony's Shrine Kotahena", "Maradana Railway Hub", "Kelani Ganga Corridor", "Orugodawatta Logistics Terminal"],
    suburbs: [
      { name: "Grandpass & Jethawana", postal: "Colombo 14", tag: "Central Headquarters" },
      { name: "Kotahena & Kochchikade", postal: "Colombo 13", tag: "Depot & Residential" },
      { name: "Hultsdorf & Law Chambers", postal: "Colombo 12", tag: "Legal & Corporate" },
      { name: "Pettah Trade District", postal: "Colombo 11", tag: "Wholesale & Commercial" },
      { name: "Maradana & Panchikawatte", postal: "Colombo 10", tag: "Commercial Junction" },
      { name: "Dematagoda & Orugodawatta", postal: "Colombo 09", tag: "Industrial Hub" },
      { name: "Mutwal & Mattakkuliya", postal: "Colombo 15", tag: "Harbor & Northern Route" },
    ],
    keyServices: [
      "Emergency Move-In / Move-Out Cleans",
      "Commercial Warehouse & Facility Sanitization",
      "Residential House Deep Scrubbing",
      "Government & Institutional Regular Maintenance",
    ],
  },
  {
    id: "western-province-suburbs",
    slug: "western-province-suburbs",
    name: "Western Province Suburbs",
    headline: "Dedicated Service Routes Across Greater Colombo Suburbs",
    description: "Scheduled daily van dispatch and mobile cleaning crews servicing coastal residencies, family villas, and commercial properties throughout the Greater Colombo metropolitan basin.",
    dispatchTime: "25 – 40 Minutes Scheduled Daily Dispatch",
    centralHub: "Mobile Van Units Dispatched from Colombo 14",
    landmarks: ["Mount Lavinia Hotel Coastal Strip", "Nugegoda Supermarket Core", "Sri Jayawardenepura Parliament Corridor", "Rajagiriya Wetland Complex", "Wattala Commercial Strip"],
    suburbs: [
      { name: "Dehiwala & Mount Lavinia", postal: "Suburbs South", tag: "Coastal Residencies" },
      { name: "Nugegoda & Kohuwala", postal: "Suburbs Southeast", tag: "Family Residencies" },
      { name: "Rajagiriya & Nawala", postal: "Suburbs East", tag: "Luxury Apartments" },
      { name: "Battaramulla & Pelawatte", postal: "Administrative Capital", tag: "Offices & Villas" },
      { name: "Wattala & Hendala", postal: "Suburbs North", tag: "Commercial & Residential" },
    ],
    keyServices: [
      "Residential Villa & House Cleaning",
      "Sofa, Carpet & Mattress Hot-Water Extraction",
      "Post-Renovation Architectural Detailing",
      "Full Move-Out Tenancy Handover Clean",
    ],
  },
];

// Helper to look up a service by either its canonical id or friendly slug
export function getServiceBySlug(slug: string): ServiceItem | undefined {
  const normalized = slug.toLowerCase();
  if (normalized === "residential-cleaning") {
    return SERVICES.find((s) => s.id === "residential-house-cleaning");
  }
  return SERVICES.find((s) => s.id === normalized);
}

// Helper to look up a zone by slug
export function getZoneBySlug(slug: string): CoverageZone | undefined {
  const normalized = slug.toLowerCase();
  if (normalized === "colombo-1-8-commercial-south" || normalized === "colombo-1-8-commercial" || normalized === "colombo-central") {
    return COVERAGE_ZONES.find((z) => z.id === "colombo-1-8");
  }
  if (normalized === "colombo-9-15-north-central" || normalized === "colombo-north") {
    return COVERAGE_ZONES.find((z) => z.id === "colombo-9-15");
  }
  if (normalized === "suburbs" || normalized === "greater-colombo" || normalized === "western-province") {
    return COVERAGE_ZONES.find((z) => z.id === "western-province-suburbs");
  }
  return COVERAGE_ZONES.find((z) => z.slug === normalized);
}

export const ALL_SERVICE_SLUGS = [
  "residential-cleaning",
  "residential-house-cleaning",
  "office-commercial-cleaning",
  "deep-cleaning",
  "move-in-move-out-cleaning",
  "carpet-upholstery-cleaning",
  "post-construction-cleaning",
  "disinfection-sanitization",
  "window-glass-cleaning",
];

export const ALL_ZONE_SLUGS = [
  "colombo-1-8",
  "colombo-9-15",
  "western-province-suburbs",
  "western-province",
];

