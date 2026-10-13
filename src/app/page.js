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
import HighRevenueBanner from "@/components/ads/HighRevenueBanner";
import ProfitablerateContainerAd from "@/components/ads/ProfitablerateContainerAd";
import DirectLinkAd from "@/components/ads/DirectLinkAd";
// ---------------------------------------------------------------------------
// Viewport & Metadata
// ---------------------------------------------------------------------------
export const viewport = { themeColor: "#fdf6e3" };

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
    accent: "bg-nb-lemon",
  },
  {
    name: "Split PDF",
    path: "/split-pdf",
    icon: Scissors,
    desc: "Extract pages or split into ranges.",
    accent: "bg-nb-sky",
  },
  {
    name: "Compress PDF",
    path: "/compress-pdf",
    icon: Archive,
    desc: "Reduce file size without quality loss.",
    badge: "Smart",
    accent: "bg-nb-lime",
  },
  {
    name: "PDF to Word",
    path: "/pdf-to-word",
    icon: FileText,
    desc: "Convert PDF to editable .docx format.",
    accent: "bg-nb-mint",
  },
  {
    name: "Word to PDF",
    path: "/word-to-pdf",
    icon: FileText,
    desc: "Turn .doc/.docx files into PDF.",
    accent: "bg-nb-mint",
  },
  {
    name: "JPG to PDF",
    path: "/jpg-to-pdf",
    icon: FileImage,
    desc: "Convert images into a PDF document.",
    accent: "bg-nb-tangerine",
  },
  {
    name: "PDF to JPG",
    path: "/pdf-to-jpg",
    icon: FileImage,
    desc: "Convert PDF pages to images.",
    accent: "bg-nb-tangerine",
  },
  {
    name: "Rotate PDF",
    path: "/rotate-pdf",
    icon: RotateCw,
    desc: "Fix upside-down or sideways pages.",
    accent: "bg-nb-lilac",
  },
  {
    name: "Add Watermark",
    path: "/add-watermark",
    icon: Stamp,
    desc: "Stamp text onto every PDF page.",
    badge: "New",
    accent: "bg-nb-berry",
  },
  {
    name: "Lock PDF",
    path: "/lock-pdf",
    icon: Lock,
    desc: "Password-protect your PDF file.",
    accent: "bg-nb-coral",
  },
  {
    name: "Unlock PDF",
    path: "/unlock-pdf",
    icon: Unlock,
    desc: "Remove password from a PDF.",
    accent: "bg-nb-coral",
  },
];

const MARQUEE = [
  "Merge",
  "Split",
  "Compress",
  "PDF to Word",
  "Word to PDF",
  "JPG to PDF",
  "PDF to JPG",
  "Rotate",
  "Watermark",
  "Lock",
  "Unlock",
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "100% Private & Secure",
    desc: "All files are processed in your browser. We never upload, store, or read your documents.",
    accent: "bg-nb-lime",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    desc: "No queues, no waiting. Get results in seconds powered by modern browser technology.",
    accent: "bg-nb-lemon",
  },
  {
    icon: Smartphone,
    title: "Works Everywhere",
    desc: "Fully responsive on desktop, tablet, and mobile. No app or installation required.",
    accent: "bg-nb-sky",
  },
];

const STATS = [
  { value: "11", label: "Free tools", icon: Star },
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
// Small building blocks
// ---------------------------------------------------------------------------
function ToolTicker() {
  return (
    <div className="nb-marquee overflow-hidden border-t-0 bg-nb-ink" aria-hidden="true">
      {[0, 1].map((track) => (
        <div className="nb-marquee-track" key={track}>
          {MARQUEE.map((item) => (
            <span
              className="nb-marquee-item text-nb-cream"
              key={`${track}-${item}`}
            >
              {item}
              <span className="nb-marquee-star text-nb-lemon">✦</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function SectionHeading({ kicker, title, children, align = "center" }) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto mb-12 max-w-2xl text-center"
          : "mb-12 max-w-2xl"
      }
      data-reveal
    >
      <p className="nb-kicker">{kicker}</p>
      <h2 className="mt-4 text-3xl tracking-tight text-nb-ink sm:text-[42px] sm:leading-[1.05]">
        {title}
      </h2>
      {children && (
        <p className="mt-4 text-base leading-7 text-nb-ink-soft sm:text-lg">
          {children}
        </p>
      )}
    </div>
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
      <main id="main-content" className="bg-nb-cream text-nb-ink">
        {/* ── HERO ─────────────────────────────────────────────────────── */}
        <section
          aria-labelledby="hero-heading"
          className="relative overflow-hidden border-b-[3px] border-nb-ink"
        >
          {/* Background pattern */}
          <div
            className="nb-dots absolute inset-0 opacity-[0.16]"
            aria-hidden="true"
          />
          <div
            className="absolute -right-20 -top-24 h-72 w-72 rotate-12 border-[3px] border-nb-ink bg-nb-lemon/50"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-16">
            {/* Trust badges */}
            <div
              data-reveal="fade"
              className="mb-9 flex flex-wrap items-center gap-3"
            >
              <span className="nb-chip nb-sticker">100% free forever</span>
              <span className="nb-chip nb-chip-cream nb-sticker-r">
                No sign-up
              </span>
              <span className="nb-chip nb-chip-ink">No watermarks</span>
            </div>

            <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto]">
              <div>
                <h1
                  id="hero-heading"
                  data-reveal
                  style={{ "--reveal-delay": "80ms" }}
                  className="max-w-[16ch] text-[40px] leading-[0.95] tracking-[-0.03em] sm:text-[64px] lg:text-[84px]"
                >
                  Every PDF tool
                  <br />
                  you&apos;ll{" "}
                  <span className="nb-serif text-nb-coral-deep">ever</span>{" "}
                  <span className="nb-mark">need</span>
                </h1>

                <p
                  data-reveal
                  style={{ "--reveal-delay": "160ms" }}
                  className="mt-7 max-w-xl text-lg leading-8 text-nb-ink-soft sm:text-xl"
                >
                  Merge, split, compress, convert, protect — {TOOLS.length} free
                  PDF tools that run entirely in your browser. Nothing to
                  install. Nothing uploaded. Nothing to pay.
                </p>

                <div
                  data-reveal
                  style={{ "--reveal-delay": "240ms" }}
                  className="mt-9 flex flex-wrap items-center gap-4"
                >
                  <Link href="/merge-pdf" className="nb-btn nb-btn-yellow nb-btn-lg">
                    Start for free
                    <ArrowRight size={18} strokeWidth={3} aria-hidden="true" />
                  </Link>
                  <Link href="#tools" className="nb-btn nb-btn-cream nb-btn-lg">
                    Browse all tools
                  </Link>
                </div>
              </div>

              {/* Editorial side note */}
              <div
                data-reveal="scale"
                style={{ "--reveal-delay": "320ms" }}
                className="nb-card nb-noise relative max-w-xs rotate-[-1.5deg] p-6"
              >
                <span className="nb-chip nb-chip-coral absolute -right-4 -top-4 rotate-6">
                  Since 2024
                </span>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-nb-ink-soft">
                  Why folks keep coming back
                </p>
                <p className="mt-3 font-serif text-2xl italic leading-snug text-nb-ink">
                  “Upload, click, download. That’s the whole workflow — and it
                  never asks for my email.”
                </p>
                <p className="mt-4 border-t-2 border-dashed border-nb-ink/30 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-nb-ink-soft">
                  Trusted by students, freelancers & small teams
                </p>
              </div>
            </div>
          </div>
        </section>

        <ToolTicker />
        <HighRevenueBanner placement="home-below-hero" />

        {/* ── TOOLS GRID ───────────────────────────────────────────────── */}
        <section id="tools" aria-labelledby="tools-heading" className="py-18 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              kicker="All the tools"
              title={
                <>
                  Pick a tool, <span className="nb-serif">get it done</span>
                </>
              }
            >
              All tools run right inside your browser — fast, private, and free
              forever.
            </SectionHeading>

            <ul className="grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {TOOLS.map((tool, index) => {
                const Icon = tool.icon;
                return (
                  <li key={tool.path} data-reveal>
                    <Link
                      href={tool.path}
                      className="nb-card nb-lift group relative flex h-full flex-col p-6 focus-visible:outline-none"
                    >
                      {tool.badge && (
                        <span className="nb-chip nb-chip-coral nb-sticker absolute -right-3 -top-3">
                          {tool.badge}
                        </span>
                      )}

                      <span
                        className="absolute right-5 bottom-5 font-display text-4xl leading-none text-nb-ink/10"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span
                        className={`mb-5 flex h-12 w-12 items-center justify-center border-[3px] border-nb-ink ${tool.accent} transition-transform duration-200 group-hover:-rotate-6`}
                        aria-hidden="true"
                      >
                        <Icon size={22} strokeWidth={2.3} />
                      </span>

                      <h3 className="font-display text-xl leading-tight tracking-tight text-nb-ink">
                        {tool.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-6 text-nb-ink-soft">
                        {tool.desc}
                      </p>

                      <span className="mt-6 inline-flex items-center gap-1.5 border-b-[3px] border-transparent pb-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-nb-coral-deep transition-all group-hover:border-nb-coral-deep">
                        Open tool
                        <ArrowRight
                          size={13}
                          strokeWidth={3}
                          className="transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ── STATS BANNER ─────────────────────────────────────────────── */}
        <HighRevenueBanner placement="home-after-tools" format="rectangle" />
        <section aria-label="Statistics" className="border-y-[3px] border-nb-ink bg-nb-ink py-14">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <ul className="grid list-none grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
              {STATS.map(({ value, label, icon: Icon }, i) => (
                <li key={label} className="text-center" data-reveal>
                  <div
                    className="mx-auto mb-4 flex h-11 w-11 items-center justify-center border-[3px] border-nb-cream bg-nb-lemon text-nb-ink"
                    aria-hidden="true"
                  >
                    <Icon size={19} strokeWidth={2.4} />
                  </div>
                  <div
                    className="font-display text-4xl leading-none text-nb-lemon sm:text-5xl"
                    aria-label={`${value} ${label}`}
                  >
                    {value}
                  </div>
                  <p className="mt-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-nb-cream/80">
                    {label}
                  </p>
                  <span className="sr-only">{i}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── HOW IT WORKS ─────────────────────────────────────────────── */}
        <section aria-labelledby="how-heading" className="py-18 sm:py-24" data-reveal>
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading
              kicker="Three easy steps"
              title={
                <>
                  Done in <span className="nb-serif">no time</span>
                </>
              }
            />

            <ol className="relative grid list-none gap-6 sm:grid-cols-3">
              {[
                {
                  number: "01",
                  title: "Pick a tool",
                  desc: `Choose from ${TOOLS.length} free PDF tools — merge, convert, compress, and more.`,
                  accent: "bg-nb-lemon",
                },
                {
                  number: "02",
                  title: "Upload your file",
                  desc: "Drag and drop or browse. Supports PDF, DOCX, JPG, and PNG up to 100 MB.",
                  accent: "bg-nb-sky",
                },
                {
                  number: "03",
                  title: "Download instantly",
                  desc: "Your file is ready in seconds. Originals are deleted automatically.",
                  accent: "bg-nb-mint",
                },
              ].map((item) => (
                <li key={item.number} className="nb-card relative p-7">
                  <span
                    className={`absolute -top-5 left-6 flex h-11 w-11 items-center justify-center border-[3px] border-nb-ink font-mono text-sm font-bold text-nb-ink shadow-nb-xs ${item.accent}`}
                  >
                    {item.number}
                  </span>
                  <h3 className="mt-6 font-display text-lg tracking-tight text-nb-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-nb-ink-soft">
                    {item.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── FEATURES ─────────────────────────────────────────────────── */}
        <section
          aria-labelledby="features-heading"
          className="border-y-[3px] border-nb-ink bg-nb-cream-deep py-18 sm:py-24"
          data-reveal
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading
              kicker="Why ModifyPDF"
              title={
                <>
                  Built for privacy <span className="nb-serif">and speed</span>
                </>
              }
            />

            <ul className="grid list-none gap-6 sm:grid-cols-3">
              {FEATURES.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <li
                    key={feature.title}
                    className={`nb-card nb-lift p-7 ${i === 1 ? "sm:-translate-y-3" : ""}`}
                  >
                    <div
                      className={`mb-5 flex h-14 w-14 items-center justify-center border-[3px] border-nb-ink ${feature.accent}`}
                      aria-hidden="true"
                    >
                      <Icon size={26} strokeWidth={2.2} />
                    </div>
                    <h3 className="font-display text-lg tracking-tight text-nb-ink">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-nb-ink-soft">
                      {feature.desc}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ── ABOUT SECTION ────────────────────────────────────────────── */}
        <section aria-labelledby="about-heading" className="py-18 sm:py-24" data-reveal>
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="nb-card nb-noise relative overflow-hidden border-nb-ink bg-nb-coral-deep p-9 text-nb-cream sm:p-14">
              <span
                className="nb-stripes absolute inset-x-0 top-0 h-3 opacity-25"
                aria-hidden="true"
              />
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-nb-cream/80">
                    About ModifyPDF
                  </p>
                  <h2
                    id="about-heading"
                    className="mt-4 text-3xl leading-[1.02] tracking-tight text-nb-cream sm:text-[42px]"
                  >
                    Professional PDF tools, without the price tag.
                  </h2>
                </div>
                <div className="space-y-5">
                  <p className="text-base leading-8 text-nb-cream/90">
                    ModifyPDF gives you professional-grade PDF tools without the
                    cost. Merge, split, compress, convert, rotate, watermark,
                    lock or unlock — all from your browser with zero sign-up.
                  </p>
                  <p className="text-base leading-8 text-nb-cream/80">
                    Designed for students, professionals, and businesses who
                    need fast, reliable PDF processing without subscriptions or
                    watermarks.
                  </p>
                  <Link href="#tools" className="nb-btn nb-btn-yellow">
                    Explore all tools
                    <ArrowRight size={16} strokeWidth={3} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────── */}
        <section
          aria-labelledby="faq-heading"
          className="border-t-[3px] border-nb-ink bg-nb-cream-deep py-18 sm:py-24"
          data-reveal
        >
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <SectionHeading
              kicker="FAQ"
              title={
                <>
                  Questions? <span className="nb-serif">Answered.</span>
                </>
              }
            />

            <div className="space-y-4">
              {FAQS.map((faq, index) => (
                <details
                  key={index}
                  className="group border-[3px] border-nb-ink bg-nb-paper shadow-nb-xs transition-shadow open:bg-nb-lemon-soft open:shadow-nb"
                >
                  <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 focus-visible:outline-none [&::-webkit-details-marker]:hidden">
                    <span className="font-bold leading-snug text-nb-ink">
                      {faq.q}
                    </span>
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center border-2 border-nb-ink bg-nb-paper transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    >
                      <ChevronDown size={15} strokeWidth={3} />
                    </span>
                  </summary>
                  <p className="border-t-2 border-dashed border-nb-ink/40 px-5 pb-5 pt-3.5 text-sm leading-7 text-nb-ink-soft sm:text-[15px]">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA BANNER ───────────────────────────────────────────────── */}
        <ProfitablerateContainerAd />
        <DirectLinkAd />

        <section
          aria-label="Get started with ModifyPDF"
          className="border-t-[3px] border-nb-ink bg-nb-cream py-18 sm:py-24"
          data-reveal
        >
          <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
            <div className="nb-card nb-noise relative p-9 sm:p-16">
              <span className="nb-chip nb-chip-coral nb-sticker absolute -left-3 -top-4">
                Free forever
              </span>
              <span className="nb-chip nb-sticker-r absolute -bottom-4 -right-3">
                No sign-up
              </span>

              <h2 className="text-3xl tracking-tight text-nb-ink sm:text-[54px] sm:leading-[1]">
                Ready when <span className="nb-serif">you</span> are.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-nb-ink-soft">
                No account. No software. No watermarks. Pick a tool and your
                file is done in seconds.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/merge-pdf"
                  className="nb-btn nb-btn-yellow nb-btn-lg w-full sm:w-auto"
                >
                  Merge a PDF
                  <ArrowRight size={18} strokeWidth={3} aria-hidden="true" />
                </Link>
                <Link
                  href="/compress-pdf"
                  className="nb-btn nb-btn-coral nb-btn-lg w-full sm:w-auto"
                >
                  Compress a PDF
                </Link>
                <Link
                  href="#tools"
                  className="nb-link px-2 py-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-nb-ink-soft hover:text-nb-ink"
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
