import Link from "next/link";
import { ArrowRightIcon, PlusIcon } from "@/components/icons";
import InfoPage from "@/components/page/InfoPage";
import { SectionHeading, cx } from "@/components/ui";
import { breadcrumbNode, faqNode, graph, webPageNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { PATH, TITLE, DESCRIPTION, CRUMBS, GROUPS, ALL, H1, LEAD } from "@/content/pages/faq";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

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
      h1={H1}
      lead={LEAD}
      nav={GROUPS.map((g) => ({ id: g.id, nav: g.nav }))}
      top={<Groups />}
      topCount={0}
    />
  );
}
