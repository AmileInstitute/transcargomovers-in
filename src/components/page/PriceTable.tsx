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
    <div className="overflow-hidden rounded-[4px] bg-white shadow-[0_30px_60px_-40px_rgba(2,10,31,0.35)]">
      <table className="w-full text-left">
        <caption className="border-b border-line px-6 py-5 text-left text-[0.95rem] font-semibold tracking-tight text-ink sm:px-8">
          {caption}
        </caption>
        <thead>
          <tr className="text-[0.75rem] tracking-[0.08em] text-muted uppercase">
            <th scope="col" className="px-6 py-4 font-medium sm:px-8">
              {labelHeading}
            </th>
            <th scope="col" className="px-6 py-4 font-medium sm:px-8">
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
              <th scope="row" className="px-6 py-5 font-display text-[1.05rem] font-medium tracking-tight text-ink sm:px-8">
                {r.label}
              </th>
              <td className="px-6 py-5 text-[0.98rem] font-semibold whitespace-nowrap text-accent sm:px-8">{r.price}</td>
              {hasNotes && <td className="hidden px-8 py-5 text-[0.88rem] text-muted md:table-cell">{r.note}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      {footnote && (
        <p className="border-t border-line bg-cream/60 px-6 py-4 text-[0.8rem] leading-relaxed text-muted sm:px-8">
          {footnote}
        </p>
      )}
    </div>
  );
}
