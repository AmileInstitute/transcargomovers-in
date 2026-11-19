/**
 * Blog dates. `updated` is either a date ("2026-11-13") or a date and time in India
 * time ("2026-11-13T19:17:00+05:30"). Both are valid ISO 8601, so schema, sitemap and
 * Open Graph can use the raw value; these helpers only format it for people.
 */

const TZ = "Asia/Kolkata";
const hasTime = (iso: string) => iso.includes("T");
const parse = (iso: string) => new Date(hasTime(iso) ? iso : `${iso}T00:00:00+05:30`);

/** "13 November 2026" */
export const displayDate = (iso: string) =>
  parse(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: TZ });

/** "7:17 pm IST", or null when the value has no time. */
export const displayTime = (iso: string) =>
  hasTime(iso)
    ? `${parse(iso).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: TZ })} IST`
    : null;

/** "13 November 2026, 7:17 pm IST" (or the date alone). */
export const displayDateTime = (iso: string) => {
  const time = displayTime(iso);
  return time ? `${displayDate(iso)}, ${time}` : displayDate(iso);
};
