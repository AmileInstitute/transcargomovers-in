"use client";

import { useActionState, useEffect } from "react";
import { requestQuote } from "@/lib/quote-action";
import { SERVICE_OPTIONS, type QuoteField, type QuoteState } from "@/lib/quote";
import { SITE, whatsappLink } from "@/lib/site";
import { ArrowRightIcon, CheckIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

const initialState: QuoteState = { status: "idle" };

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} className="mt-1.5 text-[0.78rem] text-[#ff9a73]">
      {msg}
    </p>
  );
}

export default function QuoteForm() {
  const [state, formAction, pending] = useActionState(requestQuote, initialState);
  const v = state.values ?? {};
  const err = (f: QuoteField) => state.errors?.[f];

  useEffect(() => {
    if (state.status === "success") {
      window.dataLayer?.push({ event: "generate_lead", form_id: "home_quote" });
    }
  }, [state]);

  if (state.status === "success") {
    const text = `Hi Trans Cargo, I just requested a quote.\nName: ${v.name ?? ""}\nFrom: ${v.from ?? ""}\nTo: ${v.to ?? ""}\nService: ${v.service ?? ""}`;
    return (
      <div role="status" className="rounded-[4px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
        <span className="grid size-12 place-items-center rounded-full bg-accent-bright text-white">
          <CheckIcon className="size-6" strokeWidth={2.4} />
        </span>
        <p className="mt-5 font-display text-2xl font-medium tracking-tight text-white">Request received</p>
        <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-white/75">{state.message}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink(text)}
            target="_blank"
            rel="noopener"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[3px] bg-whatsapp px-5 text-[0.9rem] font-semibold text-white"
          >
            <WhatsAppIcon className="size-4" /> Share details on WhatsApp
          </a>
          <a
            href={`tel:${SITE.phone.tel}`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[3px] border border-white/25 px-5 text-[0.9rem] font-semibold text-white"
          >
            <PhoneIcon className="size-4" /> {SITE.phone.display}
          </a>
        </div>
      </div>
    );
  }

  const input =
    "mt-2 block h-11 w-full border-0 border-b bg-transparent px-0 text-[0.95rem] text-white placeholder:text-white/35 focus:ring-0 focus:outline-none transition-colors";

  return (
    <form action={formAction} noValidate className="space-y-7" aria-describedby="quote-form-note">
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="q-name" className="text-[0.8rem] font-medium text-white/85">
            Your name <span className="text-accent-bright">*</span>
          </label>
          <input
            id="q-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Full name"
            defaultValue={v.name}
            aria-invalid={!!err("name")}
            aria-describedby={err("name") ? "q-name-err" : undefined}
            className={`${input} ${err("name") ? "border-[#ff9a73]" : "border-white/20 focus:border-accent-bright"}`}
          />
          <FieldError id="q-name-err" msg={err("name")} />
        </div>
        <div>
          <label htmlFor="q-phone" className="text-[0.8rem] font-medium text-white/85">
            Phone number <span className="text-accent-bright">*</span>
          </label>
          <input
            id="q-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            placeholder="98XXX XXXXX"
            defaultValue={v.phone}
            aria-invalid={!!err("phone")}
            aria-describedby={err("phone") ? "q-phone-err" : undefined}
            className={`${input} ${err("phone") ? "border-[#ff9a73]" : "border-white/20 focus:border-accent-bright"}`}
          />
          <FieldError id="q-phone-err" msg={err("phone")} />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {(
          [
            { f: "from", letter: "A", label: "Moving from", ph: "City, sector or PIN" },
            { f: "to", letter: "B", label: "Moving to", ph: "City, sector or PIN" },
          ] as const
        ).map(({ f, letter, label, ph }) => (
          <div
            key={f}
            className={`rounded-[4px] bg-white/[0.06] px-4 pt-4 pb-2 ring-1 transition focus-within:ring-accent-bright ${
              err(f) ? "ring-[#ff9a73]" : "ring-white/5"
            }`}
          >
            <label htmlFor={`q-${f}`} className="flex items-center gap-2 text-[0.8rem] font-medium text-white/85">
              <span className="grid size-5 place-items-center rounded-full bg-accent-bright text-[0.65rem] font-bold text-white">
                {letter}
              </span>
              {label} <span className="text-accent-bright">*</span>
            </label>
            <input
              id={`q-${f}`}
              name={f}
              type="text"
              autoComplete={f === "from" ? "address-level2" : "off"}
              required
              placeholder={ph}
              defaultValue={v[f]}
              aria-invalid={!!err(f)}
              aria-describedby={err(f) ? `q-${f}-err` : undefined}
              className="mt-1 block h-10 w-full border-0 bg-transparent px-0 text-[0.95rem] text-white placeholder:text-white/35 focus:ring-0 focus:outline-none"
            />
            <FieldError id={`q-${f}-err`} msg={err(f)} />
          </div>
        ))}
      </div>

      <fieldset>
        <legend className="text-[0.8rem] font-medium text-white/85">
          Service needed <span className="text-accent-bright">*</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {SERVICE_OPTIONS.map((opt) => (
            <label key={opt} className="cursor-pointer">
              <input
                type="radio"
                name="service"
                value={opt}
                defaultChecked={(v.service ?? "Household") === opt}
                className="peer sr-only"
              />
              <span className="inline-flex h-9 items-center rounded-full border border-white/15 px-4 text-[0.82rem] text-white/80 transition-colors peer-checked:border-accent peer-checked:bg-accent peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-bright hover:border-white/40">
                {opt}
              </span>
            </label>
          ))}
        </div>
        <FieldError id="q-service-err" msg={err("service")} />
      </fieldset>

      {/* Honeypot */}
      <div aria-hidden="true" className="hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="quote-form-note" className="text-[0.78rem] leading-relaxed text-white/55">
          Free, no-obligation estimate. We only call about your move.
        </p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-[3px] bg-accent px-6 text-[0.9rem] font-semibold text-white transition-colors hover:bg-accent-600 disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? "Sending…" : "Request free quote"}
          {!pending && <ArrowRightIcon className="size-4" />}
        </button>
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="text-[0.85rem] text-[#ff9a73]">
          {state.message}
        </p>
      )}
    </form>
  );
}
