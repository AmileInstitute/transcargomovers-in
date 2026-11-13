import { SectionHeading } from "@/components/ui";

const CARDS = [
  {
    tag: "Experience",
    value: "2,500+",
    label: "successful moves",
    text: "Homes, offices and vehicles moved across the tricity since 2018.",
  },
  {
    tag: "Reach",
    value: "100+",
    label: "cities covered",
    text: "Local shifting in Chandigarh and interstate moves across India.",
  },
  {
    tag: "Support",
    value: "24/7",
    label: "call & WhatsApp help",
    text: "A real moving expert answers, before, during and after your move.",
  },
];

/** Big-number proof cards on a soft grey band, straight after the hero. */
export default function Highlights() {
  return (
    <section aria-labelledby="highlights-title" className="bg-mist py-10 sm:py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          id="highlights-title"
          align="center"
          title="Trusted movers in Chandigarh since 2018."
          lead="Trained crews, insured transit and honest pricing, so your move is calm from the first call to the last box."
        />

        {/* Phones: compact list rows (number left, detail right). sm and up: three tall cards. */}
        <ul className="mx-auto mt-6 grid max-w-[980px] gap-2 sm:mt-12 sm:gap-4 sm:grid-cols-3 lg:mt-14">
          {CARDS.map((c) => (
            <li
              key={c.tag}
              className="reveal lift grid grid-cols-[6.5rem_1fr] items-center gap-x-3 rounded-2xl bg-white p-3.5 shadow-card sm:flex sm:flex-col sm:items-stretch sm:rounded-[var(--radius-card)] sm:p-6 lg:p-7"
            >
              <span className="col-start-2 w-fit rounded-full bg-mist px-2 py-0.5 text-[0.66rem] font-medium text-ink/70 sm:px-2.5 sm:py-1 sm:text-[0.72rem]">
                {c.tag}
              </span>
              <p className="col-start-1 row-span-2 row-start-1 sm:mt-10 lg:mt-12">
                <span className="display block text-[1.6rem] leading-none text-ink sm:text-[2.6rem]">{c.value}</span>
                <span className="mt-1 block text-[0.76rem] leading-tight font-medium tracking-tight text-ink sm:mt-2 sm:text-[1rem] sm:leading-normal">
                  {c.label}
                </span>
              </p>
              <p className="col-start-2 mt-1 text-[0.76rem] leading-snug text-muted italic sm:mt-3 sm:text-[0.84rem] sm:leading-relaxed">
                {c.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
