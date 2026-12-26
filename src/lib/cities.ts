/**
 * Location pages. Slugs match the live site exactly, never change them.
 *
 * - `km`      approximate road distance from Chandigarh (shown as "about X km").
 * - `areas`   one factual line about the localities / kind of moves in that place.
 * - `near`    geographic neighbours. A city page links only to these, not to all 23 others.
 * - `anchors` long-tail anchor bank for links that point AT this city. The first
 *             entries are handed out to neighbour pages (one each, so no two pages
 *             reuse the same anchor); the rest are for service pages and blog posts.
 *             The exact-match phrase sits last on purpose.
 */

export type RegionId = "tricity" | "himachal" | "punjab-haryana";

export type City = {
  slug: string;
  name: string;
  region: RegionId;
  km: number;
  areas: string;
  near: string[];
  anchors: string[];
};

export const REGIONS: { id: RegionId; name: string; heading: string; intro: string }[] = [
  {
    id: "tricity",
    name: "Chandigarh tricity",
    heading: "Chandigarh tricity and nearby towns",
    intro:
      "Local shifting inside the tricity is our everyday work: sector houses, society flats, PGs, shops and offices. Most of these moves are packed, loaded and delivered on the same day.",
  },
  {
    id: "himachal",
    name: "Himachal Pradesh",
    heading: "Himachal Pradesh",
    intro:
      "Moves into the hills need more planning than a plain-road shift: steeper approach roads, tighter turns and weather that can change the schedule. We plan the vehicle, packing and timing around the route to your town.",
  },
  {
    id: "punjab-haryana",
    name: "Punjab & Haryana",
    heading: "Punjab and Haryana",
    intro:
      "Highway moves from Chandigarh to towns across Punjab and Haryana, for family transfers, defence postings and business relocations.",
  },
];

export const CITIES: City[] = [
  /* ---------------------------- Tricity ---------------------------- */
  {
    slug: "/mohali",
    name: "Mohali",
    region: "tricity",
    km: 10,
    areas: "Phases 1 to 11, Sectors 66 to 82, Aerocity and IT City.",
    near: ["/kharar-mohali", "/new-chandigarh", "/zirakpur", "/panchkula"],
    anchors: [
      "house shifting in Mohali's phases and sectors",
      "movers for Aerocity and IT City, Mohali",
      "flat and kothi shifting in Mohali",
      "shifting between Chandigarh and Mohali",
      "local movers in SAS Nagar (Mohali)",
      "packers and movers in Mohali",
    ],
  },
  {
    slug: "/panchkula",
    name: "Panchkula",
    region: "tricity",
    km: 12,
    areas: "Sectors 1 to 28, Mansa Devi Complex (MDC) and the Industrial Area.",
    near: ["/pinjore", "/zirakpur", "/mohali"],
    anchors: [
      "house shifting across Panchkula sectors",
      "movers near Mansa Devi Complex, Panchkula",
      "Chandigarh to Panchkula shifting",
      "home and office relocation in Panchkula",
      "local shifting services in Panchkula",
      "packers and movers in Panchkula",
    ],
  },
  {
    slug: "/zirakpur",
    name: "Zirakpur",
    region: "tricity",
    km: 12,
    areas: "High-rise societies on VIP Road, Patiala Road and the Ambala highway, plus Peer Muchalla.",
    near: ["/dhakoli", "/dera-bassi", "/panchkula", "/mohali"],
    anchors: [
      "flat shifting on VIP Road and Patiala Road, Zirakpur",
      "movers for Zirakpur high-rise societies",
      "shifting from Chandigarh to Zirakpur",
      "local house shifting in Zirakpur",
      "packers for Peer Muchalla and Zirakpur flats",
      "apartment movers in Zirakpur",
      "the Zirakpur home relocation team",
      "Zirakpur society-to-society shifting",
      "packers and movers in Zirakpur",
    ],
  },
  {
    slug: "/kharar-mohali",
    name: "Kharar",
    region: "tricity",
    km: 20,
    areas: "Sunny Enclave, Landran Road and the societies along the Kharar–Kurali road.",
    near: ["/mohali", "/new-chandigarh", "/zirakpur"],
    anchors: [
      "movers for Sunny Enclave and Landran Road, Kharar",
      "house shifting in Kharar, Mohali",
      "student and PG shifting around Kharar",
      "Chandigarh to Kharar shifting",
      "flat relocation services in Kharar",
      "packers and movers in Kharar",
    ],
  },
  {
    slug: "/new-chandigarh",
    name: "New Chandigarh",
    region: "tricity",
    km: 15,
    areas: "Mullanpur, Omaxe, Eco City and the new township sectors.",
    near: ["/kharar-mohali", "/mohali", "/baddi"],
    anchors: [
      "movers in New Chandigarh (Mullanpur)",
      "packers for Omaxe and Eco City, New Chandigarh",
      "house shifting to New Chandigarh",
      "villa and flat relocation in Mullanpur",
      "shifting from Chandigarh to New Chandigarh",
      "packers and movers in New Chandigarh",
      "packers and movers New Chandigarh",
    ],
  },
  {
    slug: "/dhakoli",
    name: "Dhakoli",
    region: "tricity",
    km: 14,
    areas: "Society flats along Old Ambala Road, between Zirakpur and Panchkula.",
    near: ["/zirakpur", "/panchkula", "/dera-bassi"],
    anchors: [
      "society flat shifting in Dhakoli, Zirakpur",
      "movers on Old Ambala Road, Dhakoli",
      "Dhakoli house shifting near Panchkula",
      "local movers for Dhakoli apartments",
      "shifting from Chandigarh to Dhakoli",
      "packers and movers in Dhakoli",
    ],
  },
  {
    slug: "/dera-bassi",
    name: "Dera Bassi",
    region: "tricity",
    km: 22,
    areas: "Homes and industrial units along the Chandigarh–Ambala highway and Barwala Road.",
    near: ["/zirakpur", "/dhakoli", "/ambala-cantt", "/patiala"],
    anchors: [
      "household and factory goods shifting in Dera Bassi",
      "movers on the Chandigarh–Ambala highway at Dera Bassi",
      "home relocation in Dera Bassi",
      "industrial and household movers in Dera Bassi",
      "shifting from Chandigarh to Dera Bassi",
      "packers and movers in Dera Bassi",
    ],
  },
  {
    slug: "/pinjore",
    name: "Pinjore",
    region: "tricity",
    km: 22,
    areas: "The Pinjore–Kalka belt, the last plains stop before the Himachal hills.",
    near: ["/panchkula", "/baddi", "/dharampur"],
    anchors: [
      "house shifting in the Pinjore–Kalka belt",
      "movers for Pinjore and Kalka",
      "home relocation in Pinjore, near Panchkula",
      "shifting from Chandigarh to Pinjore",
      "local movers in Pinjore",
      "packers and movers in Pinjore",
    ],
  },

  /* ------------------------ Himachal Pradesh ----------------------- */
  {
    slug: "/shimla",
    name: "Shimla",
    region: "himachal",
    km: 116,
    areas: "Sanjauli, New Shimla, Chhota Shimla and the steep, narrow lanes off the main roads.",
    near: ["/solan", "/mandi", "/dharampur"],
    anchors: [
      "house shifting on Shimla's hill roads",
      "Chandigarh to Shimla shifting",
      "movers for Sanjauli, New Shimla and Chhota Shimla",
      "home relocation to Shimla",
      "household goods transport to Shimla",
      "packers and movers in Shimla",
    ],
  },
  {
    slug: "/solan",
    name: "Solan",
    region: "himachal",
    km: 69,
    areas: "Solan town, Saproon and Chambaghat on the Kalka–Shimla highway.",
    near: ["/dharampur", "/shimla", "/baddi"],
    anchors: [
      "Chandigarh to Solan house shifting",
      "movers for Solan town and Saproon",
      "home relocation in Solan district",
      "household shifting services in Solan",
      "student and family moves to Solan",
      "packers and movers in Solan",
    ],
  },
  {
    slug: "/baddi",
    name: "Baddi",
    region: "himachal",
    km: 40,
    areas: "The Baddi–Barotiwala industrial belt, with pharma and factory staff housing.",
    near: ["/nalagarh", "/pinjore", "/solan"],
    anchors: [
      "employee relocation to the Baddi industrial area",
      "house shifting in Baddi and Barotiwala",
      "Chandigarh to Baddi shifting",
      "movers for Baddi pharma and factory staff",
      "household and office relocation in Baddi",
      "packers and movers in Baddi",
    ],
  },
  {
    slug: "/nalagarh",
    name: "Nalagarh",
    region: "himachal",
    km: 49,
    areas: "Nalagarh town and the industrial units on the Baddi–Nalagarh road.",
    near: ["/baddi", "/solan", "/new-chandigarh"],
    anchors: [
      "movers for the Baddi–Nalagarh industrial belt",
      "house shifting in Nalagarh",
      "Chandigarh to Nalagarh shifting",
      "home relocation to Nalagarh",
      "household goods transport to Nalagarh",
      "packers and movers in Nalagarh",
    ],
  },
  {
    slug: "/dharampur",
    name: "Dharampur",
    region: "himachal",
    km: 51,
    areas: "Dharampur in Solan district, on the Kalka–Shimla highway near the Kasauli turn.",
    near: ["/solan", "/pinjore", "/shimla"],
    anchors: [
      "movers on the Kalka–Shimla highway at Dharampur",
      "house shifting to Dharampur and the Kasauli road",
      "Chandigarh to Dharampur shifting",
      "household movers near Kasauli",
      "home relocation to Dharampur, Solan",
      "packers and movers in Dharampur",
    ],
  },
  {
    slug: "/mandi",
    name: "Mandi",
    region: "himachal",
    km: 164,
    areas: "Mandi town on the Chandigarh–Manali highway, and the IIT Mandi campus at Kamand.",
    near: ["/kullu", "/hamirpur", "/shimla"],
    anchors: [
      "Chandigarh to Mandi house shifting",
      "home relocation to Mandi, Himachal",
      "movers for Mandi town and IIT Mandi",
      "household goods transport to Mandi",
      "shifting services in Mandi",
      "packers and movers in Mandi",
    ],
  },
  {
    slug: "/kullu",
    name: "Kullu",
    region: "himachal",
    km: 229,
    areas: "Kullu town, Dhalpur and Bhuntar in the Kullu valley.",
    near: ["/manali", "/mandi"],
    anchors: [
      "house shifting in Kullu and Bhuntar",
      "Chandigarh to Kullu shifting",
      "home relocation to the Kullu valley",
      "household goods transport to Kullu",
      "movers for homes and hotels in Kullu",
      "packers and movers in Kullu",
    ],
  },
  {
    slug: "/manali",
    name: "Manali",
    region: "himachal",
    km: 270,
    areas: "Manali town and Old Manali: homes, cottages, homestays and hotels.",
    near: ["/kullu", "/mandi"],
    anchors: [
      "home and hotel goods shifting in Manali",
      "Chandigarh to Manali shifting",
      "house relocation to Manali",
      "movers for Manali homestays and cottages",
      "household goods transport to Manali",
      "packers and movers in Manali",
    ],
  },
  {
    slug: "/hamirpur",
    name: "Hamirpur",
    region: "himachal",
    km: 159,
    areas: "Hamirpur town and the NIT Hamirpur campus area.",
    near: ["/mandi", "/palampur", "/dharamshala"],
    anchors: [
      "Chandigarh to Hamirpur shifting",
      "house shifting in Hamirpur, Himachal",
      "movers for Hamirpur town and the NIT campus",
      "home relocation to Hamirpur",
      "household goods transport to Hamirpur",
      "packers and movers in Hamirpur",
    ],
  },
  {
    slug: "/palampur",
    name: "Palampur",
    region: "himachal",
    km: 229,
    areas: "Palampur town, the tea-garden belt and the agricultural university area.",
    near: ["/dharamshala", "/kangra", "/hamirpur"],
    anchors: [
      "Chandigarh to Palampur shifting",
      "house shifting in Palampur",
      "home relocation to Palampur in the Kangra valley",
      "household goods transport to Palampur",
      "movers for Palampur homes and campuses",
      "packers and movers in Palampur",
    ],
  },
  {
    slug: "/dharamshala",
    name: "Dharamshala",
    region: "himachal",
    km: 252,
    areas: "Lower Dharamshala, Kotwali Bazaar, Sidhbari and McLeod Ganj.",
    near: ["/kangra", "/palampur"],
    anchors: [
      "house shifting in Dharamshala and McLeod Ganj",
      "Chandigarh to Dharamshala shifting",
      "movers for Sidhbari and lower Dharamshala",
      "home relocation to Dharamshala",
      "household goods transport to Dharamshala",
      "packers and movers in Dharamshala",
    ],
  },
  {
    slug: "/kangra",
    name: "Kangra",
    region: "himachal",
    km: 237,
    areas: "Kangra town and Gaggal, a short drive below Dharamshala.",
    near: ["/dharamshala", "/palampur", "/hamirpur"],
    anchors: [
      "house shifting in Kangra town",
      "Chandigarh to Kangra shifting",
      "movers for Kangra and Gaggal",
      "home relocation to Kangra, Himachal",
      "household goods transport to Kangra",
      "packers and movers in Kangra",
    ],
  },

  /* ------------------------ Punjab & Haryana ----------------------- */
  {
    slug: "/patiala",
    name: "Patiala",
    region: "punjab-haryana",
    km: 70,
    areas: "Urban Estate, Model Town and the Punjabi University side of the city.",
    near: ["/dera-bassi", "/ambala-cantt", "/zirakpur"],
    anchors: [
      "house shifting in Patiala's Urban Estate and Model Town",
      "Chandigarh to Patiala shifting",
      "movers for Patiala families and students",
      "home relocation in Patiala",
      "household and office shifting in Patiala",
      "packers and movers in Patiala",
    ],
  },
  {
    slug: "/ambala-cantt",
    name: "Ambala Cantt",
    region: "punjab-haryana",
    km: 47,
    areas: "Ambala Cantonment and Ambala City, with frequent defence and railway transfers.",
    near: ["/dera-bassi", "/zirakpur", "/patiala"],
    anchors: [
      "defence transfer shifting in Ambala Cantonment",
      "Chandigarh to Ambala shifting",
      "movers for Ambala Cantt and Ambala City",
      "house shifting in Ambala Cantt",
      "home relocation to Ambala",
      "packers and movers in Ambala Cantt",
    ],
  },
  {
    slug: "/firozpur",
    name: "Firozpur",
    region: "punjab-haryana",
    km: 230,
    areas: "Firozpur city and cantonment, in Punjab's border belt.",
    near: ["/fazilka", "/patiala"],
    anchors: [
      "house shifting in Firozpur city and cantonment",
      "Chandigarh to Firozpur shifting",
      "movers for transfers to Firozpur",
      "home relocation to Firozpur, Punjab",
      "household goods transport to Firozpur",
      "packers and movers in Firozpur",
    ],
  },
  {
    slug: "/fazilka",
    name: "Fazilka",
    region: "punjab-haryana",
    km: 310,
    areas: "Fazilka town, the far south-west corner of Punjab.",
    near: ["/firozpur"],
    anchors: [
      "long-distance movers for Fazilka",
      "Chandigarh to Fazilka shifting",
      "house shifting in Fazilka",
      "home relocation to Fazilka, Punjab",
      "household goods transport to Fazilka",
      "packers and movers in Fazilka",
    ],
  },
];

export const citiesIn = (region: RegionId) => CITIES.filter((c) => c.region === region);

export const cityBySlug = (slug: string) => CITIES.find((c) => c.slug === slug);
