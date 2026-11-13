import { type FaqItem } from "@/components/page/FaqList";
import { CITIES, citiesIn } from "@/lib/cities";
import { HEAD_OFFICE, officeAddress } from "@/lib/site";

/**
 * Content of /location: metadata, headline, sections and FAQs. The page file
 * (src/app/location/page.tsx) lays it out; /llms-full.txt reads the same data.
 */

export const PATH = "/location";

export const TITLE = "Packers and Movers Service Areas | Trans Cargo Chandigarh";

export const DESCRIPTION = `Trans Cargo serves ${CITIES.length} towns from Chandigarh: Mohali, Panchkula, Zirakpur, Shimla, Solan, Baddi, Manali, Patiala and more. Find your area, get a free quote.`;

export const CRUMBS = [{ name: "Service areas", path: PATH }];

export const FAQS: FaqItem[] = [
  {
    q: "Which areas do Trans Cargo packers and movers cover?",
    a: `We cover every sector of Chandigarh and ${CITIES.length} surrounding towns: ${citiesIn("tricity")
      .map((c) => c.name)
      .join(", ")} around the tricity; ${citiesIn("himachal")
      .map((c) => c.name)
      .join(", ")} in Himachal Pradesh; and ${citiesIn("punjab-haryana")
      .map((c) => c.name)
      .join(", ")} in Punjab and Haryana.`,
  },
  {
    q: "My town is not on this list. Can you still move me?",
    a: "Yes. The towns listed here are the ones we move to most often. We also relocate households, offices and vehicles from Chandigarh to 100+ cities across India. Call or WhatsApp us with both addresses and we will confirm availability and price.",
  },
  {
    q: "Do you only move out of Chandigarh, or into it as well?",
    a: "Both. We shift homes and offices out of the tricity, into it, and between the towns listed here, for example from Mohali to Shimla or from Solan back to Chandigarh. Share your pickup and delivery addresses to get a quote for your exact route.",
  },
  {
    q: "Does it cost more to move to a hill town in Himachal?",
    a: "Usually yes, compared with the same distance on plain roads. Hill routes take longer, need a vehicle suited to steep and narrow roads, and sometimes goods must be carried by hand where a truck cannot reach the door. Your written quote shows the full cost before you book.",
  },
  {
    q: "How long does delivery take?",
    a: "Local moves inside the Chandigarh tricity are normally packed, moved and delivered on the same day. For Himachal, Punjab and Haryana, the delivery date depends on distance, road conditions and the size of your move, and it is confirmed in your quote.",
  },
  {
    q: "Where are your offices?",
    a: `Our head office is at ${officeAddress(HEAD_OFFICE)}. Some towns, such as Zirakpur and Kharar, also have a local office, shown on that town's page. Our team is reachable on call and WhatsApp 24/7.`,
  },
];

/** The page's H1 and the answer-first lead under it. */
export const H1 = "Packers and movers service areas around Chandigarh";

export const LEAD = (
  <>
    Trans Cargo moves homes, offices and vehicles across every sector of Chandigarh and {CITIES.length} towns
    in the tricity, Himachal Pradesh, Punjab and Haryana. Pick your town to see how we work there.
  </>
);
