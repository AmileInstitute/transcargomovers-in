/**
 * Single source of truth for business details (NAP), navigation and homepage copy.
 * Keep NAP here identical to Google Business Profile for local SEO consistency.
 */

import { REGIONS, citiesIn } from "./cities";

export const SITE = {
  url: "https://www.transcargomovers.in",
  name: "Trans Cargo Packers and Movers",
  legalName: "Trans Cargo Packers and Movers",
  shortName: "Trans Cargo",
  alternateNames: [
    "Trans Cargo Packers and Movers Chandigarh",
    "Trans Cargo Movers and Packers",
    "TCPM",
  ],
  foundingYear: 2018,
  tagline: "Trusted packers and movers in Chandigarh",
  phone: {
    display: "+91 98129 14134",
    tel: "+919812914134",
    whatsapp: "919812914134",
  },
  secondaryPhone: {
    display: "+91 98888 47447",
    tel: "+919888847447",
  },
  email: "transcargo233@gmail.com",
  hours: "Open 24/7",
  logo: "/images/logo.png",
  social: {
    facebook: "https://www.facebook.com/transcargomoverss/",
    instagram: "https://www.instagram.com/transcargomoverschandigarh/",
    x: "https://x.com/transcargomover",
    linkedin: "https://www.linkedin.com/company/transcargomoverschandigarh/",
    pinterest: "https://www.pinterest.com/transcargomovers/",
  },
  twitterHandle: "@transcargomover",
} as const;

/**
 * Homepage title and description (also the layout defaults). Title under 60 characters
 * with the primary keyword first; description under 155 characters so it is not cut.
 */
export const HOME_TITLE = "Packers and Movers Chandigarh | Trans Cargo, Since 2018";
export const HOME_DESCRIPTION =
  "Trans Cargo Packers and Movers Chandigarh: insured household shifting, office relocation, car and bike transport and storage. 2,500+ moves. Free quote.";

export type Office = {
  label: string;
  street: string;
  locality: string;
  city: string;
  region: string;
  postalCode: string;
};

/**
 * Main office: the business's main Google Business Profile. Its NAP is the one used
 * sitewide (homepage, footer, schema). Town branches with their own profile live in
 * branches.ts and appear only on their own location pages.
 */
export const HEAD_OFFICE: Office = {
  label: "Head office · Manimajra",
  street: "Shop No. 2212, MariWala Town, Near Fouji Dhaba",
  locality: "Manimajra",
  city: "Chandigarh",
  region: "Chandigarh",
  postalCode: "160101",
};

export const officeAddress = (o: Office) => `${o.street}, ${o.locality}, ${o.city} - ${o.postalCode}`;

/** Google Maps search for the office (swap for the profile's share link once available). */
export const mapsLink = (o: Office) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${SITE.name}, ${officeAddress(o)}`)}`;

/** Map embed centred on the office address. */
export const mapEmbed = (o: Office) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(officeAddress(o))}&z=16&output=embed`;

export const whatsappLink = (text = "Hi Trans Cargo, I need a quote for shifting.") =>
  `https://wa.me/${SITE.phone.whatsapp}?text=${encodeURIComponent(text)}`;

/* ------------------------------------------------------------------ */
/* Services — slugs match the live site so existing rankings carry over */
/* ------------------------------------------------------------------ */

export type Service = {
  slug: string;
  name: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  /** Long-tail anchor bank for contextual links that point at this service page. */
  anchors: string[];
  /** Anchor templates for links between this service and a city page. `{city}` is replaced. */
  inCity: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "/household-shifting-services",
    name: "Household Shifting",
    title: "Household shifting services",
    description:
      "Complete home shifting in Chandigarh with room-by-room packing, careful loading and on-time delivery, from a 1 BHK to a full villa.",
    image: "/images/household-shifting.webp",
    alt: "Two Trans Cargo movers in navy uniforms carrying packed cartons through an apartment during household shifting",
    anchors: [
      "home shifting with room-by-room packing",
      "full house relocation service",
      "1 BHK to villa shifting",
      "door-to-door household goods moving",
      "our family home shifting team",
      "full home shifting for the rest of your household",
      "household shifting services in Chandigarh",
      "complete house shifting in Chandigarh",
      "packing and moving your whole home",
      "local and interstate home relocation",
      "shifting a flat or independent house",
      "household goods moving with unpacking",
    ],
    inCity: [
      "household shifting in {city}",
      "home shifting services in {city}",
      "house relocation in {city}",
      "{city} household goods shifting",
    ],
  },
  {
    slug: "/office-shifting-services",
    name: "Office Shifting",
    title: "Office shifting services",
    description:
      "Office relocation with minimal downtime. Furniture, IT equipment and files are packed, labelled and moved so your team is back at work fast.",
    image: "/images/office-shifting.webp",
    alt: "Trans Cargo movers carrying a bubble-wrapped office chair and a carton through an office during relocation",
    anchors: [
      "office relocation with minimal downtime",
      "commercial and corporate shifting",
      "IT equipment and workstation moving",
      "shop, showroom and office moving",
      "business relocation service",
      "corporate relocation for transferred staff",
      "office shifting services in Chandigarh",
      "office relocation across the tricity",
      "moving desks, files and IT equipment",
      "shop and showroom shifting",
      "corporate office moves from Chandigarh",
      "small business relocation",
    ],
    inCity: [
      "office shifting in {city}",
      "office relocation in {city}",
      "commercial shifting in {city}",
      "{city} office movers",
    ],
  },
  {
    slug: "/packing-moving-services",
    name: "Packing & Moving",
    title: "Packing and moving",
    description:
      "Trained packers use bubble wrap, foam, corrugated sheets and heavy-duty cartons to protect fragile, heavy and high-value items.",
    image: "/images/packing-moving.webp",
    alt: "Trans Cargo packer wrapping a ceramic vase in bubble wrap before a move",
    anchors: [
      "professional packing for fragile items",
      "carton and bubble-wrap packing by trained packers",
      "safe packing for furniture and appliances",
      "packing and unpacking service",
      "packing-only help for your move",
      "full-home packing by trained packers",
      "packing and moving services in Chandigarh",
      "fragile item packing with bubble wrap and foam",
      "labelled room-by-room packing",
      "packing help from trained packers",
      "safe packing for TVs, glass and crockery",
      "professional packers in Chandigarh",
    ],
    inCity: [
      "packing and moving in {city}",
      "professional packers in {city}",
      "packing services in {city}",
      "{city} packing and unpacking",
    ],
  },
  {
    slug: "/car-transportation-services",
    name: "Car Transportation",
    title: "Car transportation services",
    description:
      "Door-to-door car shifting from Chandigarh in enclosed carriers. Your car is inspected, secured and delivered on time at a fair price.",
    image: "/images/car-transport.webp",
    alt: "Car carrier truck transporting cars on a highway at sunset",
    anchors: [
      "door-to-door car shifting",
      "enclosed car carrier service",
      "car transport to another city",
      "insured car relocation",
      "vehicle shifting for cars and SUVs",
      "car carrier transport for the family car",
      "car transportation services from Chandigarh",
      "car shifting on an enclosed carrier",
      "shipping a car from Chandigarh",
      "door-to-door vehicle transport",
      "moving your car to a new city",
      "car carrier service in Chandigarh",
    ],
    inCity: [
      "car transport from {city}",
      "car shifting in {city}",
      "car carrier service in {city}",
      "{city} car transportation",
    ],
  },
  {
    slug: "/bike-transportation-services",
    name: "Bike Transportation",
    title: "Bike transportation",
    description:
      "Safe bike shifting for local and long-distance moves. Fully packed, securely loaded and delivered damage-free to your new address.",
    image: "/images/bike-transport.webp",
    alt: "Trans Cargo mover wrapping a motorcycle in bubble wrap and foam before bike transportation",
    anchors: [
      "bike shifting with protective packing",
      "two-wheeler transport to another city",
      "scooter and motorcycle shifting",
      "insured bike relocation",
      "long-distance bike transport from Chandigarh",
      "bike shipping to your new city",
      "bike transportation services",
      "motorcycle shifting from Chandigarh",
      "scooter transport between cities",
      "packed two-wheeler shifting",
      "bike moving with door pickup",
      "safe bike transport across India",
    ],
    inCity: [
      "bike transport from {city}",
      "bike shifting in {city}",
      "two-wheeler transport in {city}",
      "{city} bike transportation",
    ],
  },
  {
    slug: "/warehousing-services",
    name: "Warehousing & Storage",
    title: "Warehousing services",
    description:
      "Secure short and long-term storage in Chandigarh with 24/7 surveillance and climate control, for household goods or business stock.",
    image: "/images/warehousing.webp",
    alt: "Secure storage warehouse with racks of cartons, crates and wrapped furniture, checked by a Trans Cargo supervisor",
    anchors: [
      "household goods storage",
      "short-term storage between moves",
      "secure storage with 24/7 surveillance",
      "long-term storage for furniture and stock",
      "our storage and warehousing facility",
      "storage while you find a pet-friendly rental",
      "warehousing services in Chandigarh",
      "storage space for household goods in Chandigarh",
      "storing furniture during a move",
      "monthly storage for goods",
      "secure warehouse storage near Chandigarh",
      "storage for business stock and files",
    ],
    inCity: [
      "storage for moves from {city}",
      "warehousing for {city} customers",
      "household storage near {city}",
      "{city} goods storage",
    ],
  },  {
    slug: "/pet-moving-services",
    name: "Pet Relocation",
    title: "Pet relocation services",
    description:
      "Dogs and cats travel from Chandigarh in their own air-conditioned car, apart from the goods truck, with stops planned for water and walks.",
    // TEMP: swap for a pet photo (/images/pet-relocation.webp) once it is generated.
    image: "/images/truck-side.webp",
    alt: "Navy and white Trans Cargo moving truck on a highway near the Shivalik hills",
    anchors: [
      "moving your dog or cat on the same booking",
      "pet relocation for families on a job transfer",
      "pet shifting with travel crates and vet paperwork",
      "pet transport by road from Chandigarh",
      "dog and cat relocation to another city",
      "pet moving services",
      "pet relocation services in Chandigarh",
      "door-to-door pet relocation by road",
      "safe pet transport for dogs and cats",
      "moving a dog to a new city by car",
      "cat relocation from Chandigarh",
      "dog and cat transport in an AC car",
    ],
    inCity: [
      "pet relocation from {city}",
      "dog and cat shifting in {city}",
      "pet transport from {city}",
      "{city} pet moving",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Locations — full data (regions, neighbours, anchors) is in cities.ts */
/* ------------------------------------------------------------------ */

export type Place = { name: string; slug: string };

export const LOCATION_GROUPS: { region: string; places: Place[] }[] = REGIONS.map((r) => ({
  region: r.name,
  places: citiesIn(r.id).map(({ name, slug }) => ({ name, slug })),
}));

export const ALL_PLACES = LOCATION_GROUPS.flatMap((g) => g.places);

export const CHANDIGARH_AREAS = [
  "Sector 7–11",
  "Sector 15",
  "Sector 17",
  "Sector 22",
  "Sector 34",
  "Sector 35",
  "Sector 43",
  "Sector 44",
  "Manimajra",
  "IT Park",
  "Industrial Area Phase 1 & 2",
  "Dhanas",
];

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "#services", children: SERVICES.map((s) => ({ label: s.name, href: s.slug })) },
  { label: "Locations", href: "/location" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const COMPANY_LINKS = [
  { label: "About Us", href: "/about-us" },
  { label: "Why Choose Us", href: "/why-choose-us" },
  { label: "Working Process", href: "/working-process" },
  { label: "Locations", href: "/location" },
  { label: "Branches", href: "/branches" },
  { label: "Blog", href: "/blog" },
  { label: "Request a Quote", href: "/request-quote" },
  { label: "Contact Us", href: "/contact" },
];

/* ------------------------------------------------------------------ */
/* Homepage content                                                    */
/* ------------------------------------------------------------------ */

export const STATS = [
  { value: "2,500+", label: "Successful moves" },
  { value: "2,450+", label: "Satisfied clients" },
  { value: "100+", label: "Cities covered" },
  { value: "50+", label: "Skilled team members" },
];

export const HIGHLIGHTS = [
  "Household shifting",
  "Office relocation",
  "Car transportation",
  "Bike transportation",
  "Warehousing & storage",
  "Transit insurance",
  "Transparent pricing",
  "GPS-enabled vehicles",
  "24/7 support",
];

export const WHY_US = [
  {
    title: "Experienced moving experts",
    text: "Skilled relocation specialists handle a fragile antique and a heavy appliance with the same precision and care, from arrival to the last box.",
  },
  {
    title: "Reliable, on-time delivery",
    text: "A structured, proven process removes delays and prevents damage, and we keep you informed at every stage of the move.",
  },
  {
    title: "Complete end-to-end service",
    text: "Packing, loading, transport, unloading and unpacking under one roof, for a local shift in Chandigarh or a move across India.",
  },
  {
    title: "Customer-first support",
    text: "Our team helps before, during and after your move, and stays reachable 24/7 on call and WhatsApp.",
  },
];

export const PROCESS = [
  {
    title: "Get a free quote",
    text: "Share your shifting details, locations and requirements. We reply quickly with a transparent, no-obligation quote.",
  },
  {
    title: "Plan your move",
    text: "We build a moving plan around your schedule and budget, with packing, labour, vehicle and timing arranged in advance.",
  },
  {
    title: "Safe & secure moving",
    text: "Trained packers use premium materials and proper equipment, and your goods travel in GPS-enabled vehicles.",
  },
  {
    title: "Unpack & settle in",
    text: "At your new place we unload, unpack and arrange your belongings so you settle in quickly and stress-free.",
  },
];

/**
 * Indicative local shifting charges. Derived from the published range
 * (₹4,000 – ₹22,000 local, intercity from ₹8,000). Review before launch.
 */
export const PRICING = [
  { size: "1 RK / 1 BHK", local: "₹4,000 – ₹8,000", note: "Few cartons, basic furniture" },
  { size: "2 BHK", local: "₹7,000 – ₹12,000", note: "Most popular home size" },
  { size: "3 BHK", local: "₹10,000 – ₹16,000", note: "Full household with appliances" },
  { size: "4 BHK / Villa", local: "₹15,000 – ₹22,000", note: "Large homes, heavy furniture" },
  { size: "Intercity / interstate", local: "From ₹8,000", note: "Depends on distance & volume" },
];

export const INTERCITY_PRICING = [
  { size: "Room or PG shifting (local)", local: "₹1,500 – ₹4,000", note: "Single room or few cartons" },
  { size: "Chandigarh to Delhi NCR (1 BHK)", local: "₹8,000 – ₹18,000", note: "Packing, loading & ~250 km transport" },
  { size: "Chandigarh to Delhi NCR (2 BHK)", local: "₹14,000 – ₹30,000", note: "Includes furniture dismantling & refitting" },
  { size: "To Punjab, Haryana & Himachal", local: "₹9,000 – ₹24,000", note: "Patiala, Ambala, Shimla, Baddi, Kangra" },
  { size: "Office shifting (local / intercity)", local: "₹12,000 – ₹42,000", note: "Desks, IT systems & labelled files" },
  { size: "Car transport (open / enclosed)", local: "₹4,500 – ₹16,000", note: "Door-to-door carrier service" },
  { size: "Bike transport (bubble & foam packed)", local: "₹1,500 – ₹5,500", note: "Local & interstate bike shifting" },
];

export const RELOCATION_STANDARDS = [
  {
    tag: "Packing",
    title: "Multi-layer packing materials for fragile & wooden items",
    text: "Every household and office shift uses 5-ply heavy-duty cartons, bubble wrap, foam cushioning, corrugated sheet rolls and waterproof stretch film — protecting glassware, LED TVs and polished furniture through monsoon weather and Himachal hill routes.",
    href: "/packing-moving-services",
    linkText: "See packing and moving standards",
  },
  {
    tag: "Fleet",
    title: "Closed-body GPS trucks for narrow lanes & highways",
    text: "We match the vehicle to the lane: compact pickups for narrow Sector 15, Sector 22 and Manimajra streets or society basements, and 14 ft to 19 ft closed-body GPS containers for full 2–4 BHK and interstate moves.",
    href: "/blog/truck-no-entry-timings-house-shifting-chandigarh-mohali-zirakpur",
    linkText: "Check Chandigarh truck no-entry timings",
  },
  {
    tag: "Paperwork",
    title: "Written quote, GST invoice & transit insurance",
    text: "After a free home or video survey, you receive an itemised written estimate with no hidden stair or toll add-ons. Corporate and government employees get a valid GST bill, consignment note (bilty) and transit insurance policy.",
    href: "/blog/how-to-file-a-claim-if-goods-are-damaged-during-shifting",
    linkText: "Read about transit insurance & claims",
  },
  {
    tag: "Verification",
    title: "4 checks before hiring movers in Chandigarh",
    text: "Always verify a real local office (visit us in Manimajra), check active GST registration, insist on a written inventory-based quote instead of an unusually low verbal rate, and confirm unloading and unpacking terms upfront.",
    href: "/blog/trusted-packers-in-chandigarh-for-reliable-shifting-services-at-best-price",
    linkText: "How to verify trusted packers in Chandigarh",
  },
] as const;

export const PRICE_FACTORS = [
  "Distance between pickup and drop",
  "Volume of goods and home size",
  "Floor level and lift access",
  "Packing material and fragile items",
  "Add-ons: car/bike transport, storage, unpacking",
];

export const TESTIMONIALS = [
  {
    name: "Amit Verma",
    text: "Thank you to Trans Cargo Packers and Movers Chandigarh for the good work. They packed everything carefully and handed it over on time without any hassle. Very professional team.",
  },
  {
    name: "Sunita Kapoor",
    text: "My long-distance move was handled very well. They managed every step efficiently, from packing to unpacking, and the team was polite, skilled and very helpful.",
  },
  {
    name: "Vikram Singh",
    text: "A big thumbs up to Trans Cargo Packers and Movers Chandigarh. Fast, attentive and very pocket friendly. A very positive experience overall.",
  },
  {
    name: "Neha Gupta",
    text: "Their car transportation service is truly remarkable. My car arrived in immaculate condition without a single scratch on the exterior.",
  },
];

export const FAQS = [
  {
    q: "How much do packers and movers charge in Chandigarh?",
    a: "Local shifting within the Chandigarh tricity typically costs ₹4,000 to ₹22,000, depending on home size (1 BHK to villa), volume of goods, floor and lift access, and packing needs. Intercity moves start from about ₹8,000. Trans Cargo shares an itemised quote with no hidden charges before any work starts.",
  },
  {
    q: "Are my goods insured during shifting?",
    a: "Yes. Trans Cargo offers transit insurance that covers damage or loss during transportation on local, intercity and interstate moves, so your belongings stay protected from pickup to delivery.",
  },
  {
    q: "How early should I book packers and movers in Chandigarh?",
    a: "Book 3 to 7 days ahead for a local move and about 2 weeks ahead for a long-distance or interstate relocation. Same-day shifting is also available subject to availability, so call early in the day to confirm.",
  },
  {
    q: "Do you handle interstate and long-distance relocation?",
    a: "Yes. We move households and offices from Chandigarh to 100+ cities across India with safe packing, secure loading, GPS-enabled vehicles and timely delivery, whatever the distance.",
  },
  {
    q: "Can you transport my car and bike?",
    a: "Yes. Cars and bikes are inspected, protectively packed and moved in enclosed carriers so they reach the destination in the same condition, for both local and long-distance moves.",
  },
  {
    q: "Do you provide office shifting services in Chandigarh?",
    a: "Yes. We relocate office furniture, IT equipment, documents and other assets with careful planning and labelling, keeping downtime to a minimum so your team can resume work quickly.",
  },
  {
    q: "What packing materials do you use?",
    a: "We use heavy-duty cartons, bubble wrap, foam sheets, corrugated rolls and strong tapes, matched to each item. Fragile items get extra layers and are packed by trained staff.",
  },
  {
    q: "Is there a minimum load for hiring Trans Cargo?",
    a: "No. We take moves of every size, from a few items or a single room to a full house or office, with plans tailored to your needs and budget.",
  },
  {
    q: "Do you offer warehousing and storage in Chandigarh?",
    a: "Yes. Our storage facility has 24/7 surveillance, climate control and security systems for safe short-term or long-term storage of household goods and business stock.",
  },
  {
    q: "Which areas do you cover?",
    a: "Every sector of Chandigarh plus Mohali, Panchkula, Zirakpur, Kharar, New Chandigarh, Dera Bassi and Pinjore, along with Himachal Pradesh (Shimla, Solan, Baddi, Manali, Dharamshala and more), Punjab, Haryana and 100+ cities across India.",
  },
  {
    q: "Will you unpack and arrange items at my new home?",
    a: "Yes. Our team unpacks, clears the packing waste and places furniture and belongings as you direct, so your new home or office is ready to use quickly.",
  },
  {
    q: "Can I track my shipment during the move?",
    a: "Yes. You can follow the status of your goods during the move, and our support team is available 24/7 for updates and questions.",
  },
  {
    q: "Do you provide a GST bill and written quote for office or government transfers?",
    a: "Yes. Trans Cargo gives an itemised written quote after a free home or video survey, along with a GST invoice, consignment note (bilty) and transit insurance documents for corporate or government transfer reimbursement.",
  },
  {
    q: "How do you handle Chandigarh sector lanes and truck no-entry timings?",
    a: "We plan pickup and delivery around Chandigarh traffic windows and society gate hours, using compact pickups for narrow sector lanes or society basements and closed-body trucks for highway routes.",
  },
];
