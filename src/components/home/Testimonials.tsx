import { TESTIMONIALS } from "@/lib/site";
import { StarIcon } from "@/components/icons";
import { SectionHeading } from "@/components/ui";

const AVATAR_BG = ["bg-navy-800", "bg-accent", "bg-navy-600", "bg-[#7a5a3a]"];

export default function Testimonials() {
  return (
    <section aria-labelledby="reviews-title" className="bg-mist py-10 sm:py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          id="reviews-title"
          align="center"
          title="Customer reviews of Trans Cargo Packers and Movers."
          lead="Real moves, real people. Families, professionals and businesses on relocating with Trans Cargo Packers and Movers Chandigarh."
        />

        <ul className="mt-6 grid gap-4 max-sm:snap-row max-sm:[--snap-w:84%] sm:mt-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <li key={t.name} className="reveal">
              <figure className="lift flex h-full flex-col rounded-2xl bg-white p-4 shadow-card sm:rounded-[var(--radius-card)] sm:p-6">
                <div className="flex gap-0.5 text-accent-bright" role="img" aria-label="Rated 5 out of 5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <StarIcon key={s} className="size-3.5 sm:size-4" />
                  ))}
                </div>
                <blockquote className="mt-3 flex-1 text-[0.84rem] leading-relaxed text-ink/80 sm:mt-5 sm:text-[0.94rem]">
                  <p>&ldquo;{t.text}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-4 flex items-center gap-2.5 sm:mt-6 sm:gap-3">
                  <span
                    className={`grid size-9 place-items-center rounded-full text-[0.74rem] font-semibold text-white sm:size-10 sm:text-[0.78rem] ${AVATAR_BG[i % AVATAR_BG.length]}`}
                  >
                    {t.name
                      .split(" ")
                      .map((p) => p[0])
                      .join("")}
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[0.86rem] font-semibold tracking-tight text-ink sm:text-[0.92rem]">{t.name}</span>
                    <span className="block text-[0.72rem] text-muted sm:text-[0.76rem]">Moved with Trans Cargo</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
