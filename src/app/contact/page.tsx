import { OfficeDetails } from "@/components/page/BranchOffice";
import InfoPage from "@/components/page/InfoPage";
import { serviceLink } from "@/lib/links";
import { REF, breadcrumbNode, faqNode, graph, webPageNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { HEAD_OFFICE, SERVICES, SITE, mapEmbed, mapsLink, officeAddress } from "@/lib/site";
import { PATH, TITLE, DESCRIPTION, CRUMBS, SECTIONS, FAQS, METHODS, H1, LEAD } from "@/content/pages/contact";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const jsonLd = graph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, type: "ContactPage", extra: { mainEntity: REF.business } }),
  breadcrumbNode(PATH, CRUMBS),
  faqNode(PATH, FAQS),
);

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
      h1={H1}
      lead={LEAD}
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
