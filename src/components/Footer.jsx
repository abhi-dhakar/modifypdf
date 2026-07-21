import Link from "next/link";
import Image from "next/image";

// ---------------------------------------------------------------------------
// Footer navigation data
// ---------------------------------------------------------------------------
const FOOTER_SECTIONS = [
  {
    heading: "Popular Tools",
    links: [
      { name: "Merge PDF", href: "/merge-pdf" },
      { name: "Compress PDF", href: "/compress-pdf" },
      { name: "Split PDF", href: "/split-pdf" },
      { name: "PDF to Word", href: "/pdf-to-word" },
    ],
  },
  {
    heading: "Convert",
    links: [
      { name: "JPG to PDF", href: "/jpg-to-pdf" },
      { name: "PDF to JPG", href: "/pdf-to-jpg" },
      { name: "Word to PDF", href: "/word-to-pdf" },
    ],
  },
  {
    heading: "More Tools",
    links: [
      { name: "Rotate PDF", href: "/rotate-pdf" },
      { name: "Add Watermark", href: "/add-watermark" },
      { name: "Lock PDF", href: "/lock-pdf" },
      { name: "Unlock PDF", href: "/unlock-pdf" },
    ],
  },
  {
    heading: "Company",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Contact", href: "/contact" },
      { name: "Blog", href: "/blog" },
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Terms of Service", href: "/terms" },
    ],
  },
];

const CURRENT_YEAR = new Date().getFullYear();

// ---------------------------------------------------------------------------
// Shared link list
// ---------------------------------------------------------------------------
function FooterLinkList({ links }) {
  return (
    <ul className="space-y-1">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="
              block text-sm text-gray-500
              py-1.5 sm:py-1
              min-h-[44px] sm:min-h-0 flex items-center
              transition-colors duration-150
              hover:text-red-600
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-red-500 focus-visible:rounded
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
    <details className="group rounded-xl border border-gray-100 bg-gray-50">
      <summary
        className="
          flex cursor-pointer list-none items-center justify-between
          px-4 py-3.5 min-h-[48px]
          focus-visible:outline-none focus-visible:ring-2
          focus-visible:ring-red-500 focus-visible:rounded-xl
        "
      >
        <span className="text-sm font-bold text-gray-900">{heading}</span>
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
          className="shrink-0 text-gray-400 transition-transform duration-200 group-open:rotate-180"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </summary>

      <div className="px-4 pb-4 pt-1 border-t border-gray-100">
        <FooterLinkList links={links} />
      </div>
    </details>
  );
}

// ---------------------------------------------------------------------------
// Footer — Server Component
// ---------------------------------------------------------------------------
export default function Footer() {
  return (
    <footer
      className="border-t border-gray-100 bg-white"
      aria-label="Site footer"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8 lg:px-10 py-12 sm:py-16">
        {/* ── Top: Brand + tagline ──────────────────────────────────────── */}
        <div className="mb-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-100 focus-visible:rounded-xl"
            aria-label="ModifyPDF — go to homepage"
          >
             <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg bg-red-100">
                    <Image src="/logo.png" alt="ModifyPDF logo" width={32} height={32} />
                  </div>
            <span className="text-lg font-black tracking-tight text-gray-900 transition-colors group-hover:text-red-600">
              Modify<span className="text-red-600">PDF</span>
            </span>
          </Link>

          <p className="max-w-sm text-sm leading-relaxed text-gray-500">
            Free online PDF tools — no sign-up, no watermarks, no limits. Works
            in your browser.
          </p>
        </div>

        {/* ── Mobile: Accordion ────────────────────────────────────────── */}
        <nav
          className="space-y-2 sm:hidden mb-10"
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

        {/* ── Desktop: 4-column grid ────────────────────────────────────── */}
        <nav
          className="hidden sm:grid sm:grid-cols-4 gap-8 mb-12"
          aria-label="Footer navigation"
        >
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.heading}>
              <p className="mb-4 text-xs font-black uppercase tracking-widest text-gray-900">
                {section.heading}
              </p>
              <FooterLinkList links={section.links} />
            </div>
          ))}
        </nav>

        {/* ── Bottom bar ───────────────────────────────────────────────── */}
        <div className="flex flex-col items-center gap-4 border-t border-gray-100 pt-8 sm:flex-row sm:justify-between">
          {/* Copyright */}
          <p className="text-sm text-gray-400">
            © {CURRENT_YEAR} ModifyPDF. All rights reserved.
          </p>

          {/* Legal links */}
          <div className="flex items-center gap-6">
            {[
              { name: "Privacy Policy", href: "/privacy-policy" },
              { name: "Terms", href: "/terms" },
              { name: "Contact", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-gray-400 transition-colors hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:rounded"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Origin */}
          <p
            className="text-xs text-gray-400"
            aria-label="Made with love in India"
          >
            India 🇮🇳
          </p>
        </div>
      </div>
    </footer>
  );
}
