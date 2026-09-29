import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

const BASE_URL = "https://www.modifypdf.in";

/**
 * Breadcrumbs – visible UI + SEO structured data
 * items: [{ name, href }]
 * Automatically prepends Home.
 */
export default function Breadcrumbs({ items = [] }) {
  const allItems = [{ name: "Home", href: "/" }, ...items];

  // JSON-LD for SEO
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: allItems.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${BASE_URL}${item.href}`,
    })),
  };

  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="mb-4 sm:mb-6"
      >
        <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-nb-ink-soft">
          {allItems.map((item, idx) => {
            const isLast = idx === allItems.length - 1;
            const isHome = idx === 0;
            return (
              <li key={item.href} className="flex items-center gap-1">
                {idx > 0 && (
                  <ChevronRight size={13} strokeWidth={3} className="shrink-0 text-nb-ink/40" aria-hidden="true" />
                )}
                {isLast ? (
                  <span
                    aria-current="page"
                    className="flex items-center gap-1.5 border-b-[3px] border-nb-lemon pb-0.5 text-nb-ink"
                  >
                    {isHome && <Home size={13} strokeWidth={3} aria-hidden="true" />}
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="flex items-center gap-1.5 px-1 transition-colors hover:text-nb-coral-deep focus-visible:outline-none"
                  >
                    {isHome && <Home size={13} strokeWidth={3} aria-hidden="true" />}
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
