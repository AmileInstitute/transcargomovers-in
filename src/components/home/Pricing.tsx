import { PRICE_FACTORS, PRICING } from "@/lib/site";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import PriceTable from "@/components/page/PriceTable";
import { ButtonLink, SectionHeading } from "@/components/ui";

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-mist py-10 sm:py-20 lg:py-28">
      <div className="container-x grid gap-6 sm:gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeading
            id="pricing-title"
            title="Packers and movers charges in Chandigarh."
            lead="Clear, competitive pricing with no hidden costs. Use these typical ranges to plan your budget, then get an itemised quote for your exact move."
          />

          <h3 className="mt-5 text-[0.9rem] font-semibold tracking-tight text-ink sm:mt-9 sm:text-[0.98rem]">What affects your moving cost</h3>
          <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
            {PRICE_FACTORS.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-[0.84rem] text-ink/80 sm:gap-3 sm:text-[0.92rem]">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white text-accent shadow-card">
                  <CheckIcon className="size-3" strokeWidth={2.8} />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <ButtonLink href="#quote" size="lg" className="mt-5 w-full sm:mt-9 sm:w-auto">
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
