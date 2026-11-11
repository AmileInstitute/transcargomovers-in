import { TESTIMONIALS } from "@/lib/site";
import { QuoteIcon, StarIcon } from "@/components/icons";
import { SectionHeading } from "@/components/ui";

export default function Testimonials() {
  return (
    <section aria-labelledby="reviews-title" className="bg-cream py-20 lg:py-28">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="reviews-title"
            eyebrow="Our testimonials"
            title="What our customers say about moving with us"
            className="lg:col-span-7"
          />
          <p className="text-[0.95rem] leading-relaxed text-muted lg:col-span-4 lg:col-start-9">
            Real moves, real people. Here is what families, professionals and businesses say about relocating with
            Trans Cargo Packers and Movers Chandigarh.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {TESTIMONIALS.map((t) => (
            <li key={t.name} className="reveal">
              <figure className="flex h-full flex-col rounded-[4px] bg-white p-7">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-accent-bright" role="img" aria-label="Rated 5 out of 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon key={i} className="size-4" />
                    ))}
                  </div>
                  <QuoteIcon className="size-7 text-navy-100" />
                </div>
                <blockquote className="mt-5 flex-1 text-[0.95rem] leading-relaxed text-ink/85">
                  <p>&ldquo;{t.text}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className="grid size-10 place-items-center rounded-full bg-navy-800 text-[0.8rem] font-semibold text-white">
                    {t.name
                      .split(" ")
                      .map((p) => p[0])
                      .join("")}
                  </span>
                  <span className="text-[0.92rem] font-semibold tracking-tight text-ink">{t.name}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
