import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { A } from "@/components/page/Blocks";
import { OfficeDetails } from "@/components/page/BranchOffice";
import type { FaqItem } from "@/components/page/FaqList";
import InfoPage from "@/components/page/InfoPage";
import type { Section } from "@/content/types";
import { serviceLink } from "@/lib/links";
import { REF, breadcrumbNode, faqNode, graph, webPageNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { HEAD_OFFICE, SERVICES, SITE, mapEmbed, mapsLink, officeAddress, whatsappLink } from "@/lib/site";

const PATH = "/contact";
const TITLE = "Contact Trans Cargo Packers and Movers Chandigarh";
const DESCRIPTION = `Call or WhatsApp ${SITE.phone.display} any time, email ${SITE.email}, or visit our head office in Manimajra, Chandigarh. Free moving quotes.`;
const CRUMBS = [{ name: "Contact", path: PATH }];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const SECTIONS: Section[] = [
  {
    id: "what-to-share",
    nav: "What to tell us",
    title: "What to tell us when you get in touch",
    intro: "With these details in the first message, we can usually tell you the next step on the same call.",
    blocks: [
      {
        kind: "checklist",
        items: [
          "Where you are moving from and to, with the floor and whether there is a lift",
          "The size of the home or office, or a rough list of the bigger items",
          "Anything heavy, fragile or valuable, such as a piano, a large TV or glass furniture",
          "A car, bike or pet that needs to move as well",
          "Your preferred date, and whether it can move by a day or two",
          "Whether you want us to pack, or only to load and move",
        ],
      },
      {
        kind: "text",
        body: [
          <>
            If you already know what you need, the{" "}
            <A href="/request-quote">free moving quote form</A> takes under a minute, and our team calls you back.
          </>,
        ],
      },
    ],
  },
  {
    id: "when",
    nav: "When to call",
    title: "When to get in touch",
    blocks: [
      {
        kind: "table",
        caption: "How far ahead to contact us",
        head: ["Type of move", "Contact us"],
        rows: [
          ["Local move inside the tricity", "3 to 7 days before the moving date."],
          ["Long-distance or interstate move", "About 2 weeks before, so the vehicle and crew can be planned."],
          ["Same-day shifting", "Early in the morning. It depends on a crew and vehicle being free that day."],
          ["Moving at the end or start of a month", "As early as you can. These dates fill up first."],
        ],
      },
      {
        kind: "text",
        body: [
          <>
            Moving from Zirakpur, Kharar, Patiala or Firozpur? Those towns have their own local office, listed with
            phone numbers and maps on <A href="/branches">our branch offices page</A>.
          </>,
        ],
      },
    ],
  },
];

const FAQS: FaqItem[] = [
  {
    q: "What is the Trans Cargo phone number?",
    a: `Call or WhatsApp ${SITE.phone.display}. The number is answered 24 hours a day, including weekends, for quotes, bookings and updates on a move that is already on the road.`,
  },
  {
    q: "Where is your office in Chandigarh?",
    a: `Our head office is at ${officeAddress(HEAD_OFFICE)}. Please call before you visit, so that someone who can discuss your move is there to meet you.`,
  },
  {
    q: "Can I get a quote on WhatsApp?",
    a: `Yes. Send your pickup and drop locations, the size of the home and your moving date to ${SITE.phone.display} on WhatsApp. Photos of the larger items help us understand the move faster.`,
  },
  {
    q: "Do you have offices outside Chandigarh?",
    a: "Yes. Besides the head office in Manimajra, we have local offices in Dhakoli (Zirakpur), Kharar, Patiala and Firozpur. Their addresses and phone numbers are on our branches page.",
  },
];

const jsonLd = graph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, type: "ContactPage", extra: { mainEntity: REF.business } }),
  breadcrumbNode(PATH, CRUMBS),
  faqNode(PATH, FAQS),
);

const METHODS = [
  {
    label: "Call",
    value: SITE.phone.display,
    note: "Answered 24/7",
    href: `tel:${SITE.phone.tel}`,
    Icon: PhoneIcon,
  },
  {
    label: "WhatsApp",
    value: SITE.phone.display,
    note: "Send your move details or photos",
    href: whatsappLink(),
    Icon: WhatsAppIcon,
    external: true,
  },
  {
    label: "Email",
    value: SITE.email,
    note: "For detailed lists and company moves",
    href: `mailto:${SITE.email}`,
    Icon: MailIcon,
  },
  {
    label: "Visit",
    value: "Manimajra, Chandigarh",
    note: "Head office, call before visiting",
    href: mapsLink(HEAD_OFFICE),
    Icon: PinIcon,
    external: true,
  },
];

function ContactTop() {
  return (
    <section id="reach" aria-labelledby="reach-title" className="bg-white pb-9 sm:pb-16 lg:pb-24">
      <div className="container-x">
        <h2 id="reach-title" className="sr-only">
          Ways to contact Trans Cargo
        </h2>
        <ul className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
          {METHODS.map(({ label, value, note, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external && { target: "_blank", rel: "noopener" })}
                className="lift flex h-full flex-col rounded-2xl bg-mist p-4 transition-colors hover:bg-white hover:shadow-card sm:rounded-[var(--radius-card)] sm:p-6"
              >
                <span className="grid size-9 place-items-center rounded-full bg-navy-800 text-white sm:size-11">
                  <Icon className="size-4 sm:size-5" />
                </span>
                <span className="mt-3 text-[0.78rem] font-medium text-muted sm:mt-5 sm:text-[0.85rem]">{label}</span>
                <span className="mt-0.5 text-[0.86rem] font-semibold tracking-tight break-words text-ink sm:text-[1.02rem]">
                  {value}
                </span>
                <span className="mt-1.5 text-[0.74rem] leading-snug text-muted sm:text-[0.82rem]">{note}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-6 sm:mt-12">
          <OfficeDetails
            headingId="office-title"
            title="Head office in Manimajra"
            lead="Survey bookings, quotes and moves across Chandigarh and the tricity are run from here."
            office={{
              name: SITE.name,
              address: officeAddress(HEAD_OFFICE),
              phone: SITE.phone,
              directionsUrl: mapsLink(HEAD_OFFICE),
              mapSrc: mapEmbed(HEAD_OFFICE),
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <InfoPage
      jsonLd={jsonLd}
      crumbs={CRUMBS}
      h1="Contact Trans Cargo Packers and Movers"
      lead={`Call or WhatsApp ${SITE.phone.display} at any hour, email ${SITE.email}, or visit our head office in Manimajra. For a price on your move, the quote form below is the quickest way.`}
      top={<ContactTop />}
      topCount={1}
      sections={SECTIONS}
      links={{
        title: "Before you get in touch",
        intro: "Most questions are answered on these pages.",
        groups: [
          { title: "Book a service", links: SERVICES.map((s) => serviceLink(s, PATH)) },
          {
            title: "Useful pages",
            links: [
              { href: "/working-process", text: "what happens after you call us" },
              { href: "/faq", text: "answers to common shifting questions" },
              { href: "/branches", text: "offices in Zirakpur, Kharar, Patiala and Firozpur" },
            ],
          },
        ],
      }}
      faqTitle="Questions about contacting us"
      faqs={FAQS}
    />
  );
}
