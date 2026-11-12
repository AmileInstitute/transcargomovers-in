import Link from "next/link";
import { cx } from "@/components/ui";

export type Crumb = { name: string; path: string };

/**
 * Visible breadcrumb trail. Pass the same `crumbs` to `breadcrumbJsonLd()` so the
 * markup and the structured data always match. "Home" is added automatically.
 */
export default function Breadcrumbs({
  crumbs,
  tone = "light",
  className,
}: {
  crumbs: Crumb[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const trail = [{ name: "Home", path: "/" }, ...crumbs];
  const dark = tone === "dark";

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={cx("flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.76rem] sm:gap-x-2 sm:text-[0.82rem]", dark ? "text-white/60" : "text-muted")}>
        {trail.map((c, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-1.5 sm:gap-2">
              {i > 0 && (
                <span aria-hidden="true" className={dark ? "text-white/30" : "text-ink/30"}>
                  /
                </span>
              )}
              {last ? (
                <span aria-current="page" className={dark ? "text-white" : "text-ink"}>
                  {c.name}
                </span>
              ) : (
                <Link
                  href={c.path}
                  className={cx(
                    "underline-offset-4 transition-colors hover:underline",
                    dark ? "hover:text-white" : "hover:text-ink",
                  )}
                >
                  {c.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
