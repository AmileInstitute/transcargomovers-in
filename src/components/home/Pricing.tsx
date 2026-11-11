import { PRICE_FACTORS, PRICING } from "@/lib/site";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import PriceTable from "@/components/page/PriceTable";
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
          <PriceTable
            caption="Typical local shifting cost within Chandigarh, Mohali & Panchkula"
            labelHeading="Home size"
            rows={PRICING.map((p) => ({ label: p.size, price: p.local, note: p.note }))}
            footnote="Indicative 2026 prices including packing, loading, transport and unloading. Final cost depends on the factors listed and is confirmed in writing before your move."
          />
        </div>
      </div>
    </section>
  );
}
