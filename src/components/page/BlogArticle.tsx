import Image from "next/image";
import Link from "next/link";
import FinalCta from "@/components/home/FinalCta";
import QuoteSection from "@/components/home/QuoteSection";
import { ArrowRightIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui";
import type { BlogContent } from "@/content/blog/types";
import { BLOG_BASE, BLOG_POSTS, postPath, type BlogPost } from "@/lib/blog";
import { cityBySlug } from "@/lib/cities";
import { breadcrumbNode, blogPostingNode, faqNode, graph, webPageNode } from "@/lib/schema";
import { SERVICES } from "@/lib/site";
import Blocks from "./Blocks";
import Breadcrumbs from "./Breadcrumbs";
import FaqList from "./FaqList";
import JsonLd from "./JsonLd";
import RelatedLinks from "./RelatedLinks";

/** Display date, e.g. "13 November 2026". */
const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** What the post's main money page is, for the "next step" box at the end of the article. */
function nextStep(target: string): { title: string; text: string; label: string } {
  if (target === "/")
    return {
      title: "Moving in Chandigarh?",
      text: "See our charges, services and the areas we cover across the tricity.",
      label: "Packers and movers in Chandigarh",
    };
  if (target === "/request-quote")
    return {
      title: "Ready for a written quote?",
      text: "Tell us your addresses, floors and dates. The survey and quote are free.",
      label: "Request a free quote",
    };
  const service = SERVICES.find((s) => s.slug === target);
  if (service)
    return { title: service.title, text: service.description, label: `See ${service.title.toLowerCase()}` };
  const city = cityBySlug(target);
  if (city)
    return {
      title: `Moving in ${city.name}?`,
      text: `Prices, areas and local know-how for ${city.name}, about ${city.km} km from Chandigarh.`,
      label: `Packers and movers in ${city.name}`,
    };
  return { title: "Have more questions?", text: "Answers to common moving questions.", label: "Read the moving FAQ" };
}

/** Up to four other posts: same money page first, then the same category. */
function relatedPosts(post: BlogPost, written: Set<string>) {
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug && written.has(p.slug));
  const sameTarget = others.filter((p) => p.target === post.target || p.also === post.target);
  const sameCategory = others.filter((p) => p.category === post.category && !sameTarget.includes(p));
  return [...sameTarget, ...sameCategory].slice(0, 4).map((p) => ({ href: postPath(p), text: p.title }));
}

/** A blog post: article hero, "in this guide" list, sections, FAQ, next step, related guides. */
export default function BlogArticle({
  post,
  content,
  written,
}: {
  post: BlogPost;
  content: BlogContent;
  /** Slugs of every post that has been written (related links only point at real pages). */
  written: Set<string>;
}) {
  const path = postPath(post);
  const crumbs = [
    { name: "Blog", path: BLOG_BASE },
    { name: content.h1, path },
  ];
  const step = nextStep(post.target);
  const related = relatedPosts(post, written);

  const jsonLd = graph(
    webPageNode({
      path,
      name: content.metaTitle,
      description: content.metaDescription,
      image: content.image.src,
      dateModified: content.updated,
    }),
    breadcrumbNode(path, crumbs),
    blogPostingNode({
      path,
      headline: content.h1,
      description: content.metaDescription,
      image: content.image.src,
      date: content.updated,
      section: post.category,
    }),
    ...(content.faqs?.length ? [faqNode(path, content.faqs)] : []),
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      <article>
        <header className="bg-white">
          <div className="container-x pt-4 sm:pt-8 lg:pt-10">
            <Breadcrumbs crumbs={crumbs} tone="light" className="flex justify-center" />
            <div className="mx-auto mt-4 max-w-[820px] text-center sm:mt-10">
              <p className="inline-flex rounded-full bg-mist px-3 py-1 text-[0.74rem] font-medium text-ink/75 sm:text-[0.8rem]">
                {post.category}
              </p>
              <h1
                id="page-title"
                className="display mt-3 text-[1.65rem] leading-[1.08] text-ink sm:mt-5 sm:text-[2.6rem] sm:leading-[1.04] lg:text-[3.1rem]"
              >
                {content.h1}
              </h1>
              <p className="mx-auto mt-3 max-w-[680px] text-[0.9rem] leading-relaxed text-ink/75 sm:mt-6 sm:text-[1.05rem]">
                {content.lead}
              </p>
              <p className="mt-4 text-[0.78rem] text-muted sm:mt-6 sm:text-[0.84rem]">
                By the Trans Cargo team · Updated <time dateTime={content.updated}>{longDate(content.updated)}</time>
              </p>
            </div>
          </div>
          <div className="container-x mt-6 pb-6 sm:mt-10 sm:pb-10">
            <div className="relative mx-auto aspect-[16/9] max-w-[1000px] overflow-hidden rounded-[1.25rem] bg-mist sm:aspect-[16/7] sm:rounded-[1.75rem]">
              <Image
                src={content.image.src}
                alt={content.image.alt}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1080px) 1000px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </header>

        <div className="container-x pb-10 sm:pb-16">
          <div className="mx-auto max-w-[760px]">
            {content.sections.length > 2 && (
              <nav aria-labelledby="toc-title" className="rounded-2xl bg-mist px-4 py-4 sm:rounded-[var(--radius-card)] sm:px-7 sm:py-6">
                <h2 id="toc-title" className="text-[0.92rem] font-semibold tracking-tight text-ink sm:text-[1rem]">
                  In this guide
                </h2>
                <ol className="mt-2.5 list-decimal space-y-1.5 pl-5 text-[0.86rem] leading-snug text-ink/80 marker:text-muted sm:mt-3 sm:text-[0.95rem]">
                  {content.sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="underline-offset-[3px] hover:text-accent hover:underline">
                        {s.title}
                      </a>
                    </li>
                  ))}
                  {content.faqs?.length ? (
                    <li>
                      <a href="#faq" className="underline-offset-[3px] hover:text-accent hover:underline">
                        {content.faqTitle ?? "Frequently asked questions"}
                      </a>
                    </li>
                  ) : null}
                </ol>
              </nav>
            )}

            {content.sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="mt-9 scroll-mt-28 sm:mt-14">
                <h2
                  id={`${s.id}-title`}
                  className="display text-[1.3rem] leading-[1.15] text-ink sm:text-[1.85rem] sm:leading-[1.1]"
                >
                  {s.title}
                </h2>
                {s.intro && (
                  <p className="mt-2.5 text-[0.9rem] leading-[1.7] text-ink/80 sm:mt-4 sm:text-[1rem] sm:leading-[1.75]">{s.intro}</p>
                )}
                <div className="mt-4 sm:mt-6">
                  <Blocks blocks={s.blocks} />
                </div>
              </section>
            ))}

            {content.faqs?.length ? (
              <section id="faq" aria-labelledby="faq-title" className="mt-10 scroll-mt-28 sm:mt-16">
                <h2 id="faq-title" className="display text-[1.3rem] leading-[1.15] text-ink sm:text-[1.85rem] sm:leading-[1.1]">
                  {content.faqTitle ?? "Frequently asked questions"}
                </h2>
                <div className="mt-4 sm:mt-6">
                  <FaqList faqs={content.faqs} />
                </div>
              </section>
            ) : null}

            <aside
              aria-label="Next step"
              className="mt-10 rounded-2xl bg-navy-800 px-5 py-6 text-white sm:mt-16 sm:rounded-[var(--radius-card)] sm:px-9 sm:py-9"
            >
              <p className="display text-[1.2rem] leading-tight sm:text-[1.6rem]">{step.title}</p>
              <p className="mt-2 max-w-[560px] text-[0.86rem] leading-relaxed text-white/75 sm:mt-3 sm:text-[0.96rem]">{step.text}</p>
              <ButtonLink href={post.target} variant="light" size="lg" className="mt-4 max-sm:w-full sm:mt-6">
                {step.label} <ArrowRightIcon className="size-4" />
              </ButtonLink>
            </aside>

            {related.length > 0 && (
              <div className="mt-10 sm:mt-16">
                <RelatedLinks title="More moving guides" links={related} />
              </div>
            )}

            <p className="mt-8 text-[0.8rem] text-muted sm:mt-12">
              <Link href={BLOG_BASE} className="underline underline-offset-[3px] hover:text-accent">
                All moving guides
              </Link>
            </p>
          </div>
        </div>
      </article>

      <QuoteSection />
      <FinalCta />
    </>
  );
}
