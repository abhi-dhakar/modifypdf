import Link from "next/link";
import {
  Archive,
  ArrowRight,
  ChevronDown,
  CheckCircle,
  Combine,
  FileImage,
  FileText,
  Globe,
  Lock,
  RotateCw,
  Scissors,
  ShieldCheck,
  Smartphone,
  Stamp,
  Star,
  Unlock,
  Users,
  Zap,
} from "lucide-react";
import HomeAnimations from "@/components/HomeAnimations";
import HomeHeader from "@/components/HomeHeader";
// ---------------------------------------------------------------------------
// Viewport & Metadata
// ---------------------------------------------------------------------------
export const viewport = { themeColor: "#ffffff" };

export const metadata = {
  title: "Free PDF Tools Online — Merge, Split, Compress | ModifyPDF",
  description:
    "Merge, split, compress, convert and rotate PDFs online for free. No sign-up, no watermark, fast and secure. 11 free PDF tools in your browser.",
  alternates: { canonical: "https://www.modifypdf.in" },
  openGraph: {
    title: "Free PDF Tools Online — Merge, Split, Compress | ModifyPDF",
    description:
      "Merge, split, compress, convert and rotate PDFs online for free.",
    url: "https://www.modifypdf.in",
    siteName: "ModifyPDF",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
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
    images: ["/og-image.png"],
  },
};

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const TOOLS = [
  {
    name: "Merge PDF",
    path: "/merge-pdf",
    icon: Combine,
    desc: "Combine multiple PDFs into one document.",
    badge: "Popular",
    color: "bg-orange-500 text-white",
  },
  {
    name: "Split PDF",
    path: "/split-pdf",
    icon: Scissors,
    desc: "Extract pages or split into ranges.",
    color: "bg-blue-500 text-white",
  },
  {
    name: "Compress PDF",
    path: "/compress-pdf",
    icon: Archive,
    desc: "Reduce file size without quality loss.",
    badge: "Smart",
    color: "bg-green-500 text-white",
  },
  {
    name: "PDF to Word",
    path: "/pdf-to-word",
    icon: FileText,
    desc: "Convert PDF to editable .docx format.",
    color: "bg-indigo-500 text-white",
  },
  {
    name: "Word to PDF",
    path: "/word-to-pdf",
    icon: FileText,
    desc: "Turn .doc/.docx files into PDF.",
    color: "bg-violet-500 text-white",
  },
  {
    name: "JPG to PDF",
    path: "/jpg-to-pdf",
    icon: FileImage,
    desc: "Convert images into a PDF document.",
    color: "bg-pink-500 text-white",
  },
  {
    name: "PDF to JPG",
    path: "/pdf-to-jpg",
    icon: FileImage,
    desc: "Convert PDF pages to images.",
    color: "bg-rose-500 text-white",
  },
  {
    name: "Rotate PDF",
    path: "/rotate-pdf",
    icon: RotateCw,
    desc: "Fix upside-down or sideways pages.",
    color: "bg-amber-500 text-white",
  },
  {
    name: "Add Watermark",
    path: "/add-watermark",
    icon: Stamp,
    desc: "Stamp text onto every PDF page.",
    badge: "New",
    color: "bg-teal-500 text-white",
  },
  {
    name: "Lock PDF",
    path: "/lock-pdf",
    icon: Lock,
    desc: "Password-protect your PDF file.",
    color: "bg-red-500 text-white",
  },
  {
    name: "Unlock PDF",
    path: "/unlock-pdf",
    icon: Unlock,
    desc: "Remove password from a PDF.",
    color: "bg-emerald-500 text-white",
  },
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "100% Private & Secure",
    desc: "All files are processed in your browser. We never upload, store, or read your documents.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    desc: "No queues, no waiting. Get results in seconds powered by modern browser technology.",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: Smartphone,
    title: "Works Everywhere",
    desc: "Fully responsive on desktop, tablet, and mobile. No app or installation required.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
];

const STATS = [
  { value: "11+", label: "Free tools", icon: Star },
  { value: "100%", label: "Free forever", icon: CheckCircle },
  { value: "0", label: "Sign-ups needed", icon: Users },
  { value: "0", label: "Watermarks added", icon: Globe },
];

const FAQS = [
  {
    q: "Is ModifyPDF completely free?",
    a: "Yes. All PDF tools are free to use with no hidden fees, no sign-up, and no watermarks.",
  },
  {
    q: "Are my files safe?",
    a: "Files are processed in your browser and deleted immediately. We never store, read, or share your documents.",
  },
  {
    q: "Do I need to install anything?",
    a: "No. ModifyPDF works entirely in your browser on desktop, tablet, and mobile devices.",
  },
  {
    q: "What formats are supported?",
    a: "ModifyPDF supports PDF, DOC, DOCX, JPG, and PNG formats across all available tools.",
  },
  {
    q: "Can I merge and compress a PDF on the same website?",
    a: "Yes. Merge multiple PDFs, then use the Compress PDF tool to reduce the file size before sharing.",
  },
  {
    q: "Will my PDF get a watermark?",
    a: "No. ModifyPDF never adds watermarks. You can add your own only when you explicitly choose the Add Watermark tool.",
  },
  {
    q: "Can I use these tools for work and school documents?",
    a: "Absolutely. ModifyPDF works great for assignments, invoices, contracts, scanned pages, certificates, and more.",
  },
];

// ---------------------------------------------------------------------------
// JSON-LD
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
    featureList: TOOLS.map((t) => t.name),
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
// Homepage
// ---------------------------------------------------------------------------
export default function Home() {
  return (
    <>
      <JsonLd />
      <FaqJsonLd />
      <HomeAnimations />
      <HomeHeader />

      {/* ── MAIN ───────────────────────────────────────────────────────── */}
      <main id="main-content" className="bg-white text-gray-900">
        {/* ── HERO ─────────────────────────────────────────────────────── */}
        <section
          aria-labelledby="hero-heading"
          className="relative overflow-hidden bg-gradient-to-b from-red-50 via-white to-white pt-20 pb-24 sm:pt-12 sm:pb-24"
        >
          {/* Background grid */}
          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "radial-gradient(circle, #000 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-5xl px-5 sm:px-8 text-center">
            {/* Trust badge */}
            <div
              data-reveal="fade"
              className="mb-8 inline-flex items-center gap-2  border border-red-100 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700"
            >
              <CheckCircle size={15} aria-hidden="true" />
              Free · No sign-up · No watermarks
            </div>

            <h1
              id="hero-heading"
              data-reveal
              style={{ "--reveal-delay": "100ms" }}
              className="mx-auto max-w-4xl text-5xl font-black leading-tight tracking-tight text-gray-900 sm:text-6xl lg:text-7xl"
            >
              Every PDF tool
              <br />
              <span className="bg-gradient-to-r from-red-600 to-rose-500 bg-clip-text text-transparent">
                you&apos;ll ever need
              </span>
            </h1>

            <p
              data-reveal
              style={{ "--reveal-delay": "200ms" }}
              className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-500 sm:text-xl"
            >
              Merge, split, compress, convert — {TOOLS.length} powerful PDF
              tools, completely free, right in your browser. No installation
              required.
            </p>

            <div
              data-reveal
              style={{ "--reveal-delay": "300ms" }}
              className="mt-10 flex flex-wrap items-center justify-center gap-3"
            >
              <Link
                href="/merge-pdf"
                className="inline-flex items-center gap-2  bg-red-600 px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-red-200 transition hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                Start for free <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="#tools"
                className="inline-flex items-center gap-2  border border-gray-200 bg-white px-7 py-3.5 text-base font-bold text-gray-700 shadow-sm transition hover:-translate-y-0.5 hover:text-red-600 hover:border-red-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
              >
                Browse tools
              </Link>
            </div>

            {/* Social proof */}
            <p
              data-reveal
              style={{ "--reveal-delay": "400ms" }}
              className="mt-10 text-sm text-gray-400"
            >
              Trusted by students, professionals, and businesses worldwide
            </p>
          </div>
        </section>

        {/* ── TOOLS GRID ───────────────────────────────────────────────── */}
        <section
          id="tools"
          aria-labelledby="tools-heading"
          className="py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-12 text-center" data-reveal>
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-red-600">
                All Tools
              </p>
              <h2
                id="tools-heading"
                className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl"
              >
                Everything you need for PDF
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base text-gray-500">
                All tools run directly in your browser — fast, private, and
                always free.
              </p>
            </div>

            <ul
              className="grid grid-cols-2 gap-4 list-none sm:grid-cols-3 lg:grid-cols-4"
              data-reveal
            >
              {TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <li key={tool.path}>
                    <Link
                      href={tool.path}
                      className="group relative flex h-full flex-col border border-gray-300 bg-gray-100 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gray-400 hover:bg-white hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                    >
                      {tool.badge && (
                        <span className="absolute right-3 top-3  bg-red-600 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wide text-white">
                          {tool.badge}
                        </span>
                      )}
                      <span
                        className={`mb-5 flex h-12 w-12 items-center justify-center  transition-all duration-300 ${tool.color} group-hover:text-white ${tool.hover}`}
                        aria-hidden="true"
                      >
                        <Icon size={22} />
                      </span>
                      <h3 className="text-base font-black text-gray-900">
                        {tool.name}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-gray-500">
                        {tool.desc}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-red-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        Try it free <ArrowRight size={12} aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ── STATS BANNER ─────────────────────────────────────────────── */}
        <section
          aria-label="Statistics"
          className="border-y border-gray-100 bg-gray-50 py-14"
          data-reveal
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <ul className="grid grid-cols-2 gap-8 list-none sm:grid-cols-4">
              {STATS.map(({ value, label, icon: Icon }) => (
                <li key={label} className="text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center bg-white shadow-sm border border-gray-100">
                    <Icon
                      size={20}
                      className="text-red-600"
                      aria-hidden="true"
                    />
                  </div>
                  <div
                    className="text-3xl font-black text-gray-900 sm:text-4xl"
                    aria-label={`${value} ${label}`}
                  >
                    {value}
                  </div>
                  <p className="mt-1 text-sm font-medium text-gray-500">
                    {label}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── HOW IT WORKS ─────────────────────────────────────────────── */}
        <section
          aria-labelledby="how-heading"
          className="py-20 sm:py-28"
          data-reveal
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="mb-14 text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-red-600">
                Simple process
              </p>
              <h2
                id="how-heading"
                className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl"
              >
                Done in 3 easy steps
              </h2>
            </div>

            <ol className="relative list-none">
              {/* Connecting line */}
              <div
                className="absolute left-[22px] top-10 hidden h-[calc(100%-80px)] w-px bg-gradient-to-b from-red-200 via-red-100 to-transparent sm:block"
                aria-hidden="true"
              />

              <div className="grid gap-8 sm:gap-10">
                {[
                  {
                    number: "01",
                    title: "Pick a tool",
                    desc: `Choose from ${TOOLS.length} free PDF tools — merge, convert, compress, and more.`,
                  },
                  {
                    number: "02",
                    title: "Upload your file",
                    desc: "Drag and drop or browse. Supports PDF, DOCX, JPG, and PNG up to 100 MB.",
                  },
                  {
                    number: "03",
                    title: "Download instantly",
                    desc: "Your file is ready in seconds. Originals are deleted automatically.",
                  },
                ].map((item) => (
                  <li key={item.number} className="flex items-start gap-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center  bg-red-600 text-sm font-black text-white shadow-lg shadow-red-100 z-10">
                      {item.number}
                    </div>
                    <div className="pt-1.5">
                      <h3 className="text-lg font-black text-gray-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-base leading-7 text-gray-500">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </div>
            </ol>
          </div>
        </section>

        {/* ── FEATURES ─────────────────────────────────────────────────── */}
        <section
          aria-labelledby="features-heading"
          className="bg-gray-50 py-20 sm:py-28"
          data-reveal
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="mb-14 text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-red-600">
                Why ModifyPDF
              </p>
              <h2
                id="features-heading"
                className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl"
              >
                Built for privacy and speed
              </h2>
            </div>

            <ul className="grid gap-6 list-none sm:grid-cols-3">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <li
                    key={feature.title}
                    className=" border border-red-100 bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div
                      className={`mb-5 flex h-14 w-14 items-center justify-center  ${feature.bg}`}
                      aria-hidden="true"
                    >
                      <Icon size={26} className={feature.color} />
                    </div>
                    <h3 className="text-lg font-black text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-gray-500">
                      {feature.desc}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ── ABOUT SECTION ────────────────────────────────────────────── */}
        <section
          aria-labelledby="about-heading"
          className="py-20 sm:py-28"
          data-reveal
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="overflow-hidden  bg-gradient-to-br from-red-600 to-rose-700 p-10 sm:p-14 text-white">
              <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16 items-center">
                <div>
                  <p className="mb-4 text-sm font-bold uppercase tracking-widest text-red-200">
                    About ModifyPDF
                  </p>
                  <h2
                    id="about-heading"
                    className="text-3xl font-black leading-tight tracking-tight sm:text-4xl"
                  >
                    Everything you need to work with PDFs — for free.
                  </h2>
                </div>
                <div className="space-y-4 text-base leading-8 text-red-100">
                  <p>
                    ModifyPDF gives you professional-grade PDF tools without the
                    cost. Merge, split, compress, convert, rotate, watermark,
                    lock or unlock — all from your browser with zero sign-up.
                  </p>
                  <p>
                    Designed for students, professionals, and businesses who
                    need fast, reliable PDF processing without subscriptions or
                    watermarks.
                  </p>
                  <Link
                    href="#tools"
                    className="inline-flex items-center gap-2  bg-white px-6 py-3 text-sm font-bold text-red-600 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    Explore all tools{" "}
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────── */}
        <section
          aria-labelledby="faq-heading"
          className="bg-gray-50 py-20 sm:py-28"
          data-reveal
        >
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-red-600">
                FAQ
              </p>
              <h2
                id="faq-heading"
                className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl"
              >
                Frequently asked questions
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, index) => (
                <details
                  key={index}
                  className="group border border-gray-200 bg-white px-6 py-1 transition hover:shadow-sm open:shadow-md"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-base font-bold text-gray-900 [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-lg min-h-[52px]">
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className="shrink-0 ml-4 text-gray-400 transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pb-5 text-sm leading-7 text-gray-500 border-t border-gray-100 pt-3">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA BANNER ───────────────────────────────────────────────── */}
        <section
          aria-label="Get started with ModifyPDF"
          className="py-20 sm:py-28"
          data-reveal
        >
          <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
            <div className=" border border-red-100 bg-gradient-to-b from-gray-50 to-white p-10 sm:p-16 ">
              <h2 className="text-3xl font-black tracking-tight text-gray-900 sm:text-5xl">
                Ready to get started?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-gray-500">
                No account needed. No software to install. Works in your
                browser. Done in seconds.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/merge-pdf"
                  className="inline-flex w-full items-center justify-center gap-2  bg-red-600 px-8 py-4 text-base font-black text-white shadow-lg shadow-red-100 transition hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-xl sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  Merge PDF
                </Link>
                <Link
                  href="/compress-pdf"
                  className="inline-flex w-full items-center justify-center gap-2  border border-gray-200 bg-white px-8 py-4 text-base font-black text-gray-900 transition hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-sm sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
                >
                  Compress PDF <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="#tools"
                  className="inline-flex w-full items-center justify-center gap-2 px-8 py-4 text-base font-bold text-gray-500 transition hover:text-gray-900 sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
                >
                  Browse all tools
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
