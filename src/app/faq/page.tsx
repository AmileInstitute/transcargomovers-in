import Link from "next/link";
import { ArrowRightIcon, PlusIcon } from "@/components/icons";
import InfoPage from "@/components/page/InfoPage";
import { SectionHeading, cx } from "@/components/ui";
import { blogHref } from "@/lib/blog";
import { CITIES } from "@/lib/cities";
import { breadcrumbNode, faqNode, graph, webPageNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { PRICING, SITE } from "@/lib/site";

/*
 * Master FAQ hub. Each answer is written for this page (not copied from the page it
 * links to) and ends with a link to the page that covers the topic in full.
 */

const PATH = "/faq";
const TITLE = "Packers and Movers FAQ: Cost, Booking, Claims | Trans Cargo";
const DESCRIPTION =
  "Answers to what people ask before shifting with Trans Cargo in Chandigarh: charges, booking, packing, insurance, damage claims, vehicles, storage and pets.";
const CRUMBS = [{ name: "FAQ", path: PATH }];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

type Q = { q: string; a: string; more: { href: string; text: string } };
type Group = { id: string; nav: string; title: string; items: Q[] };

const local = PRICING.filter((p) => !p.size.startsWith("Intercity"));

const GROUPS: Group[] = [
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
    nav: "Vehicles, storage, pets",
    title: "Vehicles, storage and pets",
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
      {
        q: "Can you move my dog or cat?",
        a: "Yes. Pets travel in a separate air-conditioned car, never in the goods truck, with stops for water and a walk. For trains and flights we help you prepare the crate and the papers.",
        more: { href: "/pet-moving-services", text: "How we relocate dogs and cats" },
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

const ALL = GROUPS.flatMap((g) => g.items);

const jsonLd = graph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
  breadcrumbNode(PATH, CRUMBS),
  faqNode(PATH, ALL),
);

function Groups() {
  return (
    <>
      {GROUPS.map((g, i) => (
        <section
          key={g.id}
          id={g.id}
          aria-labelledby={`${g.id}-title`}
          className={cx("py-9 sm:py-16 lg:py-24", i % 2 ? "bg-white" : "bg-mist")}
        >
          <div className="container-x grid gap-5 sm:gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-40">
                <SectionHeading id={`${g.id}-title`} title={g.title} />
              </div>
            </div>
            <ul className="space-y-2 sm:space-y-2.5 lg:col-span-7">
              {g.items.map((f, j) => (
                <li key={f.q}>
                  <details
                    className="group rounded-xl bg-white ring-1 ring-line transition-shadow open:shadow-card open:ring-ink/10 sm:rounded-2xl"
                    open={i === 0 && j === 0}
                  >
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-3 px-4 py-3.5 text-left sm:gap-6 sm:px-6 sm:py-5">
                      <h3 className="text-[0.9rem] leading-snug font-semibold tracking-[-0.015em] text-ink sm:text-[1.02rem]">
                        {f.q}
                      </h3>
                      <span className="mt-[-2px] grid size-6 shrink-0 place-items-center rounded-full bg-mist text-ink transition-all duration-300 group-open:rotate-45 group-open:bg-navy-800 group-open:text-white sm:size-7">
                        <PlusIcon className="size-4" />
                      </span>
                    </summary>
                    <div className="-mt-1 px-4 pb-4 sm:px-6 sm:pr-16 sm:pb-6">
                      <p className="max-w-[680px] text-[0.84rem] leading-relaxed text-muted sm:text-[0.94rem]">{f.a}</p>
                      <Link
                        href={f.more.href}
                        className="mt-2.5 inline-flex items-center gap-1.5 text-[0.82rem] font-medium text-ink underline decoration-accent/50 decoration-[1.5px] underline-offset-[3px] transition-colors hover:text-accent sm:mt-3 sm:text-[0.9rem]"
                      >
                        {f.more.text} <ArrowRightIcon className="size-3.5" />
                      </Link>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}

export default function FaqPage() {
  return (
    <InfoPage
      jsonLd={jsonLd}
      crumbs={CRUMBS}
      h1="Questions about shifting with Trans Cargo"
      lead={`Straight answers to the ${ALL.length} questions customers ask us most before a move in or from Chandigarh, grouped by topic. Each one links to the page with the full detail.`}
      nav={GROUPS.map((g) => ({ id: g.id, nav: g.nav }))}
      top={<Groups />}
      topCount={0}
    />
  );
}
