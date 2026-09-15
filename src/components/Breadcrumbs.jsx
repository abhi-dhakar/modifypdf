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
        <ol className="flex flex-wrap items-center gap-1 text-sm text-gray-500">
          {allItems.map((item, idx) => {
            const isLast = idx === allItems.length - 1;
            const isHome = idx === 0;
            return (
              <li key={item.href} className="flex items-center gap-1">
                {idx > 0 && (
                  <ChevronRight size={14} className="text-gray-400 shrink-0" aria-hidden="true" />
                )}
                {isLast ? (
                  <span
                    aria-current="page"
                    className="font-semibold text-gray-900 flex items-center gap-1"
                  >
                    {isHome && <Home size={14} aria-hidden="true" />}
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="hover:text-red-600 transition-colors flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded"
                  >
                    {isHome && <Home size={14} aria-hidden="true" />}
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
