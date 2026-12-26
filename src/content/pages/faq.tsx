import { blogHref } from "@/lib/blog";
import { CITIES } from "@/lib/cities";
import { PRICING, SITE } from "@/lib/site";

/**
 * Content of /faq: metadata, headline, sections and FAQs. The page file
 * (src/app/faq/page.tsx) lays it out; /llms-full.txt reads the same data.
 */

/*
 * Master FAQ hub. Each answer is written for this page (not copied from the page it
 * links to) and ends with a link to the page that covers the topic in full.
 */
export const PATH = "/faq";

export const TITLE = "Packers and Movers FAQ: Cost, Booking, Claims | Trans Cargo";

export const DESCRIPTION =
  "Answers to what people ask before shifting with Trans Cargo in Chandigarh: charges, booking, packing, insurance, damage claims, vehicle transport and storage.";

export const CRUMBS = [{ name: "FAQ", path: PATH }];

export type Q = { q: string; a: string; more: { href: string; text: string } };

export type Group = { id: string; nav: string; title: string; items: Q[] };

export const local = PRICING.filter((p) => !p.size.startsWith("Intercity"));

export const GROUPS: Group[] = [
  {
    id: "booking",
    nav: "Booking",
    title: "Booking and quotes",
    items: [
      {
        q: "How do I book Trans Cargo for a move?",
        a: `Call or WhatsApp ${SITE.phone.display}, fill in the quote form on the website, or visit our head office in Manimajra. We survey the goods, send a written quote, and fix the date once you accept it.`,
        more: { href: "/request-quote", text: "Send your details for a free quote" },
      },
      {
        q: "How far ahead should I book packers and movers?",
        a: "Book 3 to 7 days ahead for a local move inside the Chandigarh tricity, and about two weeks ahead for a long-distance or interstate move. Dates at the end and start of the month fill up first.",
        more: { href: "/contact", text: "Ways to reach our team" },
      },
      {
        q: "Do you do same-day shifting?",
        a: "Yes, when a crew and a vehicle are free that day. Call early in the morning with both addresses and the size of the move, and you will know straight away whether it can be done.",
        more: { href: "/request-quote", text: "Ask for a same-day quote" },
      },
      {
        q: "Can you shift an office over a weekend?",
        a: "Yes. Packing can start on Friday evening once your IT team has shut the systems down, and the office is moved, set up and ready for testing by Sunday, so staff start work on Monday. Tell us the building's permitted hours for goods movement when you ask for the quote.",
        more: { href: blogHref("weekend-office-move"), text: "A 48-hour plan for an IT Park office move" },
      },
      {
        q: "Can you shift a shop or showroom overnight?",
        a: "Yes. We pack after closing time, load from the back lane or market parking at night and set up the racks, counters and stock before opening, so most shops lose one trading day or none. Tell us the hours your market allows goods to move when you ask for the quote.",
        more: { href: blogHref("shifting-shop-showroom"), text: "A night-move plan for a sector market shop" },
      },
      {
        q: "When is the best time to move to Kullu or Manali?",
        a: "Late October to about 20 December, or April to mid-May. Those weeks miss the monsoon, the July-to-October apple harvest that fills the Mandi–Kullu highway with fruit trucks, and the summer and New Year tourist rush in Manali. For a move between July and September, plan two spare days.",
        more: { href: blogHref("best-time-to-move-to-kullu"), text: "A month-by-month calendar for the Kullu–Manali road" },
      },
      {
        q: "Can you move household goods to Leh for a posting?",
        a: "Trucks reach Leh only while the passes are open: via Manali roughly from late May to October, and via Srinagar roughly from April to December. June and September are the easiest months. If you must join earlier, your goods can wait in storage in Chandigarh and follow once heavy vehicles are allowed through.",
        more: { href: blogHref("moving-household-goods-to-leh"), text: "Road windows and what to send to Leh" },
      },
      {
        q: "Are the survey and the quote free?",
        a: "Yes. Seeing your goods and preparing a written quote costs nothing, and you are under no obligation to book after receiving it.",
        more: { href: "/working-process", text: "What happens at each stage of a move" },
      },
      {
        q: "Is there a minimum size of move?",
        a: "No. We move a few items or a single room as well as full houses and offices, and the price follows the vehicle and the hours the job actually needs.",
        more: { href: "/household-shifting-services", text: "House shifting of every size" },
      },
    ],
  },
  {
    id: "cost",
    nav: "Cost",
    title: "Charges and cost",
    items: [
      {
        q: "How much does local shifting cost in Chandigarh?",
        a: `Typical local charges are ${local[0].local} for a ${local[0].size}, ${local[1].local} for a ${local[1].size}, ${local[2].local} for a ${local[2].size} and ${local[3].local} for a ${local[3].size}. The exact figure depends on the amount of goods, floors, lift access and packing.`.replace(/ – /g, " to "),
        more: { href: blogHref("what-does-it-actually-cost"), text: "Shifting charges in Chandigarh, explained" },
      },
      {
        q: "What makes a move cost more?",
        a: "Distance, the amount of goods, stairs instead of a lift, full packing, a truck that cannot park near the door, and add-ons such as vehicle transport or storage. Peak dates at the end of the month can also cost more.",
        more: { href: "/request-quote", text: "Details that keep your quote accurate" },
      },
      {
        q: "Do you give a GST bill?",
        a: `Yes. You get an itemised written quote before the move and a GST bill after it, along with the consignment note, which companies and government departments ask for with a transfer claim. Our GSTIN is ${SITE.gstin}, and you can look up any GSTIN on the government portal, gst.gov.in.`,
        more: { href: blogHref("trusted-packers-in-chandigarh"), text: "How to verify a moving company" },
      },
      {
        q: "Does moving to a hill town cost more?",
        a: "Usually yes, compared with the same distance on plain roads. Hill routes take longer, need a vehicle suited to steep roads, and goods sometimes have to be carried by hand where a truck cannot reach the door.",
        more: { href: "/location", text: "Towns we move to in Himachal, Punjab and Haryana" },
      },
    ],
  },
  {
    id: "packing",
    nav: "Packing",
    title: "Packing and moving day",
    items: [
      {
        q: "What packing materials do you use?",
        a: "Heavy-duty cartons, bubble wrap, foam sheets, corrugated rolls, stretch wrap and strong tape, chosen per item. Glass, electronics and artwork get extra layers and are packed by trained packers.",
        more: { href: "/packing-moving-services", text: "How each kind of item is packed" },
      },
      {
        q: "What cannot go in the moving truck?",
        a: "LPG cylinders, petrol, diesel, paint, chemicals and other flammable items cannot travel in the truck. Keep cash, jewellery, original documents and medicines with you rather than in the cartons.",
        more: { href: "/household-shifting-services", text: "Getting your home ready for moving day" },
      },
      {
        q: "Do I need an e-way bill to shift household goods within the tricity?",
        a: "No. Used personal and household effects are exempt from the e-way bill under GST Rule 138(14), even on a move from Chandigarh to Mohali or Panchkula. The truck carries a packing list, the consignment note and your self-declaration instead. New goods with a shop invoice over ₹50,000 are the exception.",
        more: { href: blogHref("e-way-bill-household"), text: "E-way bill rules for a tricity house move" },
      },
      {
        q: "Does my business need a new GST registration if the office moves from Chandigarh to Mohali?",
        a: "Yes. Chandigarh and Punjab are separate GST territories, so the business registers afresh in Punjab and cancels its Chandigarh registration after the move. A move to Panchkula, in Haryana, works the same way. Your CA files the forms, and we plan the moving weekend around the date the new registration comes through.",
        more: { href: blogHref("shifting-office-chandigarh"), text: "Why an office leaving Chandigarh needs a new GST registration" },
      },
      {
        q: "How long does a local move take?",
        a: "Most local moves inside the Chandigarh tricity are packed, moved and delivered on the same day. A large house with full packing can take longer, and the timing is planned with you when the quote is prepared.",
        more: { href: "/working-process", text: "How a move runs from packing to delivery" },
      },
      {
        q: "Will you unpack at the new home?",
        a: "Yes. The team unloads, unpacks, places furniture where you want it and takes away the packing waste, so the house is usable the same day.",
        more: { href: "/household-shifting-services", text: "What full home shifting includes" },
      },
    ],
  },
  {
    id: "insurance",
    nav: "Insurance",
    title: "Insurance and damage",
    items: [
      {
        q: "Are my goods insured during shifting?",
        a: "Transit insurance is available for your goods while they are on the road, covering damage or loss during transport. Ask for it when you get your quote, and photograph valuable items before they are packed.",
        more: { href: "/why-choose-us", text: "What to ask any mover about insurance" },
      },
      {
        q: "What should I do if something is damaged?",
        a: "Check the goods with our team at delivery, write any damage on the delivery receipt before you sign it, take photos and tell us straight away. Photos taken before packing make the claim much easier to settle.",
        more: { href: blogHref("how-to-file-a-claim"), text: "How to file a damage claim after shifting" },
      },
    ],
  },
  {
    id: "vehicles",
    nav: "Vehicles and storage",
    title: "Vehicles and storage",
    items: [
      {
        q: "Can you move my car and bike?",
        a: "Yes. Cars travel on open or enclosed car carriers and bikes are packed in foam and wrap before loading. Both can go on the same booking as the household goods.",
        more: { href: "/car-transportation-services", text: "Car transport on a carrier from Chandigarh" },
      },
      {
        q: "Do you offer storage?",
        a: "Yes. Goods can be stored for a few days or for months, in a facility with 24/7 surveillance, when the new home is not ready or you are moving in stages.",
        more: { href: "/warehousing-services", text: "Storage for household goods and business stock" },
      },
    ],
  },
  {
    id: "areas",
    nav: "Areas and offices",
    title: "Areas and offices",
    items: [
      {
        q: "Which areas do you cover?",
        a: `Every sector of Chandigarh and ${CITIES.length} towns around it, including Mohali, Panchkula, Zirakpur, Kharar, Shimla, Solan, Manali, Patiala and Ambala Cantt, plus moves from Chandigarh to more than 100 cities across India.`,
        more: { href: "/location", text: "All the towns we serve" },
      },
      {
        q: "Do you have offices outside Chandigarh?",
        a: "Yes. Besides the head office in Manimajra, there are local offices in Dhakoli (Zirakpur), Kharar, Patiala and Firozpur, each with its own phone number.",
        more: { href: "/branches", text: "Addresses and maps of every office" },
      },
      {
        q: "Can I follow my goods during the move?",
        a: `Yes. Our vehicles are GPS-enabled, and you can call or WhatsApp ${SITE.phone.display} at any hour for an update on where your goods are.`,
        more: { href: "/contact", text: "Contact the team" },
      },
    ],
  },
];

export const ALL = GROUPS.flatMap((g) => g.items);

/** The page's H1 and the answer-first lead under it. */
export const H1 = "Questions about shifting with Trans Cargo";

export const LEAD = `Straight answers to the ${ALL.length} questions customers ask us most before a move in or from Chandigarh, grouped by topic. Each one links to the page with the full detail.`;
