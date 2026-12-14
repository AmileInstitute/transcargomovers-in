"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { SERVICE_OPTIONS, WEB3FORMS, sendLead, validateQuote, type QuoteField, type QuoteState } from "@/lib/quote";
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
    <p id={id} className="mt-1.5 text-[0.78rem] text-[#c0362c]">
      {msg}
    </p>
  );
}

/**
 * The quote form on every page. With JavaScript it validates in the browser and sends the
 * lead to Web3Forms by fetch, then shows the thank-you panel in place. Without JavaScript
 * (or if it is sent before the page finishes loading) the browser posts the same fields
 * straight to Web3Forms, so a lead is never lost. Delivery details: src/lib/quote.ts.
 */
export default function QuoteForm({
  defaultFrom,
  defaultTo,
}: {
  defaultFrom?: string;
  defaultTo?: string;
} = {}) {
  const [state, setState] = useState<QuoteState>(initialState);
  const [pending, setPending] = useState(false);
  const pathname = usePathname();
  const v = state.values ?? {};
  const routeDefaults = { from: defaultFrom, to: defaultTo } as const;
  const err = (f: QuoteField) => state.errors?.[f];

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const formData = new FormData(e.currentTarget);

    // Honeypot: real users never tick this hidden box. Show success, send nothing.
    if (formData.get("botcheck")) {
      setState({ status: "success", message: "Thank you! We will call you shortly." });
      return;
    }

    const { values, errors } = validateQuote(formData);
    if (errors && Object.keys(errors).length) {
      setState({ status: "error", message: "Please check the highlighted fields.", errors, values });
      return;
    }

    setPending(true);
    try {
      await sendLead(values, { path: pathname, url: window.location.href.split("#")[0] });
      const firstName = values.name.split(/\s+/)[0];
      setState({
        status: "success",
        message: `Thanks ${firstName}! Our moving expert will call you shortly with your free quote.`,
        values,
      });
    } catch (error) {
      console.error("[quote] delivery failed", error);
      setState({
        status: "error",
        message: "We couldn't send your request right now. Please call or WhatsApp us and we'll help immediately.",
        values,
      });
    } finally {
      setPending(false);
    }
  }

  useEffect(() => {
    if (state.status === "success") {
      window.dataLayer?.push({ event: "generate_lead", form_id: "quote_form", page_path: pathname });
    }
  }, [state, pathname]);

  if (state.status === "success") {
    const text = `Hi Trans Cargo, I just requested a quote.\nName: ${v.name ?? ""}\nFrom: ${v.from ?? ""}\nTo: ${v.to ?? ""}\nService: ${v.service ?? ""}`;
    return (
      <div role="status" className="py-4 sm:py-6">
        <span className="grid size-12 place-items-center rounded-full bg-navy-800 text-white">
          <CheckIcon className="size-6" strokeWidth={2.4} />
        </span>
        <p className="display mt-5 text-[1.8rem] text-ink">Request received.</p>
        <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-muted">{state.message}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink(text)}
            target="_blank"
            rel="noopener"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-5 text-[0.9rem] font-semibold text-white"
          >
            <WhatsAppIcon className="size-4" /> Share details on WhatsApp
          </a>
          <a
            href={`tel:${SITE.phone.tel}`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-[0.9rem] font-semibold text-ink ring-1 ring-inset ring-line"
          >
            <PhoneIcon className="size-4" /> {SITE.phone.display}
          </a>
        </div>
      </div>
    );
  }

  const input =
    "mt-1.5 block h-11 w-full rounded-xl border-0 bg-mist px-3.5 text-base text-ink ring-1 ring-inset placeholder:text-ink/35 focus:bg-white focus:outline-none focus:ring-2 transition sm:mt-2 sm:h-12 sm:px-4 sm:text-[0.95rem]";

  return (
    <form
      action={WEB3FORMS.endpoint}
      method="POST"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 sm:space-y-6"
      aria-describedby="quote-form-note"
    >
      {/* Read by Web3Forms when the browser posts the form itself (no JavaScript). */}
      <input type="hidden" name="access_key" value={WEB3FORMS.accessKey} />
      <input type="hidden" name="subject" value={WEB3FORMS.fallbackSubject} />
      <input type="hidden" name="from_name" value={WEB3FORMS.fromName} />
      <div className="grid grid-cols-2 gap-2.5 sm:gap-5">
        <div>
          <label htmlFor="q-name" className="text-[0.78rem] font-medium text-ink/80 sm:text-[0.82rem]">
            Your name <span className="text-accent">*</span>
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
            className={`${input} ${err("name") ? "ring-[#c0362c]" : "ring-transparent focus:ring-navy-800"}`}
          />
          <FieldError id="q-name-err" msg={err("name")} />
        </div>
        <div>
          <label htmlFor="q-phone" className="text-[0.78rem] font-medium text-ink/80 sm:text-[0.82rem]">
            Phone number <span className="text-accent">*</span>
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
            className={`${input} ${err("phone") ? "ring-[#c0362c]" : "ring-transparent focus:ring-navy-800"}`}
          />
          <FieldError id="q-phone-err" msg={err("phone")} />
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
        {(
          [
            { f: "from", letter: "A", label: "Moving from", ph: "City, sector or PIN" },
            { f: "to", letter: "B", label: "Moving to", ph: "City, sector or PIN" },
          ] as const
        ).map(({ f, letter, label, ph }) => (
          <div
            key={f}
            className={`rounded-xl bg-mist px-3.5 pt-2.5 pb-0.5 ring-inset transition sm:rounded-2xl sm:px-4 sm:pt-3.5 sm:pb-1.5 focus-within:bg-white focus-within:ring-2 focus-within:ring-navy-800 ${
              err(f) ? "ring-1 ring-[#c0362c]" : "ring-1 ring-transparent"
            }`}
          >
            <label htmlFor={`q-${f}`} className="flex items-center gap-2 text-[0.78rem] font-medium text-ink/80 sm:text-[0.82rem]">
              <span className="grid size-5 place-items-center rounded-full bg-navy-800 text-[0.65rem] font-bold text-white">
                {letter}
              </span>
              {label} <span className="text-accent">*</span>
            </label>
            <input
              id={`q-${f}`}
              name={f}
              type="text"
              autoComplete={f === "from" ? "address-level2" : "off"}
              required
              placeholder={ph}
              defaultValue={v[f] ?? routeDefaults[f]}
              aria-invalid={!!err(f)}
              aria-describedby={err(f) ? `q-${f}-err` : undefined}
              className="mt-0.5 block h-10 w-full border-0 bg-transparent px-0 text-base text-ink placeholder:text-ink/35 focus:ring-0 focus:outline-none sm:text-[0.95rem]"
            />
            <FieldError id={`q-${f}-err`} msg={err(f)} />
          </div>
        ))}
      </div>

      <fieldset>
        <legend className="text-[0.78rem] font-medium text-ink/80 sm:text-[0.82rem]">
          Service needed <span className="text-accent">*</span>
        </legend>
        <div className="mt-2 grid grid-cols-3 gap-1.5 sm:mt-3 sm:flex sm:flex-wrap sm:gap-2">
          {SERVICE_OPTIONS.map((opt) => (
            <label key={opt} className="cursor-pointer">
              <input
                type="radio"
                name="service"
                value={opt}
                defaultChecked={(v.service ?? "Household") === opt}
                className="peer sr-only"
              />
              <span className="flex h-10 items-center justify-center rounded-full bg-mist px-2 text-[0.8rem] font-medium sm:inline-flex sm:px-4 sm:text-[0.84rem] text-ink/80 ring-1 ring-inset ring-transparent transition-colors peer-checked:bg-navy-800 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-bright hover:ring-ink/20">
                {opt}
              </span>
            </label>
          ))}
        </div>
        <FieldError id="q-service-err" msg={err("service")} />
      </fieldset>

      {/* Honeypot (Web3Forms also drops any submission with "botcheck" ticked) and the page path. */}
      <div aria-hidden="true" className="hidden" style={{ display: "none" }}>
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
        <input type="hidden" name="page" value={pathname} />
      </div>

      <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <p id="quote-form-note" className="text-center text-[0.74rem] leading-relaxed text-muted sm:text-left sm:text-[0.8rem]">
          Free, no-obligation estimate. We only call about your move.
        </p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-navy-800 px-7 text-[0.9rem] font-semibold sm:h-[52px] sm:text-[0.92rem] text-white transition-colors hover:bg-navy-700 disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? "Sending…" : "Request free quote"}
          {!pending && <ArrowRightIcon className="size-4" />}
        </button>
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="text-[0.85rem] text-[#c0362c]">
          {state.message}
        </p>
      )}
    </form>
  );
}
