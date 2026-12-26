import Image from "next/image";
import Link from "next/link";
import FinalCta from "@/components/home/FinalCta";
import JsonLd from "@/components/page/JsonLd";
import PageHero from "@/components/page/PageHero";
import { SectionHeading, cx } from "@/components/ui";
import { tone } from "@/components/page/Sections";
import { BLOG_CONTENT } from "@/content/blog";
import { BLOG_BASE, BLOG_CATEGORIES, BLOG_POSTS, postPath } from "@/lib/blog";
import { displayDateTime } from "@/lib/date";
import { breadcrumbNode, graph, itemListNode, webPageNode } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const TITLE = "Moving Guides: Costs, Packing, Shifting Tips | Trans Cargo";
const DESCRIPTION =
  "Moving guides from Trans Cargo, Chandigarh: shifting costs, packing how-tos, damage claims, and local guides for the tricity and Himachal towns.";
const CRUMBS = [{ name: "Blog", path: BLOG_BASE }];

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: BLOG_BASE });

const CATEGORY_INTRO: Record<(typeof BLOG_CATEGORIES)[number], string> = {
  "Costs and planning": "What a move in Chandigarh costs, how to compare quotes and how to plan the day.",
  "Packing and claims": "How to pack a kitchen, a TV, clothes, books and plants, and what to do if something breaks.",
  "Tricity guides": "Moving in Mohali, Panchkula, Zirakpur, Dhakoli and Dera Bassi.",
  "Himachal guides": "Moving up the hills: Dharamshala, Kangra, Nalagarh and Baddi.",
  "Work and transfers": "Moving on a posting or a job transfer: road windows, entitlements and what to send.",
  Storage: "Keeping your goods safe between two homes: when storage beats extending the rent, and what to check.",
};

/**
 * Written posts with their content, newest first by `updated`, so a new post goes to the top on its own.
 * All dates start "YYYY-MM-DD" in India time, so they sort correctly as text.
 */
const POSTS = BLOG_POSTS.flatMap((p) => {
  const c = BLOG_CONTENT.find((x) => x.slug === p.slug);
  return c ? [{ post: p, content: c }] : [];
}).sort((a, b) => b.content.updated.localeCompare(a.content.updated));

/** Newest posts of any category, shown first. They also stay in their own category below. */
const LATEST = POSTS.slice(0, 6);

const GROUPS = BLOG_CATEGORIES.map((cat) => ({ cat, items: POSTS.filter((x) => x.post.category === cat) })).filter(
  (g) => g.items.length > 0,
);

const jsonLd = graph(
  webPageNode({ path: BLOG_BASE, name: TITLE, description: DESCRIPTION, type: "CollectionPage" }),
  breadcrumbNode(BLOG_BASE, CRUMBS),
  itemListNode(
    BLOG_BASE,
    "Moving guides",
    POSTS.map((x) => ({ name: x.content.h1, path: postPath(x.post) })),
  ),
);

function PostCard({ post, content }: (typeof POSTS)[number]) {
  return (
    <li>
      <Link
        href={postPath(post)}
        className="lift group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-line/70 sm:rounded-[var(--radius-card)]"
      >
        <div className="relative aspect-[16/9] bg-mist">
          <Image
            src={content.image.src}
            alt={content.image.alt}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col p-4 sm:p-6">
          <h3 className="text-[1rem] leading-snug font-semibold tracking-[-0.02em] text-ink group-hover:text-accent sm:text-[1.1rem]">
            {content.h1}
          </h3>
          <p className="mt-2 text-[0.84rem] leading-relaxed text-muted sm:text-[0.92rem]">{content.excerpt}</p>
          <p className="mt-auto pt-3 text-[0.74rem] text-muted sm:pt-4 sm:text-[0.8rem]">
            Updated <time dateTime={content.updated}>{displayDateTime(content.updated)}</time>
          </p>
        </div>
      </Link>
    </li>
  );
}

export default function BlogIndex() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={CRUMBS}
        title="Moving guides from the Trans Cargo team"
        lead="Straight answers on what shifting costs in Chandigarh, how to pack the hard things, how to claim for damage, and what to expect when moving to towns across the tricity and Himachal."
        quoteHref="/request-quote"
      />

      <section aria-labelledby="latest" className={cx("py-9 sm:py-16 lg:py-20", tone(0))}>
        <div className="container-x">
          <SectionHeading id="latest" title="Latest guides" lead="Our newest posts on moving in Chandigarh, the tricity and Himachal." />
          <ul className="mt-6 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {LATEST.map((x) => (
              <PostCard key={x.post.slug} {...x} />
            ))}
          </ul>
        </div>
      </section>

      {GROUPS.map((g, i) => (
        <section
          key={g.cat}
          aria-labelledby={`cat-${i}`}
          className={cx("py-9 sm:py-16 lg:py-20", tone(i + 1))}
        >
          <div className="container-x">
            <SectionHeading id={`cat-${i}`} title={g.cat} lead={CATEGORY_INTRO[g.cat]} />
            <ul className="mt-6 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {g.items.map((x) => (
                <PostCard key={x.post.slug} {...x} />
              ))}
            </ul>
          </div>
        </section>
      ))}

      <FinalCta />
    </>
  );
}
