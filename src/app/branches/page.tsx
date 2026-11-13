import Link from "next/link";
import { OfficeDetails } from "@/components/page/BranchOffice";
import type { FaqItem } from "@/components/page/FaqList";
import InfoPage from "@/components/page/InfoPage";
import { cx } from "@/components/ui";
import { BRANCHES, type Branch } from "@/lib/branches";
import { cityBySlug } from "@/lib/cities";
import { cityLink } from "@/lib/links";
import { branchNode, breadcrumbNode, faqNode, graph, itemListNode, webPageNode } from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { HEAD_OFFICE, SITE, mapEmbed, mapsLink, officeAddress } from "@/lib/site";

/*
 * The one page that lists every office together. Elsewhere a branch's NAP appears only
 * on its own location pages (see src/lib/branches.ts); the owner approved this page as
 * the exception on 2026-11-13.
 */

const PATH = "/branches";
const TITLE = "Trans Cargo Offices: Chandigarh, Zirakpur, Kharar, Patiala";
const DESCRIPTION =
  "Addresses, phone numbers and maps for all Trans Cargo Packers and Movers offices: Manimajra (Chandigarh), Dhakoli (Zirakpur), Kharar, Patiala and Firozpur.";
const CRUMBS = [{ name: "Branches", path: PATH }];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const branchAreas = (b: Branch) =>
  b.pages.map((p) => cityBySlug(p)?.name).filter((n): n is string => !!n);

const FAQS: FaqItem[] = [
  {
    q: "Which Trans Cargo office should I contact?",
    a: `Contact the office nearest the home or office you are moving out of, because that team will do the survey and the packing. For a move that starts anywhere else, call the head office in Manimajra on ${SITE.phone.display}.`,
  },
  {
    q: "Can I visit a branch without an appointment?",
    a: "You can, but please call first. Our teams are often out on surveys and moves, and a quick call makes sure someone is at the office to sit down with you.",
  },
  {
    q: "Are the branch offices part of Trans Cargo?",
    a: "Yes. They are Trans Cargo's own local offices, each listed under the Trans Cargo name on Google Maps with the address and phone number shown on this page. Use those details, or the head office number, to make sure you are dealing with us.",
  },
];

const jsonLd = graph(
  webPageNode({
    path: PATH,
    name: TITLE,
    description: DESCRIPTION,
    type: "CollectionPage",
    extra: { mainEntity: { "@id": `${absoluteUrl(PATH)}#list` } },
  }),
  breadcrumbNode(PATH, CRUMBS),
  itemListNode(PATH, "Trans Cargo Packers and Movers offices", [
    { name: `${SITE.name}, Manimajra (head office)`, path: "/" },
    ...BRANCHES.map((b) => ({ name: `${b.name}, ${b.area}`, path: b.pages[0] })),
  ]),
  ...BRANCHES.map((b) => branchNode(b, { areas: branchAreas(b) })),
  faqNode(PATH, FAQS),
);

function Office({
  id,
  index,
  title,
  lead,
  office,
  towns,
}: {
  id: string;
  index: number;
  title: string;
  lead: string;
  office: Parameters<typeof OfficeDetails>[0]["office"];
  towns: { href: string; text: string }[];
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cx("py-9 sm:py-16 lg:py-24", index % 2 ? "bg-mist" : "bg-white", index === 0 && "pt-0 sm:pt-0 lg:pt-0")}
    >
      <div className="container-x">
        <OfficeDetails headingId={`${id}-title`} title={title} lead={lead} office={office} />
        <p className="mt-4 text-[0.84rem] leading-relaxed text-muted sm:mt-6 sm:text-[0.95rem]">
          Moving from here? Read about{" "}
          {towns.map((t, i) => (
            <span key={t.href}>
              {i > 0 && (i === towns.length - 1 ? " and " : ", ")}
              <Link
                href={t.href}
                className="font-medium text-ink underline decoration-accent/50 decoration-[1.5px] underline-offset-[3px] transition-colors hover:text-accent"
              >
                {t.text}
              </Link>
            </span>
          ))}
          .
        </p>
      </div>
    </section>
  );
}

function Offices() {
  return (
    <>
      <Office
        id="head-office"
        index={0}
        title="Head office: Manimajra, Chandigarh"
        lead="The main office for moves in every sector of Chandigarh and for long-distance moves out of the city."
        office={{
          name: SITE.name,
          address: officeAddress(HEAD_OFFICE),
          phone: SITE.phone,
          directionsUrl: mapsLink(HEAD_OFFICE),
          mapSrc: mapEmbed(HEAD_OFFICE),
        }}
        towns={[{ href: "/", text: "packers and movers in Chandigarh" }]}
      />
      {BRANCHES.map((b, i) => (
        <Office
          key={b.id}
          id={`office-${b.id}`}
          index={i + 1}
          title={`Branch office: ${b.area}`}
          lead={`Our local team for surveys, quotes and moves in and around ${branchAreas(b).join(" and ") || b.area}.`}
          office={{
            name: b.name,
            address: b.address,
            phone: b.phone,
            directionsUrl: b.mapsUrl,
            reviewsUrl: b.mapsUrl,
            mapSrc: `https://maps.google.com/maps?q=${b.geo.lat},${b.geo.lng}&z=16&output=embed`,
          }}
          towns={b.pages.map((p) => {
            const city = cityBySlug(p);
            if (!city) throw new Error(`branches: unknown page ${p}`);
            return cityLink(city, PATH);
          })}
        />
      ))}
    </>
  );
}

export default function BranchesPage() {
  return (
    <InfoPage
      jsonLd={jsonLd}
      crumbs={CRUMBS}
      h1="Our offices in Chandigarh, Zirakpur, Kharar, Patiala and Firozpur"
      lead={`Trans Cargo has ${BRANCHES.length + 1} offices: the head office in Manimajra, Chandigarh, and local branches in Dhakoli (Zirakpur), Kharar, Patiala and Firozpur. Each team can survey your home and give you a written quote.`}
      top={<Offices />}
      topCount={BRANCHES.length + 1}
      nav={[
        { id: "head-office", nav: "Chandigarh" },
        ...BRANCHES.map((b) => ({ id: `office-${b.id}`, nav: b.area })),
        { id: "faq", nav: "FAQs" },
      ]}
      faqTitle="Questions about our offices"
      faqs={FAQS}
    />
  );
}
