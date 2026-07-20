import Image from "next/image";
import Link from "next/link";

// ---------------------------------------------------------------------------
// Footer navigation data — array preserves explicit ordering
// ---------------------------------------------------------------------------
const FOOTER_SECTIONS = [
  {
    heading: "Popular Tools",
    links: [
      { name: "Merge PDF",     href: "/merge-pdf"    },
      { name: "Compress PDF",  href: "/compress-pdf" },
      { name: "Split PDF",     href: "/split-pdf"    },
      { name: "PDF to Word",   href: "/pdf-to-word"  },
    ],
  },
  {
    heading: "Convert",
    links: [
      { name: "JPG to PDF",   href: "/jpg-to-pdf"   },
      { name: "PDF to JPG",   href: "/pdf-to-jpg"   },
      { name: "Word to PDF",  href: "/word-to-pdf"  },
    ],
  },
  {
    heading: "More Tools",
    links: [
      { name: "Rotate PDF",     href: "/rotate-pdf"     },
      { name: "Add Watermark",  href: "/add-watermark"  },
      { name: "Lock PDF",       href: "/lock-pdf"       },
      { name: "Unlock PDF",     href: "/unlock-pdf"     },
    ],
  },
  {
    heading: "Company",
    links: [
      { name: "About Us",        href: "/about"          },
      { name: "Contact",         href: "/contact"        },
      { name: "Blog",            href: "/blog"           },
      { name: "Privacy Policy",  href: "/privacy-policy" },
      { name: "Terms of Service", href: "/terms"         },
    ],
  },
];

// ---------------------------------------------------------------------------
// Current year — evaluated at build time for static pages (correct behavior).
// For dynamic rendering, this will be evaluated per-request.
// ---------------------------------------------------------------------------
const CURRENT_YEAR = new Date().getFullYear();

// ---------------------------------------------------------------------------
// Shared link list — used by both mobile and desktop
// ---------------------------------------------------------------------------
function FooterLinkList({ links }) {
  return (
    <ul className="space-y-1">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="
              block text-sm text-gray-600
              hover:text-blue-600 hover:underline
              transition-colors
              py-2 sm:py-1
              min-h-[44px] sm:min-h-0 flex items-center
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-blue-500 focus-visible:rounded
            "
          >
            {link.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// ---------------------------------------------------------------------------
// Mobile accordion section
// ---------------------------------------------------------------------------
function MobileAccordionSection({ heading, links }) {
  return (
    <details className="group border border-gray-200 rounded-xl">
      <summary
        className="
          flex justify-between items-center cursor-pointer
          list-none px-4 py-3 min-h-[44px]
          focus-visible:outline-none focus-visible:ring-2
          focus-visible:ring-blue-500 focus-visible:rounded-xl
        "
        // Announce the expanded state explicitly for screen readers
        // (details/summary does this natively, but aria-expanded
        //  reinforces it for older AT)
      >
        <span className="font-semibold text-gray-900 text-sm">{heading}</span>
        {/* SVG chevron — properly hidden from AT */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-gray-400 transition-transform duration-200 group-open:rotate-180 shrink-0"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </summary>

      <div className="px-4 pb-3">
        <FooterLinkList links={links} />
      </div>
    </details>
  );
}

// ---------------------------------------------------------------------------
// Footer — Server Component (no "use client" needed)
// ---------------------------------------------------------------------------
export default function Footer() {
  return (
    <footer
      className="border-t border-gray-200 bg-white"
      aria-label="Site footer"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 py-10">

        {/* ── Mobile: Accordion (hidden on sm+) ─────────────────────────── */}
        <nav
          className="sm:hidden space-y-2 mb-10"
          aria-label="Footer navigation"
        >
          {FOOTER_SECTIONS.map((section) => (
            <MobileAccordionSection
              key={section.heading}
              heading={section.heading}
              links={section.links}
            />
          ))}
        </nav>

        {/* ── Desktop: Grid (hidden below sm) ───────────────────────────── */}
        <nav
          className="hidden sm:grid sm:grid-cols-4 gap-8 mb-10"
          aria-label="Footer navigation"
        >
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.heading}>
              {/*
                Using <p> with bold styling rather than <h3/h4>
                Footer nav headings don't carry document outline weight —
                using heading elements here would pollute the heading
                hierarchy for screen reader users navigating by heading.
              */}
              <p className="font-bold text-gray-900 text-sm mb-3">
                {section.heading}
              </p>
              <FooterLinkList links={section.links} />
            </div>
          ))}
        </nav>

        {/* ── Bottom bar ─────────────────────────────────────────────────── */}
        <div className="border-t border-gray-200 pt-6">
          <div className="flex flex-col items-center text-center gap-4 sm:flex-row sm:justify-between sm:text-left">

            {/* Brand */}
            <Link
              href="/"
              className="flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:rounded"
              aria-label="ModifyPDF — go to homepage"
            >
              <Image
                src="/logo.png"
                alt="logo"
                width={24}
                height={24}
                className="w-6 h-6 object-contain"
                aria-hidden="true"
              />
              <span className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                ModifyPDF
              </span>
            </Link>

            {/* Copyright */}
            <p className="text-sm text-gray-500">
              © {CURRENT_YEAR} ModifyPDF. All rights reserved.
            </p>

            {/* Origin */}
            <p className="text-xs text-gray-400" aria-label="Made with love in India">
              Made with ❤️ in India 🇮🇳
            </p>

          </div>
        </div>
      </div>
    </footer>
  );
}