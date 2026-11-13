/**
 * Quote form: fields, validation and delivery.
 *
 * Leads are delivered by Web3Forms (web3forms.com), which emails every submission to the
 * inbox the access key was created for (transcargo233@gmail.com). Web3Forms' free plan
 * only accepts submissions from the visitor's browser ("server side usage requires paid
 * plan + server IP whitelisting"), so the form posts to it directly from the page.
 * The access key is meant to be public: it can only send to that one inbox.
 *
 * If a Content-Security-Policy is ever added, `connect-src` and `form-action` must allow
 * https://api.web3forms.com.
 */

export const SERVICE_OPTIONS = ["Household", "Office", "Car", "Bike", "Packing", "Storage", "Pet"] as const;

export type QuoteField = "name" | "phone" | "from" | "to" | "service";

export type QuoteValues = Partial<Record<QuoteField, string>>;

export type QuoteState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<QuoteField, string>>;
  values?: QuoteValues;
};

export const WEB3FORMS = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "912c4451-71bd-4d1c-930a-6b93e6b692a5",
  fromName: "Trans Cargo website",
  /** Used when JavaScript is off and the browser posts the form itself. */
  fallbackSubject: "New moving enquiry from transcargomovers.in",
};

const INDIAN_MOBILE = /^(?:\+?91[\s-]?|0)?[6-9]\d{9}$/;

/** Read and check the form. Same rules as before: name, Indian mobile, from, to, a listed service. */
export function validateQuote(formData: FormData): { values: Required<QuoteValues>; errors: QuoteState["errors"] } {
  const get = (k: string) => String(formData.get(k) ?? "").trim().slice(0, 200);
  const values = {
    name: get("name"),
    phone: get("phone").replace(/[\s-]/g, ""),
    from: get("from"),
    to: get("to"),
    service: get("service"),
  };

  const errors: NonNullable<QuoteState["errors"]> = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!INDIAN_MOBILE.test(values.phone)) errors.phone = "Enter a valid 10-digit mobile number.";
  if (!values.from) errors.from = "Where are you moving from?";
  if (!values.to) errors.to = "Where are you moving to?";
  if (!SERVICE_OPTIONS.includes(values.service as (typeof SERVICE_OPTIONS)[number])) {
    errors.service = "Choose a service.";
  }
  return { values, errors };
}

/** Last 10 digits of an Indian mobile, for tel: and wa.me links in the lead email. */
const tenDigits = (phone: string) => phone.replace(/\D/g, "").slice(-10);

/**
 * Send a valid lead to Web3Forms. The labels below are what the owner reads in the email,
 * so they are plain words, with one-tap call and WhatsApp links for a fast reply.
 */
export async function sendLead(values: Required<QuoteValues>, page: { path: string; url: string }) {
  const mobile = tenDigits(values.phone);
  const time = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const res = await fetch(WEB3FORMS.endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS.accessKey,
      subject: `New enquiry: ${values.service} shifting, ${values.from} to ${values.to} (${values.name})`,
      from_name: WEB3FORMS.fromName,
      Name: values.name,
      Phone: `+91 ${mobile}`,
      Service: values.service,
      "Moving from": values.from,
      "Moving to": values.to,
      "Call now": `tel:+91${mobile}`,
      "WhatsApp now": `https://wa.me/91${mobile}`,
      "Sent from page": page.url,
      "Received at": `${time} IST`,
    }),
    signal: AbortSignal.timeout(12000),
  });

  const data: { success?: boolean; message?: string } = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) throw new Error(data.message || `Web3Forms responded ${res.status}`);
}
