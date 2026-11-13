import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

type Variant = "primary" | "accent" | "light" | "outline" | "outline-light" | "whatsapp";

const variants: Record<Variant, string> = {
  primary: "bg-navy-800 text-white hover:bg-navy-700",
  accent: "bg-accent text-white hover:bg-accent-600",
  light: "bg-white text-ink hover:bg-mist",
  outline: "bg-white text-ink ring-1 ring-inset ring-ink/15 hover:ring-ink/40",
  "outline-light": "text-white ring-1 ring-inset ring-white/30 hover:bg-white hover:text-ink",
  whatsapp: "bg-whatsapp text-white hover:brightness-95",
};

// Phones get a slightly smaller button (still a 40px+ tap target); sm and up are unchanged.
const sizes = {
  md: "h-10 gap-1.5 px-4 text-[0.84rem] sm:h-11 sm:gap-2 sm:px-5 sm:text-[0.88rem]",
  lg: "h-11 gap-1.5 px-3 text-[0.84rem] sm:h-[52px] sm:gap-2 sm:px-6 sm:text-[0.94rem]",
} as const;

// `btn` (globals.css) adds the hover lift, the light sweep and the arrow nudge.
const base =
  "btn inline-flex items-center justify-center rounded-full font-semibold tracking-tight whitespace-nowrap";

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: keyof typeof sizes }) {
  return <Link className={cx(base, sizes[size], variants[variant], className)} {...props} />;
}

/** For tel:, mailto: and external links (plain anchor, no prefetch). */
export function ButtonAnchor({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ComponentProps<"a"> & { variant?: Variant; size?: keyof typeof sizes }) {
  return <a className={cx(base, sizes[size], variants[variant], className)} {...props} />;
}

/** Text link with an arrow, used for "Learn more" style secondary actions. */
export function TextLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cx(
        "group inline-flex items-center gap-1.5 text-[0.86rem] font-semibold sm:text-[0.9rem] tracking-tight text-ink transition-colors hover:text-accent",
        className,
      )}
      {...props}
    >
      {children}
      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
        &rarr;
      </span>
    </Link>
  );
}

export function SectionHeading({
  title,
  lead,
  id,
  tone = "light",
  align = "left",
  className,
}: {
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={cx("reveal", center && "mx-auto max-w-[840px] text-center", className)}>
      <h2
        id={id}
        className={cx(
          "display text-[1.55rem] leading-[1.1] sm:text-[2.4rem] sm:leading-[1.06] lg:text-[2.75rem]",
          tone === "dark" ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cx(
            "mt-2.5 text-[0.88rem] leading-relaxed sm:mt-4 sm:text-[1rem]",
            center && "mx-auto max-w-[620px]",
            tone === "dark" ? "text-white/70" : "text-muted",
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}

export { cx };
