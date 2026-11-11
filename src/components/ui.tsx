import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** Small label with an orange square, as used in the reference design. */
export function Eyebrow({
  children,
  tone = "light",
  className,
  as: Tag = "p",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  as?: "p" | "span";
}) {
  return (
    <Tag
      className={cx(
        "inline-flex items-center gap-2 text-[0.8rem] font-medium tracking-tight",
        tone === "dark" ? "text-white/80" : "text-muted",
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-[1px] bg-accent-bright" />
      {children}
    </Tag>
  );
}

type Variant = "primary" | "light" | "outline" | "outline-light" | "whatsapp";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-white hover:bg-accent-600 shadow-[0_8px_24px_-12px_rgba(218,61,6,0.7)]",
  light: "bg-white text-navy-900 hover:bg-cream",
  outline: "border border-navy-800/20 text-navy-900 hover:border-navy-800 hover:bg-navy-800 hover:text-white",
  "outline-light": "border border-white/30 text-white hover:bg-white hover:text-navy-900",
  whatsapp: "bg-whatsapp text-white hover:brightness-95",
};

const base =
  "inline-flex h-12 items-center justify-center gap-2 rounded-[3px] px-5 text-[0.9rem] font-semibold tracking-tight transition-colors duration-200 whitespace-nowrap";

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={cx(base, variants[variant], className)} {...props} />;
}

/** For tel:, mailto: and external links (plain anchor, no prefetch). */
export function ButtonAnchor({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"a"> & { variant?: Variant }) {
  return <a className={cx(base, variants[variant], className)} {...props} />;
}

export function SectionHeading({
  eyebrow,
  title,
  id,
  tone = "light",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  id?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={className}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className={cx(
          "mt-4 text-[2rem] leading-[1.08] font-medium tracking-[-0.03em] sm:text-[2.5rem] lg:text-[2.85rem]",
          tone === "dark" ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
    </div>
  );
}

export { cx };
