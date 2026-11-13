"use server";

import { SERVICE_OPTIONS, type QuoteState } from "./quote";

const INDIAN_MOBILE = /^(?:\+?91[\s-]?|0)?[6-9]\d{9}$/;

export async function requestQuote(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim().slice(0, 200);

  // Honeypot: real users never fill this hidden field.
  if (get("company")) return { status: "success", message: "Thank you! We will call you shortly." };

  const values = {
    name: get("name"),
    phone: get("phone").replace(/[\s-]/g, ""),
    from: get("from"),
    to: get("to"),
    service: get("service"),
  };

  const errors: QuoteState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!INDIAN_MOBILE.test(values.phone)) errors.phone = "Enter a valid 10-digit mobile number.";
  if (!values.from) errors.from = "Where are you moving from?";
  if (!values.to) errors.to = "Where are you moving to?";
  if (!SERVICE_OPTIONS.includes(values.service as (typeof SERVICE_OPTIONS)[number])) {
    errors.service = "Choose a service.";
  }

  if (Object.keys(errors).length) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  // The page the form was sent from, so leads can be traced to the page that produced them.
  const page = get("page").startsWith("/") ? get("page") : "/";
  const lead = { ...values, source: `quote-form:${page}`, submittedAt: new Date().toISOString() };

  // Forward the lead to email/CRM/Google Sheet via a webhook (Zapier, Make, Apps Script, etc.).
  const webhook = process.env.QUOTE_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } catch (err) {
      console.error("[quote] delivery failed", err);
      return {
        status: "error",
        message: "We couldn't send your request right now. Please call or WhatsApp us and we'll help immediately.",
        values,
      };
    }
  } else {
    console.warn("[quote] QUOTE_WEBHOOK_URL is not set — lead was not forwarded:", lead);
  }

  const firstName = values.name.split(/\s+/)[0];
  return {
    status: "success",
    message: `Thanks ${firstName}! Our moving expert will call you shortly with your free quote.`,
    values,
  };
}
