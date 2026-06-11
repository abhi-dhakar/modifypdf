// src/app/page.js
import Link from "next/link";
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
import HomeAnimations from "@/components/HomeAnimations";

export const viewport = {
  themeColor: "#f6f5f1",
};

export const metadata = {
  title: "Free PDF Tools Online - Merge, Compress | ModifyPDF",
  description:
    "Merge, split, compress, convert and rotate PDFs online for free. No sign-up, no watermark, fast and secure.",
  alternates: {
    canonical: "https://www.modifypdf.in",
  },
  openGraph: {
    title: "Free PDF Tools Online - Merge, Compress | ModifyPDF",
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
        alt: "ModifyPDF - Free Online PDF Tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free PDF Tools Online - Merge, Compress | ModifyPDF",
    description:
      "Merge, split, compress, convert and rotate PDFs online for free.",
    images: ["/og-image.jpg"],
  },
};

const tools = [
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

const features = [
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

const faqs = [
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

const quickLinks = [
  { label: "Merge PDF", href: "/merge-pdf" },
  { label: "Compress PDF", href: "/compress-pdf" },
  { label: "PDF to Word", href: "/pdf-to-word" },
  { label: "Add Watermark", href: "/add-watermark" },
];

const workflowGroups = [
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
    featureList: tools.map((tool) => tool.name),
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
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  );
}

function Brand() {
  return (
    <span className="font-serif text-2xl tracking-tight text-slate-950">
      Modify<span className="text-cyan-700">PDF</span>
    </span>
  );
}

export default function Home() {
  return (
    <>
      <HomeAnimations />
      <JsonLd />
      <FaqJsonLd />

      <main className="min-h-screen bg-[#f6f5f1] text-slate-950">
        <header
          data-reveal="fade"
          className="relative z-[100] border-b border-slate-950/10 bg-[#f6f5f1]/95"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
            <Link href="/" aria-label="ModifyPDF home">
              <Brand />
            </Link>
            <nav className="hidden items-center gap-9 text-sm text-slate-600 sm:flex">
              <div className="group relative">
                <Link
                  href="#tools"
                  className="inline-flex min-h-10 items-center gap-1 hover:text-cyan-700"
                >
                  Tools
                  <ChevronDown
                    size={14}
                    className="transition duration-200 group-hover:rotate-180"
                  />
                </Link>
                <div
                  className="invisible absolute left-1/2 top-full z-[110] w-[520px]
                             -translate-x-1/2 translate-y-2 pt-3 opacity-0
                             transition duration-200
                             group-hover:visible group-hover:translate-y-0 group-hover:opacity-100
                             group-focus-within:visible group-focus-within:translate-y-0
                             group-focus-within:opacity-100"
                >
                  <div
                    className="grid grid-cols-2 gap-1 rounded-2xl border
                               border-slate-950/10 bg-white p-3 shadow-2xl
                               shadow-slate-900/10"
                  >
                    {tools.map((tool) => {
                      const Icon = tool.icon;
                      return (
                        <Link
                          key={tool.path}
                          href={tool.path}
                          className="group/item flex items-center gap-3 rounded-xl p-3
                                     transition hover:bg-cyan-50"
                        >
                          <span
                            className="flex h-10 w-10 shrink-0 items-center justify-center
                                       rounded-lg bg-cyan-50 text-cyan-700 transition
                                       group-hover/item:bg-cyan-700 group-hover/item:text-white"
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
              <Link href="/blog" className="hover:text-cyan-700">
                Blog
              </Link>
              <Link href="/about" className="hover:text-cyan-700">
                About
              </Link>
            </nav>
            <Link
              href="/merge-pdf"
              className="inline-flex min-h-10 items-center justify-center rounded-xl bg-slate-950 px-5 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-lg"
            >
              Get started <span className="ml-1">-&gt;</span>
            </Link>
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
          <section
            aria-label="Introduction"
            className="grid items-center gap-12 lg:grid-cols-[1fr_320px]"
          >
            <div data-reveal style={{ "--reveal-delay": "100ms" }}>
              <p className="mb-8 text-xs font-black uppercase tracking-[0.28em] text-cyan-700">
                Free - no sign-up - no watermarks
              </p>
              <h1 className="max-w-xl font-serif text-6xl font-black leading-[0.92] tracking-tight text-slate-950 sm:text-7xl">
                Your PDF,
                <br />
                <span className="italic text-cyan-700">modified.</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600">
                Merge, split, compress, convert - 11 tools to handle any PDF
                task, right in your browser.
              </p>
              <div className="mt-9 flex max-w-lg flex-wrap gap-3">
                {quickLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-full border border-slate-300 bg-white/60 px-5 py-2 text-sm text-slate-600 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-cyan-700 hover:bg-white hover:text-cyan-700 hover:shadow-md"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="#tools"
                  className="rounded-full border border-slate-300 bg-white/60 px-5 py-2 text-sm text-slate-600 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-cyan-700 hover:bg-white hover:text-cyan-700 hover:shadow-md"
                >
                  + 7 more
                </Link>
              </div>
            </div>

            <div
              data-reveal="scale"
              style={{ "--reveal-delay": "260ms" }}
              className="group relative mx-auto hidden h-64 w-64 lg:block"
            >
              <div className="absolute left-16 top-12 h-36 w-36 rounded-xl border border-slate-300 bg-white shadow-sm transition duration-500 group-hover:translate-x-2 group-hover:translate-y-1" />
              <div className="absolute left-10 top-4 h-44 w-40 rounded-xl border border-slate-300 bg-white shadow-sm transition duration-500 group-hover:-translate-y-2 group-hover:shadow-xl">
                <div className="absolute right-0 top-0 h-10 w-10 rounded-bl-xl border-b border-l border-slate-300 bg-[#f6f5f1]" />
                <div className="m-5 h-3 w-11 rounded bg-cyan-700" />
                <div className="mx-5 mt-7 h-1.5 w-24 rounded bg-slate-200" />
                <div className="mx-5 mt-4 h-1.5 w-28 rounded bg-slate-200" />
                <div className="mx-5 mt-4 h-1.5 w-18 rounded bg-cyan-100" />
                <div className="mx-5 mt-4 h-1.5 w-22 rounded bg-slate-200" />
              </div>
              <div className="absolute bottom-8 right-7 flex h-14 w-14 items-center justify-center rounded-full bg-slate-950 text-white shadow-lg transition duration-500 group-hover:rotate-12 group-hover:scale-110">
                <Scissors size={26} />
              </div>
            </div>
          </section>

          <section
            id="tools"
            aria-label="All tools"
            className="mt-16"
            data-reveal
          >
            <p className="mb-6 text-xs font-black uppercase tracking-[0.28em] text-slate-400">
              All tools
            </p>
            <div className="overflow-hidden rounded-3xl border border-slate-950/15 bg-white/75 shadow-sm">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3">
                {tools.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <Link
                      key={tool.path}
                      href={tool.path}
                      className="group relative min-h-40 border-b border-slate-950/10 p-8 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl lg:border-r [&:nth-child(3n)]:lg:border-r-0"
                    >
                      {tool.badge && (
                        <span className="absolute right-5 top-5 rounded-full bg-slate-700 px-3 py-1 text-[10px] font-black uppercase tracking-wide text-white">
                          {tool.badge}
                        </span>
                      )}
                      <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 transition duration-300 group-hover:scale-110 group-hover:bg-cyan-700 group-hover:text-white">
                        <Icon size={18} />
                      </div>
                      <h2 className="text-lg font-black text-slate-950">
                        {tool.name}
                      </h2>
                      <p className="mt-3 text-sm leading-6 text-slate-500">
                        {tool.desc}
                      </p>
                    </Link>
                  );
                })}
                <div className="hidden min-h-40 bg-gradient-to-br from-[#ecebe7] to-[#d8d6d0] lg:block" />
              </div>
            </div>
          </section>

          <section aria-label="Statistics" className="mt-20" data-reveal>
            <div className="grid overflow-hidden rounded-2xl border border-slate-950/15 bg-white/75 sm:grid-cols-4">
              {[
                ["11+", "PDF tools"],
                ["100%", "Free forever"],
                ["0", "Sign-ups needed"],
                ["0", "Watermarks added"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="group border-b border-slate-950/10 px-6 py-8 text-center transition duration-300 hover:bg-white sm:border-b-0 sm:border-r last:border-r-0"
                >
                  <div className="font-serif text-4xl text-cyan-700 transition duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                    {value}
                  </div>
                  <p className="mt-3 text-sm text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-label="Free online PDF tools"
            className="mt-20"
            data-reveal
          >
            <div className="grid gap-10 rounded-3xl border border-slate-950/15 bg-white/65 p-8 sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <p className="mb-5 text-xs font-black uppercase tracking-[0.28em] text-slate-400">
                  Online PDF editor
                </p>
                <h2 className="font-serif text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl">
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
                  tasks from school assignments and office reports to invoices,
                  scanned documents, application forms, and client files. You do
                  not need an account, and your output files do not include a
                  ModifyPDF watermark.
                </p>
              </div>
            </div>
          </section>

          <section
            aria-label="Popular PDF workflows"
            className="mt-20"
            data-reveal
          >
            <p className="mb-6 text-xs font-black uppercase tracking-[0.28em] text-slate-400">
              Popular PDF workflows
            </p>
            <div className="grid gap-8 lg:grid-cols-3">
              {workflowGroups.map((group) => (
                <article
                  key={group.title}
                  className="rounded-2xl border border-slate-950/15 bg-white/65 p-8 transition duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-xl"
                >
                  <h2 className="text-xl font-black text-slate-950">
                    {group.title}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {group.desc}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {group.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-700 hover:text-cyan-700 hover:shadow-md"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section aria-label="How it works" className="mt-20" data-reveal>
            <p className="mb-6 text-xs font-black uppercase tracking-[0.28em] text-slate-400">
              How it works
            </p>
            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  number: "1",
                  title: "Pick a tool",
                  desc: "Choose from 11 free PDF tools above - merge, convert, compress, and more.",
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
              ].map((item) => (
                <article
                  key={item.number}
                  className="group rounded-2xl border border-slate-950/15 bg-white/65 p-8 transition duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-xl"
                >
                  <div className="font-serif text-5xl text-stone-300 transition duration-300 group-hover:text-cyan-700">
                    {item.number}
                  </div>
                  <h3 className="mt-4 text-lg font-black text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-slate-500">
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section aria-label="Why ModifyPDF" className="mt-20" data-reveal>
            <p className="mb-6 text-xs font-black uppercase tracking-[0.28em] text-slate-400">
              Why ModifyPDF
            </p>
            <div className="grid gap-8 md:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.title}
                    className="group flex gap-6 rounded-2xl border border-slate-950/15 bg-white/65 p-8 transition duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-xl"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 transition duration-300 group-hover:scale-110 group-hover:bg-cyan-700 group-hover:text-white">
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
                );
              })}
            </div>
          </section>

          <section
            aria-label="Frequently asked questions"
            className="mt-20"
            data-reveal
          >
            <p className="mb-6 text-xs font-black uppercase tracking-[0.28em] text-slate-400">
              FAQ
            </p>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-2xl border border-slate-950/15 bg-white/75 px-6 py-4 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between text-base font-black text-slate-950 [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <ChevronDown
                      size={16}
                      className="text-slate-400 transition group-open:rotate-180"
                    />
                  </summary>
                  <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-500">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <section aria-label="Call to action" className="mt-20" data-reveal>
            <div className="rounded-3xl bg-slate-950 px-6 py-16 text-center text-white shadow-2xl transition duration-500 hover:-translate-y-1 hover:shadow-cyan-950/30 sm:px-10">
              <h2 className="font-serif text-4xl font-black tracking-tight sm:text-5xl">
                Ready to modify your PDF?
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400">
                No account needed. Works in your browser. Done in seconds.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/merge-pdf"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-white px-7 text-sm font-black text-slate-950 transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-50 hover:shadow-lg sm:w-auto"
                >
                  Merge PDF
                </Link>
                <Link
                  href="/compress-pdf"
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-cyan-700 px-7 text-sm font-black text-white transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-600 hover:shadow-lg sm:w-auto"
                >
                  Compress PDF{" "}
                  <ArrowRight
                    size={16}
                    className="transition duration-300 group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href="#tools"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-xl px-7 text-sm font-bold text-slate-400 transition hover:text-white sm:w-auto"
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
