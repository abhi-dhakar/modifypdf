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

const TICKER_ITEMS = [
  "Free forever",
  "No sign-up",
  "No watermarks",
  "11 PDF tools",
  "Runs in your browser",
  "Files never leave your device",
];

// ---------------------------------------------------------------------------
// Marquee ticker — duplicated track for a seamless loop
// ---------------------------------------------------------------------------
function Ticker() {
  return (
    <div className="nb-marquee" aria-hidden="true">
      {[0, 1].map((track) => (
        <div className="nb-marquee-track" key={track}>
          {TICKER_ITEMS.map((item) => (
            <span className="nb-marquee-item" key={`${track}-${item}`}>
              {item}
              <span className="nb-marquee-star">✦</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Shared link list
// ---------------------------------------------------------------------------
function FooterLinkList({ links }) {
  return (
    <ul className="space-y-1.5 list-none">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="flex min-h-[36px] items-center gap-2 text-sm font-medium text-nb-cream/80 transition-colors duration-150 hover:text-nb-lemon focus-visible:outline-none sm:min-h-0 sm:py-1"
          >
            <span
              className="h-1.5 w-1.5 shrink-0 bg-nb-lemon/70"
              aria-hidden="true"
            />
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
    <details className="group border-2 border-nb-cream/30 bg-nb-cream/5">
      <summary
        className="flex min-h-[48px] cursor-pointer list-none items-center justify-between px-4 py-3.5 focus-visible:outline-none"
      >
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-nb-lemon">
          {heading}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0 text-nb-cream transition-transform duration-200 group-open:rotate-180"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </summary>

      <div className="border-t-2 border-dashed border-nb-cream/30 px-4 pb-4 pt-3">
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
    <footer className="mt-0 bg-nb-ink text-nb-cream" aria-label="Site footer">
      <Ticker />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 md:px-8 lg:px-10">
        {/* ── Top: Brand + tagline ──────────────────────────────────────── */}
        <div className="mb-12 flex flex-col items-start gap-6 border-b-2 border-dashed border-nb-cream/25 pb-10 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-none"
            aria-label="ModifyPDF — go to homepage"
          >
            <span className="flex h-11 w-11 items-center justify-center border-[3px] border-nb-cream bg-nb-lemon shadow-nb-xs transition-transform group-hover:-rotate-6">
              <Image src="/logo.png" alt="" width={24} height={24} />
            </span>
            <span className="flex flex-col">
              <span className="font-display text-2xl leading-none tracking-tight text-nb-cream">
                Modify
                <span className="text-nb-coral">PDF</span>
              </span>
              <span className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-nb-cream/60">
                Free PDF tools forever
              </span>
            </span>
          </Link>

          <p className="max-w-sm text-sm leading-relaxed text-nb-cream/70">
            Every tool runs inside your browser — your files are never uploaded,
            stored, or watermarked. Built for students, freelancers and small
            teams.
          </p>
        </div>

        {/* ── Mobile: Accordion ────────────────────────────────────────── */}
        <nav className="mb-10 space-y-2 sm:hidden" aria-label="Footer navigation">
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
          className="mb-12 hidden gap-8 sm:grid sm:grid-cols-4"
          aria-label="Footer navigation"
        >
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.heading}>
              <p className="mb-4 inline-block border-b-[3px] border-nb-lemon pb-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-nb-lemon">
                {section.heading}
              </p>
              <FooterLinkList links={section.links} />
            </div>
          ))}
        </nav>

        {/* ── Bottom bar ───────────────────────────────────────────────── */}
        <div className="flex flex-col items-center gap-4 border-t-2 border-nb-cream/25 pt-8 sm:flex-row sm:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-wider text-nb-cream/60">
            © {CURRENT_YEAR} ModifyPDF. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            {[
              { name: "Privacy", href: "/privacy-policy" },
              { name: "Terms", href: "/terms" },
              { name: "Contact", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono text-[11px] font-bold uppercase tracking-wider text-nb-cream/70 transition-colors hover:text-nb-lemon focus-visible:outline-none"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <p
            className="inline-flex items-center gap-1.5 border-2 border-nb-cream/40 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-nb-cream/70"
            aria-label="Made with love in India"
          >
            Made in India 🇮🇳
          </p>
        </div>
      </div>
    </footer>
  );
}
