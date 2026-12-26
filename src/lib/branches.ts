/**
 * Local branch offices, each with its own Google Business Profile (GBP).
 *
 * A branch is shown ONLY on the location pages listed in `pages`: its address,
 * phone and map go on those pages (office section, hero call button, an FAQ and
 * LocalBusiness schema), and nowhere else on the site. Keep `name`, `address`
 * and the phone number character-for-character identical to the GBP listing so
 * Google can match the website to the profile (NAP consistency).
 *
 * Details checked against the live Google Maps listings on 2026-11-12.
 */

export type Branch = {
  /** Used in the schema @id (`/#branch-<id>`). */
  id: string;
  /** Business name exactly as on the Google Business Profile. */
  name: string;
  /** Short place name used in headings, e.g. "Dhakoli, Zirakpur". */
  area: string;
  /** Address exactly as Google shows it on the profile. */
  address: string;
  /** The same address split up for schema.org PostalAddress. */
  postal: { street: string; locality: string; region: string; postalCode: string };
  phone: { display: string; tel: string };
  /** Share link of the Google Business Profile (opens the listing with directions and reviews). */
  mapsUrl: string;
  geo: { lat: number; lng: number };
  /** Rating and review count shown on the profile (checked 2026-12-26). Update both together. */
  google?: { rating: string; reviews: number };
  /** Location pages that show this branch. The first one is the profile's main landing page. */
  pages: string[];
};

export const BRANCHES: Branch[] = [
  {
    id: "zirakpur",
    // The profile spells it "zirakpur" in lower case; case does not affect NAP matching.
    // Google also appends a second city and PIN ("Chandigarh, Punjab 160104") to this address. It is left
    // out here because it contradicts the first one; correct it in the profile too.
    name: "Trans Cargo Packers And Movers Zirakpur",
    area: "Dhakoli, Zirakpur",
    address: "Shop No. 110/2 Dhakoli, Zirakpur, Punjab 140601",
    postal: { street: "Shop No. 110/2, Dhakoli", locality: "Zirakpur", region: "Punjab", postalCode: "140601" },
    phone: { display: "+91 78140 88582", tel: "+917814088582" },
    mapsUrl: "https://maps.app.goo.gl/SCu3PGDBj9oSuuE1A",
    geo: { lat: 30.6504708, lng: 76.843979 },
    google: { rating: "5.0", reviews: 70 },
    pages: ["/zirakpur", "/dhakoli"],
  },
  {
    id: "kharar",
    name: "Trans Cargo Packers And Movers",
    area: "Kharar",
    address: "Shop No. 99/2, Sector 124, Sunny Enclave, Kharar, Sahibzada Ajit Singh Nagar, Punjab 140301",
    postal: {
      street: "Shop No. 99/2, Sector 124, Sunny Enclave",
      locality: "Kharar",
      region: "Punjab",
      postalCode: "140301",
    },
    phone: { display: "+91 70095 56047", tel: "+917009556047" },
    mapsUrl: "https://maps.app.goo.gl/gnCbQXZwPUg4LP9bA",
    geo: { lat: 30.7551995, lng: 76.6632384 },
    pages: ["/kharar-mohali"],
  },
  {
    id: "patiala",
    name: "Trans Cargo Packers And Movers Patiala",
    area: "Patiala",
    address: "No. 122/2, Shop, Bank Colony, Patiala, Punjab 147001",
    postal: { street: "No. 122/2, Shop, Bank Colony", locality: "Patiala", region: "Punjab", postalCode: "147001" },
    phone: { display: "+91 70095 56047", tel: "+917009556047" },
    mapsUrl: "https://maps.app.goo.gl/D4V31fYuvKFzhVkz7",
    geo: { lat: 30.3357369, lng: 76.3835601 },
    pages: ["/patiala"],
  },
  {
    id: "firozpur",
    name: "Trans Cargo Packers And Movers Firozpur",
    area: "Firozpur",
    address: "Shop No. 102/2, Gobind Nagri, Cantonment Area, Firozpur, Punjab 152001",
    postal: {
      street: "Shop No. 102/2, Gobind Nagri, Cantonment Area",
      locality: "Firozpur",
      region: "Punjab",
      postalCode: "152001",
    },
    phone: { display: "+91 99153 24134", tel: "+919915324134" },
    mapsUrl: "https://maps.app.goo.gl/Ezp3gfZreiejh4hc8",
    geo: { lat: 30.9317642, lng: 74.6201934 },
    pages: ["/firozpur"],
  },
];

/** The branch shown on a location page, if that town has one. */
export const branchForPage = (path: string) => BRANCHES.find((b) => b.pages.includes(path));
