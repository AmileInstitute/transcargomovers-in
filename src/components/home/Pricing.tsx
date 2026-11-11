import { PRICE_FACTORS, PRICING } from "@/lib/site";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { ButtonLink, SectionHeading } from "@/components/ui";

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-cream py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="pricing-title"
            eyebrow="Transparent pricing"
            title="Packers and movers charges in Chandigarh"
          />
          <p className="mt-5 text-[0.98rem] leading-relaxed text-muted">
            Clear, competitive pricing with no hidden costs. Use these typical ranges to plan your budget, then get an
            itemised quote for your exact move.
          </p>

          <h3 className="mt-9 text-[1.05rem] font-semibold tracking-tight text-ink">What affects your moving cost</h3>
          <ul className="mt-4 space-y-3">
            {PRICE_FACTORS.map((f) => (
              <li key={f} className="flex items-start gap-3 text-[0.93rem] text-ink/85">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-white">
                  <CheckIcon className="size-3" strokeWidth={2.6} />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <ButtonLink href="#quote" className="mt-9">
            Get my exact quote <ArrowRightIcon className="size-4" />
          </ButtonLink>
        </div>

        <div className="reveal lg:col-span-7">
          <div className="overflow-hidden rounded-[4px] bg-white shadow-[0_30px_60px_-40px_rgba(2,10,31,0.35)]">
            <table className="w-full text-left">
              <caption className="border-b border-line px-6 py-5 text-left text-[0.95rem] font-semibold tracking-tight text-ink sm:px-8">
                Typical local shifting cost within Chandigarh, Mohali &amp; Panchkula
              </caption>
              <thead>
                <tr className="text-[0.75rem] tracking-[0.08em] text-muted uppercase">
                  <th scope="col" className="px-6 py-4 font-medium sm:px-8">
                    Home size
                  </th>
                  <th scope="col" className="px-6 py-4 font-medium sm:px-8">
                    Estimated cost
                  </th>
                  <th scope="col" className="hidden px-8 py-4 font-medium md:table-cell">
                    Good to know
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {PRICING.map((p) => (
                  <tr key={p.size}>
                    <th scope="row" className="px-6 py-5 font-display text-[1.05rem] font-medium tracking-tight text-ink sm:px-8">
                      {p.size}
                    </th>
                    <td className="px-6 py-5 text-[0.98rem] font-semibold whitespace-nowrap text-accent sm:px-8">
                      {p.local}
                    </td>
                    <td className="hidden px-8 py-5 text-[0.88rem] text-muted md:table-cell">{p.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-line bg-cream/60 px-6 py-4 text-[0.8rem] leading-relaxed text-muted sm:px-8">
              Indicative 2026 prices including packing, loading, transport and unloading. Final cost depends on the
              factors listed and is confirmed in writing before your move.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
