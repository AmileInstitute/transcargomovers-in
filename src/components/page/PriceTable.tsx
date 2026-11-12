export type PriceRow = { label: string; price: string; note?: string };

/**
 * Price table used on the homepage, service pages and city pages. A real <table>
 * with a caption, so search engines and AI answers can lift the figures directly.
 */
export default function PriceTable({
  caption,
  labelHeading,
  priceHeading = "Estimated cost",
  noteHeading = "Good to know",
  rows,
  footnote,
}: {
  caption: string;
  labelHeading: string;
  priceHeading?: string;
  noteHeading?: string;
  rows: PriceRow[];
  footnote?: string;
}) {
  const hasNotes = rows.some((r) => r.note);

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-line/70 sm:rounded-[var(--radius-card)]">
      <table className="w-full text-left">
        <caption className="border-b border-line px-4 py-3.5 text-left text-[0.86rem] leading-snug font-semibold tracking-tight text-ink sm:px-8 sm:py-5 sm:text-[0.95rem] sm:leading-normal">
          {caption}
        </caption>
        <thead>
          <tr className="bg-mist/70 text-[0.72rem] text-muted sm:text-[0.76rem]">
            <th scope="col" className="px-4 py-2.5 font-medium sm:px-8 sm:py-4">
              {labelHeading}
            </th>
            <th scope="col" className="px-4 py-2.5 font-medium sm:px-8 sm:py-4">
              {priceHeading}
            </th>
            {hasNotes && (
              <th scope="col" className="hidden px-8 py-4 font-medium md:table-cell">
                {noteHeading}
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row" className="px-4 py-3 text-[0.88rem] font-semibold tracking-[-0.015em] text-ink sm:px-8 sm:py-5 sm:text-[1rem]">
                {r.label}
              </th>
              <td className="px-4 py-3 text-[0.88rem] font-semibold whitespace-nowrap text-navy-800 sm:px-8 sm:py-5 sm:text-[0.98rem]">{r.price}</td>
              {hasNotes && <td className="hidden px-8 py-5 text-[0.88rem] text-muted md:table-cell">{r.note}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      {footnote && (
        <p className="border-t border-line bg-mist/70 px-4 py-3 text-[0.72rem] leading-relaxed text-muted sm:px-8 sm:py-4 sm:text-[0.8rem]">
          {footnote}
        </p>
      )}
    </div>
  );
}
