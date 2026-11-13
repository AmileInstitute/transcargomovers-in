import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { A } from "@/components/page/Blocks";
import type { FaqItem } from "@/components/page/FaqList";
import type { Section } from "@/content/types";
import { HEAD_OFFICE, SITE, mapsLink, officeAddress, whatsappLink } from "@/lib/site";

/**
 * Content of /contact: metadata, headline, sections and FAQs. The page file
 * (src/app/contact/page.tsx) lays it out; /llms-full.txt reads the same data.
 */

export const PATH = "/contact";

export const TITLE = "Contact Trans Cargo Packers and Movers Chandigarh";

export const DESCRIPTION = `Call or WhatsApp ${SITE.phone.display} any time, email ${SITE.email}, or visit our head office in Manimajra, Chandigarh. Free moving quotes.`;

export const CRUMBS = [{ name: "Contact", path: PATH }];

export const SECTIONS: Section[] = [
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

export const FAQS: FaqItem[] = [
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

export const METHODS = [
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

/** The page's H1 and the answer-first lead under it. */
export const H1 = "Contact Trans Cargo Packers and Movers";

export const LEAD = `Call or WhatsApp ${SITE.phone.display} at any hour, email ${SITE.email}, or visit our head office in Manimajra. For a price on your move, the quote form below is the quickest way.`;
