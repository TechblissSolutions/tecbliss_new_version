import { Link } from "@tanstack/react-router";

export function Breadcrumbs({ items, className = "" }: {
  items: readonly { label: string; href?: string }[];
  className?: string;
}) {
  const trail = [{ label: "Home", href: "/" }, ...items];

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm leading-snug">
        {trail.map(({ label, href }, index) => {
          const current = index > 0 && index === trail.length - 1;
          return (
            <li key={index} className="flex min-w-0 max-w-full items-baseline gap-2">
              {index > 0 && <span aria-hidden="true" className="shrink-0 opacity-65">/</span>}
              {href ? (
                <Link to={href} aria-current={current ? "page" : undefined} className="min-w-0 [overflow-wrap:anywhere] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">{label}</Link>
              ) : (
                <span aria-current={current ? "page" : undefined} className="min-w-0 font-medium [overflow-wrap:anywhere]">{label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
