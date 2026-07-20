import Link from "next/link";
import dynamic from "next/dynamic";
import {
  Archive,
  ArrowRight,
  ChevronDown,
  Combine,
  FileImage,
  FileText,
  Lock,
  RotateCw,
  Scissors,
  ShieldCheck,
  Smartphone,
  Stamp,
  Unlock,
  Zap,
} from "lucide-react";

import HomeAnimationsClient from "@/components/HomeAnimationsClient";
// ---------------------------------------------------------------------------
// HomeAnimations is client-only (scroll observers, etc.)
// Dynamic import with ssr:false keeps it out of the server bundle
// ---------------------------------------------------------------------------
// const HomeAnimations = dynamic(() => import("@/components/HomeAnimations"), {
//   ssr: false,
// });

// ---------------------------------------------------------------------------
// Viewport — homepage uses a different theme color than the rest of the site
// ---------------------------------------------------------------------------
export const viewport = {
  themeColor: "#f6f5f1",
};

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------
export const metadata = {
  title: "Free PDF Tools Online — Merge, Split, Compress | ModifyPDF",
  description:
    "Merge, split, compress, convert and rotate PDFs online for free. No sign-up, no watermark, fast and secure. 11 free PDF tools in your browser.",
  alternates: {
    canonical: "https://www.modifypdf.in",
  },
  openGraph: {
    title: "Free PDF Tools Online — Merge, Split, Compress | ModifyPDF",
    description:
      "Merge, split, compress, convert and rotate PDFs online for free. No sign-up, no watermark, fast and secure.",
    url: "https://www.modifypdf.in",
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ModifyPDF — Free Online PDF Tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free PDF Tools Online — Merge, Split, Compress | ModifyPDF",
    description:
      "Merge, split, compress, convert and rotate PDFs online for free.",
    images: ["/og-image.jpg"],
  },
};

// ---------------------------------------------------------------------------
// Data — tools list is the single source of truth for this page.
// TODO: move to src/lib/tools.js to share with Sidebar.jsx
// ---------------------------------------------------------------------------
const TOOLS = [
  {
    name: "Merge PDF",
    path: "/merge-pdf",
    icon: Combine,
    desc: "Combine multiple PDFs into one.",
    badge: "Popular",
  },
  {
    name: "Add Watermark",
    path: "/add-watermark",
    icon: Stamp,
    desc: "Stamp text onto your pages.",
    badge: "New",
  },
  {
    name: "Split PDF",
    path: "/split-pdf",
    icon: Scissors,
    desc: "Extract pages or split by range.",
  },
  {
    name: "Compress PDF",
    path: "/compress-pdf",
    icon: Archive,
    desc: "Reduce size, keep quality.",
    badge: "Smart",
  },
  {
    name: "PDF to Word",
    path: "/pdf-to-word",
    icon: FileText,
    desc: "Convert to editable .docx.",
  },
  {
    name: "Word to PDF",
    path: "/word-to-pdf",
    icon: FileText,
    desc: "Convert .doc/.docx to PDF.",
  },
  {
    name: "JPG to PDF",
    path: "/jpg-to-pdf",
    icon: FileImage,
    desc: "Convert images into a PDF.",
  },
  {
    name: "PDF to JPG",
    path: "/pdf-to-jpg",
    icon: FileImage,
    desc: "Convert pages to images.",
  },
  {
    name: "Rotate PDF",
    path: "/rotate-pdf",
    icon: RotateCw,
    desc: "Fix upside-down scans.",
  },
  {
    name: "Lock PDF",
    path: "/lock-pdf",
    icon: Lock,
    desc: "Protect with a password.",
  },
  {
    name: "Unlock PDF",
    path: "/unlock-pdf",
    icon: Unlock,
    desc: "Remove password security.",
  },
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "100% Private",
    desc: "Files deleted immediately after processing. We never read or store your documents.",
  },
  {
    icon: Zap,
    title: "Lightning fast",
    desc: "Optimised processing gives you results in seconds, every time.",
  },
  {
    icon: Smartphone,
    title: "Works everywhere",
    desc: "Fully responsive on desktop, tablet, and mobile browsers.",
  },
];

const FAQS = [
  {
    q: "Is ModifyPDF completely free?",
    a: "Yes. All PDF tools are free to use with no hidden fees, no sign-up, and no watermarks.",
  },
  {
    q: "Are my files safe?",
    a: "Files are processed securely and deleted immediately after processing. We never store, read, or share your documents.",
  },
  {
    q: "Do I need to install anything?",
    a: "No. ModifyPDF works in your browser on desktop, tablet, and mobile devices.",
  },
  {
    q: "What formats are supported?",
    a: "ModifyPDF supports PDF, DOC, DOCX, JPG, and PNG formats across the available tools.",
  },
  {
    q: "Can I merge and compress a PDF on the same website?",
    a: "Yes. You can merge multiple PDFs, then use the Compress PDF tool to reduce the final file size before sharing or uploading it.",
  },
  {
    q: "Will my PDF get a watermark?",
    a: "No. ModifyPDF does not add branding or watermarks to your downloaded files. You can add your own watermark only when you choose the Add Watermark tool.",
  },
  {
    q: "Can I use these PDF tools for office and school documents?",
    a: "Yes. ModifyPDF works well for assignments, resumes, invoices, reports, forms, scanned pages, certificates, and other everyday documents.",
  },
];

// Quick links — first 4 tools
const QUICK_LINKS = TOOLS.slice(0, 4).map((t) => ({
  label: t.name,
  href: t.path,
}));

// Remaining tool count for "+ N more" badge
const MORE_COUNT = TOOLS.length - QUICK_LINKS.length;

const WORKFLOW_GROUPS = [
  {
    title: "Organize PDF pages",
    desc: "Combine reports, remove unwanted pages, or fix scanned documents before sharing them.",
    links: [
      { label: "Merge PDF files", href: "/merge-pdf" },
      { label: "Split PDF pages", href: "/split-pdf" },
      { label: "Rotate PDF pages", href: "/rotate-pdf" },
    ],
  },
  {
    title: "Compress and share",
    desc: "Make large PDFs easier to email, upload to forms, or send through messaging apps.",
    links: [
      { label: "Compress PDF online", href: "/compress-pdf" },
      { label: "Add a watermark", href: "/add-watermark" },
      { label: "Lock PDF with password", href: "/lock-pdf" },
    ],
  },
  {
    title: "Convert documents",
    desc: "Turn PDFs into editable files or create clean PDFs from Word documents and images.",
    links: [
      { label: "PDF to Word", href: "/pdf-to-word" },
      { label: "Word to PDF", href: "/word-to-pdf" },
      { label: "JPG to PDF", href: "/jpg-to-pdf" },
      { label: "PDF to JPG", href: "/pdf-to-jpg" },
    ],
  },
];

const STATS = [
  ["11+", "PDF tools"],
  ["100%", "Free forever"],
  ["0", "Sign-ups needed"],
  ["0", "Watermarks added"],
];

const HOW_IT_WORKS = [
  {
    number: "1",
    title: "Pick a tool",
    desc: `Choose from ${TOOLS.length} free PDF tools above — merge, convert, compress, and more.`,
  },
  {
    number: "2",
    title: "Upload your file",
    desc: "Drag and drop or browse. Supports PDF, DOCX, JPG, and PNG up to 100 MB.",
  },
  {
    number: "3",
    title: "Download instantly",
    desc: "Your file is processed and ready to download. Originals are deleted automatically.",
  },
];

// ---------------------------------------------------------------------------
// JSON-LD — WebApplication schema
// ---------------------------------------------------------------------------
function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ModifyPDF",
    url: "https://www.modifypdf.in",
    description:
      "Free online PDF tools to merge, split, compress, convert, watermark, lock, unlock and rotate PDFs.",
    applicationCategory: "Utility",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    featureList: TOOLS.map((tool) => tool.name),
    creator: {
      "@type": "Organization",
      name: "ModifyPDF",
      url: "https://www.modifypdf.in",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ---------------------------------------------------------------------------
// JSON-LD — FAQPage schema
// ---------------------------------------------------------------------------
function FaqJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ---------------------------------------------------------------------------
// Brand wordmark
// ---------------------------------------------------------------------------
function Brand() {
  return (
    <span className="font-serif text-2xl tracking-tight text-slate-950">
      Modify<span className="text-cyan-700">PDF</span>
    </span>
  );
}

// ---------------------------------------------------------------------------
// Shared link button style
// ---------------------------------------------------------------------------
const pillLinkClass =
  "rounded-full border border-slate-300 bg-white/60 px-5 py-2 text-sm " +
  "text-slate-600 shadow-sm transition duration-300 hover:-translate-y-0.5 " +
  "hover:border-cyan-700 hover:bg-white hover:text-cyan-700 hover:shadow-md " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500";

// ---------------------------------------------------------------------------
// Homepage
// ---------------------------------------------------------------------------
export default function Home() {
  return (
    <>
      {/* JSON-LD in document — Google accepts body placement */}
      <JsonLd />
      <FaqJsonLd />

      {/* Client-only scroll animations — no SSR needed */}
      <HomeAnimationsClient />

      {/*
        STRUCTURE:
          <header>  — site nav (landmark, sibling to main)
          <main>    — primary page content only
      */}

      {/* ── Site Header ──────────────────────────────────────────────────── */}
      <header
        data-reveal="fade"
        className="relative z-[100] border-b border-slate-950/10 bg-[#f6f5f1]/95 backdrop-blur-sm"
        aria-label="Site header"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          {/* Logo */}
          <Link href="/" aria-label="ModifyPDF — go to homepage">
            <Brand />
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden items-center gap-9 text-sm text-slate-600 sm:flex"
            aria-label="Main navigation"
          >
            {/* Tools dropdown — button trigger for keyboard accessibility */}
            <div className="group relative">
              <button
                type="button"
                className="
                  inline-flex min-h-10 items-center gap-1
                  hover:text-cyan-700 transition-colors
                  focus-visible:outline-none focus-visible:ring-2
                  focus-visible:ring-cyan-500 rounded
                "
                aria-haspopup="true"
                aria-expanded="false"
              >
                Tools
                <ChevronDown
                  size={14}
                  className="transition duration-200 group-hover:rotate-180"
                  aria-hidden="true"
                />
              </button>

              {/* Dropdown — visible on hover OR focus-within */}
              <div
                className="
                  invisible absolute left-1/2 top-full z-[110] w-[520px]
                  -translate-x-1/2 translate-y-2 pt-3 opacity-0
                  transition duration-200
                  group-hover:visible group-hover:translate-y-0 group-hover:opacity-100
                  group-focus-within:visible group-focus-within:translate-y-0
                  group-focus-within:opacity-100
                "
                role="menu"
              >
                <div
                  className="
                    grid grid-cols-2 gap-1 rounded-2xl border
                    border-slate-950/10 bg-white p-3 shadow-2xl shadow-slate-900/10
                  "
                >
                  {TOOLS.map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <Link
                        key={tool.path}
                        href={tool.path}
                        role="menuitem"
                        className="
                          group/item flex items-center gap-3 rounded-xl p-3
                          transition hover:bg-cyan-50
                          focus-visible:outline-none focus-visible:ring-2
                          focus-visible:ring-cyan-500
                        "
                      >
                        <span
                          className="
                            flex h-10 w-10 shrink-0 items-center justify-center
                            rounded-lg bg-cyan-50 text-cyan-700 transition
                            group-hover/item:bg-cyan-700 group-hover/item:text-white
                          "
                          aria-hidden="true"
                        >
                          <Icon size={16} />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-bold text-slate-950">
                            {tool.name}
                          </span>
                          <span className="block truncate text-xs text-slate-500">
                            {tool.desc}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            <Link
              href="/blog"
              className="hover:text-cyan-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
            >
              Blog
            </Link>
            <Link
              href="/about"
              className="hover:text-cyan-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
            >
              About
            </Link>
          </nav>

          {/* CTA */}
          <Link
            href="/merge-pdf"
            className="
              inline-flex min-h-10 items-center justify-center rounded-xl
              bg-slate-950 px-5 text-sm font-bold text-white
              transition duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-lg
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500
            "
          >
            Get started{" "}
            <ArrowRight size={14} className="ml-1" aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* ── Main Content ─────────────────────────────────────────────────── */}
      <main
        id="main-content"
        className="min-h-screen bg-[#f6f5f1] text-slate-950"
      >
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
          {/* ── Hero ───────────────────────────────────────────────────────── */}
          <section
            aria-labelledby="hero-heading"
            className="grid items-center gap-12 lg:grid-cols-[1fr_320px]"
          >
            <div data-reveal style={{ "--reveal-delay": "100ms" }}>
              <p className="mb-8 text-xs font-black uppercase tracking-[0.28em] text-cyan-700">
                Free · no sign-up · no watermarks
              </p>
              <h1
                id="hero-heading"
                className="max-w-xl font-serif text-6xl font-black leading-[0.92] tracking-tight text-slate-950 sm:text-7xl"
              >
                Your PDF,
                <br />
                <span className="italic text-cyan-700">modified.</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600">
                Merge, split, compress, convert — {TOOLS.length} tools to handle
                any PDF task, right in your browser.
              </p>
              <div className="mt-9 flex max-w-lg flex-wrap gap-3">
                {QUICK_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={pillLinkClass}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link href="#tools" className={pillLinkClass}>
                  + {MORE_COUNT} more
                </Link>
              </div>
            </div>

            {/* Decorative PDF illustration */}
            <div
              data-reveal="scale"
              style={{ "--reveal-delay": "260ms" }}
              className="group relative mx-auto hidden h-64 w-64 lg:block"
              aria-hidden="true"
            >
              <div className="absolute left-16 top-12 h-36 w-36 rounded-xl border border-slate-300 bg-white shadow-sm transition duration-500 group-hover:translate-x-2 group-hover:translate-y-1" />
              <div className="absolute left-10 top-4 h-44 w-40 rounded-xl border border-slate-300 bg-white shadow-sm transition duration-500 group-hover:-translate-y-2 group-hover:shadow-xl">
                <div className="absolute right-0 top-0 h-10 w-10 rounded-bl-xl border-b border-l border-slate-300 bg-[#f6f5f1]" />
                <div className="m-5 h-3 w-11 rounded bg-cyan-700" />
                <div className="mx-5 mt-7 h-1.5 w-24 rounded bg-slate-200" />
                <div className="mx-5 mt-4 h-1.5 w-28 rounded bg-slate-200" />
                <div className="mx-5 mt-4 h-1.5 w-16 rounded bg-cyan-100" />
                <div className="mx-5 mt-4 h-1.5 w-20 rounded bg-slate-200" />
              </div>
              <div className="absolute bottom-8 right-7 flex h-14 w-14 items-center justify-center rounded-full bg-slate-950 text-white shadow-lg transition duration-500 group-hover:rotate-12 group-hover:scale-110">
                <Scissors size={26} />
              </div>
            </div>
          </section>

          {/* ── All Tools Grid ─────────────────────────────────────────────── */}
          <section
            id="tools"
            aria-labelledby="tools-heading"
            className="mt-16"
            data-reveal
          >
            <p
              id="tools-heading"
              className="mb-6 text-xs font-black uppercase tracking-[0.28em] text-slate-400"
            >
              All tools
            </p>
            <div className="overflow-hidden rounded-3xl border border-slate-950/15 bg-white/75 shadow-sm">
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 list-none">
                {TOOLS.map((tool, index) => {
                  const Icon = tool.icon;
                  // Border-right on all except last in each row of 3
                  const isLastInRow = (index + 1) % 3 === 0;
                  return (
                    <li
                      key={tool.path}
                      className={`border-b border-slate-950/10 ${
                        isLastInRow ? "" : "lg:border-r"
                      }`}
                    >
                      <Link
                        href={tool.path}
                        className="group relative flex flex-col min-h-40 p-8 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl h-full"
                      >
                        {tool.badge && (
                          <span className="absolute right-5 top-5 rounded-full bg-slate-700 px-3 py-1 text-[10px] font-black uppercase tracking-wide text-white">
                            {tool.badge}
                          </span>
                        )}
                        <span
                          className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 transition duration-300 group-hover:scale-110 group-hover:bg-cyan-700 group-hover:text-white"
                          aria-hidden="true"
                        >
                          <Icon size={18} />
                        </span>
                        {/*
                          h3 — correct level: page h1 → section label (p) → tool name (h3)
                          These are cards within a labeled section, not top-level headings
                        */}
                        <h3 className="text-lg font-black text-slate-950">
                          {tool.name}
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-slate-500">
                          {tool.desc}
                        </p>
                      </Link>
                    </li>
                  );
                })}
                {/* Decorative fill cell — hidden from AT */}
                <li
                  className="hidden min-h-40 bg-gradient-to-br from-[#ecebe7] to-[#d8d6d0] lg:block"
                  aria-hidden="true"
                />
              </ul>
            </div>
          </section>

          {/* ── Stats ──────────────────────────────────────────────────────── */}
          <section aria-label="Statistics" className="mt-20" data-reveal>
            <ul className="grid overflow-hidden rounded-2xl border border-slate-950/15 bg-white/75 sm:grid-cols-4 list-none">
              {STATS.map(([value, label]) => (
                <li
                  key={label}
                  className="group border-b border-slate-950/10 px-6 py-8 text-center transition duration-300 hover:bg-white sm:border-b-0 sm:border-r last:border-r-0"
                >
                  <div
                    className="font-serif text-4xl text-cyan-700 transition duration-300 group-hover:-translate-y-1 group-hover:scale-105"
                    aria-label={`${value} ${label}`}
                  >
                    {value}
                  </div>
                  <p className="mt-3 text-sm text-slate-400" aria-hidden="true">
                    {label}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* ── About / Editorial ──────────────────────────────────────────── */}
          <section
            aria-labelledby="about-heading"
            className="mt-20"
            data-reveal
          >
            <div className="grid gap-10 rounded-3xl border border-slate-950/15 bg-white/65 p-8 sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <p className="mb-5 text-xs font-black uppercase tracking-[0.28em] text-slate-400">
                  Online PDF editor
                </p>
                <h2
                  id="about-heading"
                  className="font-serif text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl"
                >
                  Everything you need to modify PDF files online.
                </h2>
              </div>
              <div className="space-y-5 text-base leading-8 text-slate-600">
                <p>
                  ModifyPDF is built for quick document work: merge PDF files
                  into one document, split a PDF into selected pages, compress a
                  PDF for email, convert PDF to Word, turn Word or JPG files
                  into PDFs, rotate pages, add a watermark, and protect files
                  with a password.
                </p>
                <p>
                  The tools run in your browser and are designed for everyday
                  tasks — from school assignments and office reports to
                  invoices, scanned documents, application forms, and client
                  files. You do not need an account, and your output files do
                  not include a ModifyPDF watermark.
                </p>
              </div>
            </div>
          </section>

          {/* ── Workflow Groups ────────────────────────────────────────────── */}
          <section
            aria-labelledby="workflows-heading"
            className="mt-20"
            data-reveal
          >
            <p
              id="workflows-heading"
              className="mb-6 text-xs font-black uppercase tracking-[0.28em] text-slate-400"
            >
              Popular PDF workflows
            </p>
            <div className="grid gap-8 lg:grid-cols-3">
              {WORKFLOW_GROUPS.map((group) => (
                <article
                  key={group.title}
                  className="rounded-2xl border border-slate-950/15 bg-white/65 p-8 transition duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-xl"
                >
                  {/* h3 — correct: child of section with h2-level label */}
                  <h3 className="text-xl font-black text-slate-950">
                    {group.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {group.desc}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {group.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-700 hover:text-cyan-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ── How It Works ───────────────────────────────────────────────── */}
          <section aria-labelledby="how-heading" className="mt-20" data-reveal>
            <p
              id="how-heading"
              className="mb-6 text-xs font-black uppercase tracking-[0.28em] text-slate-400"
            >
              How it works
            </p>
            <ol className="grid gap-8 md:grid-cols-3 list-none">
              {HOW_IT_WORKS.map((item) => (
                <li key={item.number}>
                  <article className="group h-full rounded-2xl border border-slate-950/15 bg-white/65 p-8 transition duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-xl">
                    <div
                      className="font-serif text-5xl text-stone-300 transition duration-300 group-hover:text-cyan-700"
                      aria-hidden="true"
                    >
                      {item.number}
                    </div>
                    <h3 className="mt-4 text-lg font-black text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-base leading-7 text-slate-500">
                      {item.desc}
                    </p>
                  </article>
                </li>
              ))}
            </ol>
          </section>

          {/* ── Why ModifyPDF ──────────────────────────────────────────────── */}
          <section aria-labelledby="why-heading" className="mt-20" data-reveal>
            <p
              id="why-heading"
              className="mb-6 text-xs font-black uppercase tracking-[0.28em] text-slate-400"
            >
              Why ModifyPDF
            </p>
            <ul className="grid gap-8 md:grid-cols-3 list-none">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <li key={feature.title}>
                    <article className="group flex gap-6 h-full rounded-2xl border border-slate-950/15 bg-white/65 p-8 transition duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-xl">
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 transition duration-300 group-hover:scale-110 group-hover:bg-cyan-700 group-hover:text-white"
                        aria-hidden="true"
                      >
                        <Icon size={18} />
                      </div>
                      <div>
                        <h3 className="font-black text-slate-950">
                          {feature.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-slate-500">
                          {feature.desc}
                        </p>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* ── FAQ ────────────────────────────────────────────────────────── */}
          <section aria-labelledby="faq-heading" className="mt-20" data-reveal>
            <p
              id="faq-heading"
              className="mb-6 text-xs font-black uppercase tracking-[0.28em] text-slate-400"
            >
              FAQ
            </p>
            <div className="space-y-3">
              {FAQS.map((faq, index) => (
                <details
                  key={index}
                  className="group rounded-2xl border border-slate-950/15 bg-white/75 px-6 py-4 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between text-base font-black text-slate-950 [&::-webkit-details-marker]:hidden min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded">
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={16}
                      className="text-slate-400 transition duration-200 group-open:rotate-180 shrink-0 ml-4"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-500 pb-2">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* ── CTA ────────────────────────────────────────────────────────── */}
          <section
            aria-label="Get started with ModifyPDF"
            className="mt-20"
            data-reveal
          >
            <div className="rounded-3xl bg-slate-950 px-6 py-16 text-center text-white shadow-2xl">
              <h2 className="font-serif text-4xl font-black tracking-tight sm:text-5xl">
                Ready to modify your PDF?
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400">
                No account needed. Works in your browser. Done in seconds.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/merge-pdf"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-white px-7 text-sm font-black text-slate-950 transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-50 hover:shadow-lg sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Merge PDF
                </Link>
                <Link
                  href="/compress-pdf"
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-cyan-700 px-7 text-sm font-black text-white transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-600 hover:shadow-lg sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  Compress PDF{" "}
                  <ArrowRight
                    size={16}
                    className="transition duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="#tools"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-xl px-7 text-sm font-bold text-slate-400 transition hover:text-white sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                >
                  Browse all tools
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
