import Link from "next/link";
import { INTERCITY_PRICING, PRICE_FACTORS, PRICING } from "@/lib/site";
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
            title="Packers and movers charges in Chandigarh (2026)."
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

          <p className="mt-4 text-[0.8rem] leading-relaxed text-muted sm:text-[0.84rem]">
            Moving a single room or PG? See{" "}
            <Link
              href="/room-shifting-in-chandigarh"
              className="font-medium text-navy-800 underline decoration-navy-800/30 underline-offset-4 hover:decoration-navy-800"
            >
              room shifting in Chandigarh
            </Link>{" "}
            (from ₹1,500) or read our full{" "}
            <Link
              href="/blog/what-does-it-actually-cost-to-hire-packers-and-movers-in-chandigarh"
              className="font-medium text-navy-800 underline decoration-navy-800/30 underline-offset-4 hover:decoration-navy-800"
            >
              2026 Chandigarh moving cost breakdown
            </Link>
            .
          </p>
        </div>

        <div className="reveal space-y-4 sm:space-y-6 lg:col-span-7">
          <PriceTable
            caption="Typical local shifting cost within Chandigarh, Mohali & Panchkula"
            labelHeading="Home size"
            rows={PRICING.map((p) => ({ label: p.size, price: p.local, note: p.note }))}
            footnote="Indicative 2026 prices including packing, loading, transport and unloading. Final cost depends on the factors listed and is confirmed in writing before your move."
          />
          <PriceTable
            caption="Room, office, intercity & vehicle shifting charges from Chandigarh"
            labelHeading="Route / service"
            rows={INTERCITY_PRICING.map((p) => ({ label: p.size, price: p.local, note: p.note }))}
            footnote="Longer interstate routes (Mumbai, Pune, Bengaluru, Hyderabad) are quoted after a free home or video inventory survey."
          />
        </div>
      </div>
    </section>
  );
}
