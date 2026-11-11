export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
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
  category: "Pricing" | "Booking & Scheduling" | "Eco-Friendly Products" | "Service Coverage" | "Guarantee";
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
}

export const SITE_CONFIG = {
  name: "Target Environment Services",
  tagline: "Colombo's Premier Eco-Friendly Cleaning Specialists",
  shortName: "Target Services",
  description: "Target Environment Services provides professional residential, office, and deep cleaning services across Kotahena and Greater Colombo, Sri Lanka. Founded by Mr. Sidath Rathnayake. 100% eco-friendly, background-checked staff, and satisfaction guaranteed.",
  url: "https://targetenvironmentservices.lk",
  
  // Leadership & Ownership
  owner: {
    name: "Mr. Sidath Rathnayake",
    title: "Founder & Managing Director",
    credentials: "Director of Facility Hygiene & Environmental Safety",
    quote: "Our founding commitment is absolute hygiene without chemical compromise. Every home, corporate suite, and fitness facility we touch in Colombo receives hospital-grade care that protects families, employees, and our island's environment.",
  },

  // Brands, Sister Divisions & Strategic Partners
  brandNetwork: {
    primaryBrand: "Target Environment Services",
    fitnessDivision: {
      name: "Target Fitness Cleaning Service",
      badge: "Specialized Gym & Sports Sanitization",
      description: "Dedicated athletic and fitness facility sanitation division powering Target Fitness and commercial workout centers across Colombo. Utilizing hospital-grade, sweat-pathogen biocides safe for high-contact gym machinery, rubber flooring, and locker rooms.",
    },
    clientBrands: [
      { name: "Target Fitness", category: "Athletic & Fitness Centers", logoText: "TARGET FITNESS" },
      { name: "Colombo Residencies", category: "High-Rise Residential", logoText: "COLOMBO RESIDENCIES" },
      { name: "Lanka Tech Hub", category: "Corporate IT Parks", logoText: "LANKA TECH HUB" },
      { name: "Cinnamon Gardens Suites", category: "Luxury Apartments", logoText: "CINNAMON SUITES" },
      { name: "Fort Commercial Center", category: "Commercial Offices", logoText: "FORT COMMERCIAL" },
    ],
  },
  
  // Contact details with placeholders clearly demarcated
  contact: {
    phoneDisplay: "+94 (0) 7X XXX XXXX [INSERT PHONE NUMBER]",
    phoneRaw: "+94770000000",
    whatsappDisplay: "+94 (0) 7X XXX XXXX [INSERT WHATSAPP NUMBER]",
    whatsappNumber: "94770000000", // placeholder format: 94XXXXXXXXX
    whatsappPlaceholderNotice: "[INSERT WHATSAPP NUMBER: 94XXXXXXXXX]",
    email: "info@targetenvironmentservices.lk [INSERT EMAIL]",
    emailRaw: "info@targetenvironmentservices.lk",
    address: "[INSERT FULL ADDRESS, KOTAHENA, COLOMBO 13, SRI LANKA]",
    addressShort: "Kotahena, Colombo 13, Sri Lanka",
    city: "Colombo",
    province: "Western Province",
    country: "Sri Lanka",
    postalCode: "01300",
    establishedYear: "[INSERT YEAR — Default: Trusted local cleaning experts]",
    establishedText: "Trusted local cleaning experts serving Colombo",
    workingHours: "Monday – Sunday: 7:30 AM – 7:30 PM (Emergency & Night commercial shifts available)",
    emergencyAvailable: true,
  },

  // Social Links (shown conditionally or with placeholders)
  socials: {
    facebook: "[FACEBOOK URL]",
    instagram: "[INSTAGRAM URL]",
    linkedin: "",
    tiktok: "",
  },

  // Key Value Propositions
  trustBadges: [
    { label: "Insured & Bonded", desc: "Full liability coverage across Colombo projects" },
    { label: "Eco-Friendly Products", desc: "Non-toxic, biodegradable, child & pet safe" },
    { label: "Background-Checked Staff", desc: "Vetted, trained, uniformed professionals" },
    { label: "Satisfaction Guaranteed", desc: "Free re-clean within 24h if you're not thrilled" },
  ],

  // Colombo Local Service Areas
  serviceAreas: [
    { name: "Kotahena", postal: "Colombo 13", primary: true },
    { name: "Pettah & Fort", postal: "Colombo 1 & 11", primary: true },
    { name: "Maradana & Panchikawatte", postal: "Colombo 10", primary: true },
    { name: "Kollupitiya & Bambalapitiya", postal: "Colombo 3 & 4", primary: true },
    { name: "Cinnamon Gardens", postal: "Colombo 7", primary: true },
    { name: "Slave Island & Union Place", postal: "Colombo 2", primary: true },
    { name: "Havelock Town & Kirulapone", postal: "Colombo 5 & 6", primary: true },
    { name: "Wellawatte", postal: "Colombo 6", primary: true },
    { name: "Borella & Dematagoda", postal: "Colombo 8 & 9", primary: true },
    { name: "Hultsdorf & Grandpass", postal: "Colombo 12 & 14", primary: true },
    { name: "Mutwal & Mattakkuliya", postal: "Colombo 15", primary: true },
    { name: "Dehiwala & Mount Lavinia", postal: "Suburbs South", primary: false },
    { name: "Nugegoda & Kohuwala", postal: "Suburbs Southeast", primary: false },
    { name: "Rajagiriya & Nawala", postal: "Suburbs East", primary: false },
    { name: "Battaramulla & Pelawatte", postal: "Administrative Capital", primary: false },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: "residential-house-cleaning",
    title: "Residential / House Cleaning",
    shortDesc: "Comprehensive home cleaning tailored for Colombo apartments, residencies, and houses. Available as one-off deep cleans or recurring weekly/bi-weekly upkeep.",
    fullDesc: "From luxury high-rise apartments in Colombo 2 & 3 to ancestral family houses in Kotahena, our residential cleaning service restores your home to pristine condition. We handle dusting, vacuuming, floor scrubbing, sanitization of kitchens and bathrooms, and linen arrangement with eco-conscious care.",
    iconName: "Home",
    startingPrice: "LKR 8,500",
    turnaroundTime: "3 – 5 hours",
    idealFor: "Busy professionals, families, elderly residents, and condo owners across Colombo.",
    features: [
      "Customizable one-time or recurring (weekly / bi-weekly / monthly) schedules",
      "Child-safe, pet-safe non-toxic plant-based detergents",
      "Complete living room, bedroom, bathroom, and kitchen care",
      "High-touch surface disinfection (switches, handles, remotes)",
    ],
    whatsIncluded: [
      {
        title: "Kitchen Care",
        items: [
          "Wiping & degreasing countertops and exterior cabinetry",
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
          "Floor scrubbing with hospital-grade sanitizing wash",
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
    ],
  },
  {
    id: "office-commercial-cleaning",
    title: "Office & Commercial Cleaning",
    shortDesc: "Reliable, discreet cleaning solutions for corporate offices, retail spaces, clinics, and coworking hubs in Colombo's business districts.",
    fullDesc: "Keep your workspace hygienic, welcoming, and productive. Target Environment Services provides flexible after-hours or early-morning cleaning protocols for corporate facilities in Fort, Maradana, Kollupitiya, and beyond. We supply all heavy-duty commercial equipment and eco-safe consumables.",
    iconName: "Building",
    startingPrice: "LKR 14,000",
    turnaroundTime: "Tailored shift schedules",
    idealFor: "Corporate offices, law chambers, medical practices, retail showrooms, and tech startups.",
    features: [
      "Flexible scheduling: before 8:00 AM or after 6:00 PM to minimize business disruption",
      "Desk, workstation, and keyboard anti-bacterial wiping",
      "Pantry sanitization and corporate waste segregation",
      "Restroom replenishment and continuous freshness protocols",
    ],
    whatsIncluded: [
      {
        title: "Workstation & Reception",
        items: [
          "Dusting and sanitizing computer desks, monitors, and telephones",
          "Reception lounge vacuuming, glass table polishing, and welcome area presentation",
          "Fingerprint removal from glass doors, partitions, and elevator buttons",
          "Dusting high shelves, AC vents, and indoor plant planters",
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
          "Coffee machine exterior, microwave, and fridge sanitization",
          "Sink degreasing and sponge station sterilization",
          "Continuous toilet cleaning, seat sanitization, and floor disinfection",
        ],
      },
    ],
  },
  {
    id: "deep-cleaning",
    title: "Deep Cleaning Services",
    shortDesc: "Intensive top-to-bottom restoration tackling stubborn grease, grime, limescale, and allergens in hard-to-reach nooks.",
    fullDesc: "Our signature deep cleaning service is engineered for spaces that need comprehensive renewal. Perfect for annual festive spring cleans (Sinhala & Tamil New Year, Christmas, Ramadan, Deepavali) or properties that haven't been professionally detailed in months. We get behind heavy appliances, inside cupboards, and under furniture.",
    iconName: "Sparkles",
    startingPrice: "LKR 18,500",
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
          "High-pressure tile scrubbing and chemical-free steam sanitization",
        ],
      },
    ],
  },
  {
    id: "move-in-move-out-cleaning",
    title: "Move-In / Move-Out Cleaning",
    shortDesc: "Guaranteed handover standard for tenants, landlords, and real estate managers. Ensure 100% security deposit returns.",
    fullDesc: "Moving in Colombo is stressful enough without having to scrub ovens or clean prior tenants' grime. We deliver immaculate tenancy changeover cleaning trusted by leading Colombo realtors and property developers. Every closet, cabinet, tile, and appliance is left spotless for the next chapter.",
    iconName: "Briefcase",
    startingPrice: "LKR 16,000",
    turnaroundTime: "4 – 6 hours",
    idealFor: "Tenants securing security deposits, landlords preparing rentals, and new homeowners.",
    features: [
      "100% End-of-Tenancy inspection guarantee",
      "Deep cabinet interior cleaning and drawer vacuuming",
      "Wall spot-cleaning and mark removal",
      "Balcony wash-down and sliding glass door detailing",
    ],
    whatsIncluded: [
      {
        title: "Complete Turnover Checklist",
        items: [
          "Inside/outside all built-in wardrobes, closets, and cupboards",
          "Refrigerator defrost wiping and stove deep restoration",
          "Bathroom acid-free descaling and mirror chrome renewal",
          "Balcony bird droppings, dust, and drainage clearing",
          "Full floor buffing and entryway sparkling finish",
        ],
      },
    ],
  },
  {
    id: "carpet-upholstery-cleaning",
    title: "Carpet & Upholstery Cleaning",
    shortDesc: "Deep hot-water extraction and dry-cleaning for Persian rugs, office fitted carpets, sofas, dining chairs, and mattresses.",
    fullDesc: "Colombo's humid tropical weather makes carpets and upholstered furniture vulnerable to dust mites, humidity odors, mold spores, and sweat stains. Our industrial extraction machines and fabric-safe bio-enzymes lift embedded soil, restore original colors, and eliminate lingering pet or damp smells.",
    iconName: "Layers",
    startingPrice: "LKR 7,500",
    turnaroundTime: "2 – 4 hours (Quick-dry technology)",
    idealFor: "Homes with pets/children, allergy sufferers, luxury sofas, and corporate carpeted floors.",
    features: [
      "Deep hot-water steam injection & high-velocity extraction",
      "Targeted spot-treatment for tea, coffee, wine, and ink stains",
      "Fabric-safe neutral pH shampoos that preserve fibers",
      "Rapid 2-to-4 hour drying time with air-mover assist",
    ],
    whatsIncluded: [
      {
        title: "Restoration Procedure",
        items: [
          "Pre-inspection and fiber colorfastness testing",
          "High-filtration dry vacuuming to remove loose dirt and dust mites",
          "Eco-enzyme pre-spray for stubborn stains and high-traffic lanes",
          "Rotary agitation and heated extraction rinse",
          "Deodorizing anti-microbial treatment",
        ],
      },
    ],
  },
  {
    id: "post-construction-cleaning",
    title: "Post-Construction Cleaning",
    shortDesc: "Heavy-duty clearing of plaster dust, paint splatter, cement grout haze, and fine construction debris after renovations.",
    fullDesc: "Finished a renovation or new build in Colombo? Fine construction dust settles everywhere: inside AC ducts, along window channels, and over brand new flooring. We deploy industrial HEPA vacuums, specialized paint and cement residue removers, and rigorous dust containment to turn a construction site into an immaculate, move-in-ready showroom.",
    iconName: "Trash2",
    startingPrice: "LKR 22,000",
    turnaroundTime: "1 – 2 full shifts",
    idealFor: "Architects, interior contractors, building developers, and homeowners concluding refurbishments.",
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
          "Final touch-up: microfiber dust wipe 24 hours after dust has fully settled",
        ],
      },
    ],
  },
  {
    id: "disinfection-sanitization",
    title: "Disinfection & Sanitization",
    shortDesc: "Hospital-grade cold-mist fogging and certified antimicrobial treatments targeting 99.99% of airborne and surface pathogens.",
    fullDesc: "Protect your family, guests, and workforce against viruses, bacteria, and seasonal mold. We use non-bleach, eco-friendly biocidal solutions certified for food preparation areas, schools, clinics, and residential complexes across Sri Lanka.",
    iconName: "Shield",
    startingPrice: "LKR 9,500",
    turnaroundTime: "1 – 2 hours",
    idealFor: "Post-illness sanitization, schools, daycares, medical clinics, gyms, and dense offices.",
    features: [
      "Ultra-low volume (ULV) cold fogging for comprehensive airborne coverage",
      "Non-corrosive, non-staining bio-sanitizers safe around electronics",
      "Kills 99.99% of bacteria, viruses, fungi, and fungal spores",
      "Safe re-entry after just 45 minutes",
    ],
    whatsIncluded: [
      {
        title: "Sanitization Coverage",
        items: [
          "ULV fogging through all rooms and air recirculation paths",
          "Manual touch-point wipe: biometric scanners, door knobs, elevator panels",
          "Restroom and pantry sanitation with certified hospital grade disinfectants",
        ],
      },
    ],
  },
  {
    id: "window-glass-cleaning",
    title: "Window & Glass Cleaning",
    shortDesc: "Crystal-clear, streak-free glass cleaning for apartment balconies, showroom facades, skylights, and floor-to-ceiling windows.",
    fullDesc: "Colombo's coastal sea breeze brings airborne salt, humidity grime, and road exhaust that create cloudy films on glass. Our purified-water wash systems and squeegee craft leave your panes perfectly transparent without scratching or chemical residue.",
    iconName: "Droplets",
    startingPrice: "LKR 6,500",
    turnaroundTime: "2 – 3 hours",
    idealFor: "Condominium sea-facing balconies, showroom storefronts, glass partitions, and villas.",
    features: [
      "Streak-free pure demineralized water finish",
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
  {
    id: "gym-fitness-cleaning",
    title: "Gym & Fitness Center Sanitization (Target Fitness Standard)",
    shortDesc: "Specialized athletic facility and fitness equipment sanitization powered by our Target Fitness cleaning division. Odor elimination, sweat pathogen kill, and high-touch machine hygiene.",
    fullDesc: "Gyms and athletic facilities require specialized microbial care beyond standard office janitorial routines. Developed under the supervision of Mr. Sidath Rathnayake in partnership with Target Fitness, our fitness cleaning protocol targets sweat acid residue, MRSA, fungal spores, and bacterial buildup on gym machines, free weights, yoga mats, and locker room wet zones.",
    iconName: "Zap",
    startingPrice: "LKR 16,500",
    turnaroundTime: "Daily / Off-Peak Shift Schedules",
    idealFor: "Gyms, CrossFit boxes, yoga studios, sports academies, and condominium wellness clubs across Colombo.",
    features: [
      "Official hygiene provider for Target Fitness and Colombo workout centers",
      "Hospital-grade, sweat-pathogen botanical biocides safe for leather pads & rubber grips",
      "Locker room, steam sauna, and shower mold/mildew eradication",
      "Rubber floor high-traction scrubbing & athletic mat sanitizing",
    ],
    whatsIncluded: [
      {
        title: "Workout Floor & Equipment",
        items: [
          "Cardio machine screens, hand grips, and treadmills anti-bacterial wiping",
          "Free weights, barbells, dumbbells, and kettlebells sanitizing dip and wipe",
          "Vinyl bench and cable attachment non-corrosive bio-disinfection",
          "High-impact rubber gym floor rotary scrub and dust removal",
        ],
      },
      {
        title: "Locker Rooms & Wet Areas",
        items: [
          "Shower tile scrub and hard-water soap scum stripping",
          "Steam room and sauna antimicrobial cedar/tile safe treatment",
          "Locker door interior/exterior disinfection and deodorizing",
          "Restroom high-frequency sanitization pass",
        ],
      },
    ],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "basic-refresh",
    name: "Basic Refresh Clean",
    tagline: "Essential maintenance for maintained spaces",
    startingPrice: "LKR 8,500",
    frequency: "Single visit or weekly upkeep",
    idealFor: "Small Colombo apartments (1–2 bedrooms) or regular weekly upkeep",
    highlights: [
      "Floor sweeping, vacuuming & wet mopping",
      "Surface dusting (accessible furniture & counters)",
      "Standard bathroom sanitize & mirror polish",
      "Kitchen exterior counters & sink cleaning",
      "Trash emptying & bin lining replacement",
      "Eco-friendly plant-based cleaning solutions",
    ],
    excluded: [
      "Inside cupboards, oven & fridge interior",
      "Grout scrubbing & limescale removal",
      "Balcony pressure washing",
    ],
    ctaText: "Book Basic Refresh",
  },
  {
    id: "standard-care",
    name: "Standard Deep Care",
    tagline: "Our most popular full-property overhaul",
    startingPrice: "LKR 14,500",
    popular: true,
    frequency: "Bi-weekly, monthly or seasonal",
    idealFor: "2–4 bedroom homes, busy family apartments, or bustling offices",
    highlights: [
      "Everything in Basic Refresh Clean",
      "Detailed kitchen grease removal & stovetop restoration",
      "Bathroom tile scrubbing & limescale descaling",
      "Ceiling fans, switchboards & door frame wiping",
      "Window glass interior wash & track vacuuming",
      "Balcony floor washdown & railing wipe",
      "High-touch antimicrobial sanitization pass",
      "Dedicated 2–3 person vetted cleaning crew",
    ],
    ctaText: "Get Standard Quote",
  },
  {
    id: "deep-sanitization",
    name: "Elite Deep & Sanitization",
    tagline: "Total restoration + hospital-grade biocidal protection",
    startingPrice: "LKR 24,000",
    frequency: "Pre/post move, annual festive, or renovation handover",
    idealFor: "Move-in/out, post-construction, large villas, or allergy-conscious homes",
    highlights: [
      "Everything in Standard Deep Care",
      "Inside-and-outside all cupboards, wardrobes & drawers",
      "Interior appliance detailing (fridge, microwave, oven)",
      "ULV cold-mist sanitization fogging (99.99% pathogen kill)",
      "Carpet & sofa spot-shampoo and HEPA allergen extraction",
      "Tile rotary machine polish & grout whitening",
      "Full window frame, track & glass detailing",
      "100% Guaranteed inspection re-clean pass",
    ],
    ctaText: "Book Elite Deep Clean",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Priyantha Malalgoda",
    roleOrLocation: "Homeowner",
    area: "Kotahena, Colombo 13",
    service: "Deep House Cleaning",
    rating: 5,
    date: "November 2026",
    comment: "Living right here in Kotahena, finding a trustworthy local cleaning team was tough until I hired Target Environment Services. They arrived punctually at 8 AM, worked continuously for 6 hours, and left our 3-story house looking and smelling brand new. The fact that their detergents don't leave harsh chemical fumes was a huge plus for my kids.",
    verified: true,
  },
  {
    id: "test-2",
    name: "Dilani Samaraweera",
    roleOrLocation: "Apartment Resident",
    area: "Colombo 7 (Cinnamon Gardens)",
    service: "Move-In Cleaning",
    rating: 5,
    date: "October 2026",
    comment: "I used Target Environment Services for a move-in clean at our apartment in Colombo 7. They cleaned inside every kitchen cabinet, scrubbed old stains out of bathroom tiles, and cleaned the balcony glass until it was crystal clear. WhatsApp communication was instant and professional. Highly recommended!",
    verified: true,
  },
  {
    id: "test-3",
    name: "Dilshan Fernando",
    roleOrLocation: "Operations Director, TechHub Lanka",
    area: "Fort, Colombo 1",
    service: "Office & Commercial Cleaning",
    rating: 5,
    date: "October 2026",
    comment: "Our software engineering team in Fort needed an eco-conscious cleaning partner that could work after 6 PM without disturbing late shifts. Target Environment Services has handled our commercial space for months with stellar reliability. Uniformed staff, thorough work, and spotless conference rooms every morning.",
    verified: true,
  },
  {
    id: "test-4",
    name: "Rohan Perera",
    roleOrLocation: "Property Owner",
    area: "Dehiwala",
    service: "Carpet & Upholstery Cleaning",
    rating: 5,
    date: "September 2026",
    comment: "Our 6-seater living room sofa and dining chairs had tea stains and humidity odor. Their team brought extraction machines that lifted years of grime in two hours. The fabrics dried before evening and looked factory fresh. Super impressed with their transparent LKR pricing.",
    verified: true,
  },
  {
    id: "test-5",
    name: "Dr. K. Wickramasinghe",
    roleOrLocation: "Private Clinic Practitioner",
    area: "Colombo 3 (Kollupitiya)",
    service: "Disinfection & Sanitization",
    rating: 5,
    date: "September 2026",
    comment: "For medical consulting rooms, hygiene is non-negotiable. Their ULV mist sanitization and attention to door handles, chairs, and sanitizing touchpoints give both my staff and patients total peace of mind. True professionals.",
    verified: true,
  },
  {
    id: "test-6",
    name: "Shamila Cassim",
    roleOrLocation: "Condominium Owner",
    area: "Wellawatte, Colombo 6",
    service: "Window & Balcony Glass Cleaning",
    rating: 5,
    date: "August 2026",
    comment: "Being near Marine Drive, our sea-facing glass windows get coated with salt mist within days. Target Environment Services cleaned all balcony panels streak-free and deep-scrubbed the window tracks. Polite crew, fair price, and spotless results.",
    verified: true,
  },
];

export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: "ba-1",
    title: "Kitchen Stove & Exhaust Degreasing",
    category: "Kitchen",
    location: "Kotahena Apartment",
    description: "Removal of months of baked-on oil splatters, burnt carbon, and grease from extractor hood and stainless steel cooktop using bio-enzymes.",
    beforeAlt: "Greasy, stained stove top and yellowed range hood before cleaning",
    afterAlt: "Pristine, gleaming stainless steel stove and degreased extractor hood after cleaning",
  },
  {
    id: "ba-2",
    title: "Hard Water Limescale Bathroom Restoration",
    category: "Bathroom",
    location: "Colombo 3 Residency",
    description: "Deep descaling of mineral deposits on glass shower enclosures, tile grout rejuvenation, and chrome fixture mirror polish.",
    beforeAlt: "Cloudy glass shower partition with calcium crust and discolored grout lines",
    afterAlt: "Crystal-clear glass shower door and gleaming white tile grout lines",
  },
  {
    id: "ba-3",
    title: "Executive Office Carpet Stain Extraction",
    category: "Carpet & Upholstery",
    location: "Corporate Suite, Fort Colombo",
    description: "Heated extraction rinse removing stubborn coffee stains, foot-traffic soil, and allergens from heavy commercial carpeting.",
    beforeAlt: "Dull, spotted office carpet with noticeable dark traffic lanes",
    afterAlt: "Vibrant, evenly toned, refreshed commercial carpet with zero stain traces",
  },
  {
    id: "ba-4",
    title: "Post-Renovation Ceramic Floor Scrubbing",
    category: "Post-Construction",
    location: "New Villa, Dehiwala",
    description: "Chemical-safe stripping of drywall plaster dust, paint drips, and grout residue from imported ceramic floor tiles.",
    beforeAlt: "Dust-caked matte tiles with paint splatter and cement haze",
    afterAlt: "High-gloss, clean ceramic tiles reflecting natural sunlight evenly",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    category: "Pricing",
    question: "How are your cleaning prices calculated?",
    answer: "Our rates are clear, transparent, and quoted upfront in Sri Lankan Rupees (LKR). Residential pricing is primarily based on property type, number of bedrooms/bathrooms, and whether you require a Basic Refresh or Deep Clean. Commercial projects are priced based on square footage and shift frequency. There are no hidden fees or surprise surcharges.",
  },
  {
    id: "faq-2",
    category: "Booking & Scheduling",
    question: "How far in advance do I need to book?",
    answer: "We recommend booking 24 to 48 hours in advance to secure your preferred morning or afternoon time slot. However, for urgent move-outs, post-event emergencies, or water leaks in Colombo, same-day service is often available! Message us on WhatsApp for rapid scheduling.",
  },
  {
    id: "faq-3",
    category: "Eco-Friendly Products",
    question: "What makes your cleaning products 'eco-friendly' and safe?",
    answer: "We avoid harsh industrial chlorine bleach, carcinogenic ammonia, and caustic aerosols that cause respiratory irritation. Instead, Target Environment Services utilizes certified biodegradable, non-toxic, and botanical-based cleaning agents. They are 100% safe for homes with infants, pregnant mothers, elders, and domestic pets (dogs, cats, birds).",
  },
  {
    id: "faq-4",
    category: "Service Coverage",
    question: "Do you service areas outside of Kotahena?",
    answer: "Yes! While our base is Kotahena (Colombo 13), our mobile cleaning teams cover all of Colombo 1 through 15 (Fort, Pettah, Kollupitiya, Bambalapitiya, Cinnamon Gardens, Borella, Maradana, etc.) as well as key suburbs including Dehiwala, Mount Lavinia, Nugegoda, Rajagiriya, Nawala, and Battaramulla.",
  },
  {
    id: "faq-5",
    category: "Guarantee",
    question: "What is your 100% Satisfaction Guarantee?",
    answer: "Our mission is 100% customer delight. If any nook or corner included in your scope of work was not cleaned to your complete satisfaction, simply notify our manager within 24 hours. We will dispatch our team to re-clean the specific area promptly at zero extra charge.",
  },
  {
    id: "faq-6",
    category: "Booking & Scheduling",
    question: "Do I need to be present during the entire cleaning session?",
    answer: "No, you do not need to stay throughout. Many clients simply welcome our team in the morning, review the checklist, and return towards the end for the final inspection. All Target Environment Services staff are police background-checked, full-time employees wearing company uniforms and ID badges.",
  },
  {
    id: "faq-7",
    category: "Pricing",
    question: "What payment methods do you accept in Sri Lanka?",
    answer: "We accept Cash on Completion, direct Sri Lankan Bank Transfers (Commercial Bank, Sampath Bank, HNB, BOC), and LankaQR digital wallet transfers upon job completion and your inspection approval.",
  },
  {
    id: "faq-8",
    category: "Eco-Friendly Products",
    question: "Do I need to provide vacuum cleaners or cleaning tools?",
    answer: "Not at all. Our team arrives fully equipped with commercial-grade HEPA vacuum cleaners, steam machines, microfiber cloths, extendable telescopic poles, and all required eco-certified detergents. If you prefer us to use a specific vacuum or detergent you supply, we are happy to accommodate.",
  },
];
