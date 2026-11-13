import Image from "next/image";
import { PROCESS } from "@/lib/site";
import { SectionHeading } from "@/components/ui";

export default function Process() {
  return (
    <section aria-labelledby="process-title" className="bg-white py-10 sm:py-20 lg:py-28">
      <div className="container-x">
        <div className="grid gap-5 sm:gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
          <SectionHeading
            id="process-title"
            title="How our shifting process works, step by step."
            lead="From your first call to the last box unpacked, our Chandigarh movers follow the same four proven steps on every job."
            className="lg:col-span-6"
          />
          <div className="relative aspect-[2/1] overflow-hidden rounded-2xl bg-mist sm:aspect-[16/9] sm:rounded-[var(--radius-card)] lg:col-span-6 lg:aspect-[16/8]">
            <Image
              src="/images/survey.webp"
              alt="Trans Cargo moving consultant planning a move with a homeowner in her living room"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <ol className="mt-2.5 grid grid-cols-2 gap-2.5 sm:mt-12 sm:gap-4 lg:mt-14 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <li key={p.title} className="reveal lift group relative flex flex-col rounded-2xl bg-mist p-3.5 sm:rounded-[var(--radius-card)] sm:p-6 lg:min-h-[260px] lg:p-7">
              <span className="flex items-center gap-1.5 text-[0.7rem] font-medium text-ink/60 sm:gap-2 sm:text-[0.76rem]">
                <span className="grid size-6 place-items-center rounded-full bg-navy-800 transition-[background-color,scale] duration-300 group-hover:scale-110 group-hover:bg-accent text-[0.68rem] font-semibold text-white sm:size-7 sm:text-[0.72rem]">
                  {i + 1}
                </span>
                Step {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-auto pt-3 text-[0.9rem] leading-snug font-semibold tracking-[-0.02em] text-ink sm:pt-10 sm:text-[1.18rem]">{p.title}</h3>
              <p className="mt-1.5 text-[0.76rem] leading-snug text-muted sm:mt-2 sm:text-[0.88rem] sm:leading-relaxed">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
