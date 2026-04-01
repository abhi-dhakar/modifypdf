// src/app/page.js
import Link from "next/link";
import {
  Combine,
  Scissors,
  Archive,
  FileText,
  FileImage,
  RotateCw,
  ShieldCheck,
  Zap,
  Smartphone,
  ArrowRight,
  BookOpen,
  Clock,
  ChevronRight,
  Stamp,
  Lock,
  Unlock,
} from "lucide-react";
import { getAllPosts } from "@/lib/mdx";

export const metadata = {
  // ✅ FIXED: Title is now under 60 characters
  title: "Free PDF Tools Online - Merge, Compress | ModifyPDF",
  description:
    "Merge, split, compress, convert and rotate PDFs online for free. No sign-up, no watermark, fast and secure.",
  alternates: {
    canonical: "https://www.modifypdf.in",
  },
};

const tools = [
  {
    name: "Merge PDF",
    path: "/merge-pdf",
    icon: Combine,
    desc: "Combine multiple PDFs into one document.",
    longDesc:
      "Combine multiple PDFs into one document. Drag to reorder before merging.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    activeBg: "active:bg-blue-50",
    hoverBorder: "hover:border-blue-300",
    badge: "Popular",
  },
  {
    name: "Add Watermark",
    path: "/add-watermark",
    icon: Stamp,
    desc: "Stamp text onto your PDF pages.",
    longDesc:
      "Add a custom text watermark to all pages of your PDF. Adjust opacity and rotation.",
    color: "text-cyan-600",
    bg: "bg-cyan-50",
    activeBg: "active:bg-cyan-50",
    hoverBorder: "hover:border-cyan-300",
    badge: "New",
  },
  {
    name: "Split PDF",
    path: "/split-pdf",
    icon: Scissors,
    desc: "Extract or split by page ranges.",
    longDesc:
      "Extract pages or split a PDF into multiple files by page ranges.",
    color: "text-violet-600",
    bg: "bg-violet-50",
    activeBg: "active:bg-violet-50",
    hoverBorder: "hover:border-violet-300",
  },
  {
    name: "Compress PDF",
    path: "/compress-pdf",
    icon: Archive,
    desc: "Reduce file size, keep quality.",
    longDesc:
      "Reduce PDF file size while keeping quality. Set a target size in MB or KB.",
    color: "text-amber-600",
    bg: "bg-amber-50",
    activeBg: "active:bg-amber-50",
    hoverBorder: "hover:border-amber-300",
    badge: "Smart",
  },
  {
    name: "PDF to Word",
    path: "/pdf-to-word",
    icon: FileText,
    desc: "Convert PDF to editable .docx.",
    longDesc:
      "Convert PDF files to editable Word documents (.docx) with layout preserved.",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    activeBg: "active:bg-indigo-50",
    hoverBorder: "hover:border-indigo-300",
  },
  {
    name: "Word to PDF",
    path: "/word-to-pdf",
    icon: FileText,
    desc: "Convert .doc/.docx to PDF.",
    longDesc:
      "Convert Word documents (.doc, .docx) to PDF format. Preserves formatting.",
    color: "text-sky-600",
    bg: "bg-sky-50",
    activeBg: "active:bg-sky-50",
    hoverBorder: "hover:border-sky-300",
  },
  {
    name: "JPG to PDF",
    path: "/jpg-to-pdf",
    icon: FileImage,
    desc: "Convert images into a PDF.",
    longDesc:
      "Convert JPG and PNG images into a PDF. Reorder, rotate, and set page size.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    activeBg: "active:bg-emerald-50",
    hoverBorder: "hover:border-emerald-300",
  },
  {
    name: "PDF to JPG",
    path: "/pdf-to-jpg",
    icon: FileImage,
    desc: "Convert pages to JPG/PNG.",
    longDesc:
      "Convert PDF pages to high-quality JPG or PNG images. Control resolution.",
    color: "text-rose-600",
    bg: "bg-rose-50",
    activeBg: "active:bg-rose-50",
    hoverBorder: "hover:border-rose-300",
  },
  {
    name: "Rotate PDF",
    path: "/rotate-pdf",
    icon: RotateCw,
    desc: "Rotate pages or fix scans.",
    longDesc:
      "Rotate individual pages or the entire PDF. Fix upside-down scans instantly.",
    color: "text-orange-600",
    bg: "bg-orange-50",
    activeBg: "active:bg-orange-50",
    hoverBorder: "hover:border-orange-300",
  },
  {
    name: "Lock PDF",
    path: "/lock-pdf",
    icon: Lock,
    desc: "Protect your PDF with a password.",
    longDesc:
      "Add a password to your PDF file to protect it. Prevent unauthorized access, copying, or editing.",
    color: "text-red-600",
    bg: "bg-red-50",
    activeBg: "active:bg-red-50",
    hoverBorder: "hover:border-red-300",
  },
  {
    name: "Unlock PDF",
    path: "/unlock-pdf",
    icon: Unlock,
    desc: "Remove password security from PDF.",
    longDesc:
      "Remove password protection from PDF files. Unlock and regain full access for viewing and editing.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    activeBg: "active:bg-emerald-50",
    hoverBorder: "hover:border-emerald-300",
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: "100% Private",
    desc: "Files deleted immediately. Never stored.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    desc: "Instant results — no waiting.",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: Smartphone,
    title: "Works on Any Device",
    desc: "Desktop, tablet, or phone.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
];

function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ModifyPDF",
    url: "https://www.modifypdf.in",
    description:
      "Free online PDF tools — merge, split, compress, convert and rotate PDFs.",
    applicationCategory: "Utility",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    featureList: tools.map((t) => t.name),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      <JsonLd />

      <main className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* ━━ Header ━━ */}
        <section aria-label="Introduction" className="mb-8 sm:mb-12 mt-4">
          {/* ✅ FIXED: STRICTLY ONE H1 TAG ON THE PAGE */}
          <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight">
            Free Online PDF Tools
          </h1>
          {/* ✅ FIXED: Increased font size for mobile readability */}
          <p className="text-gray-600 text-base sm:text-lg mt-2 leading-relaxed max-w-2xl">
            Merge, split, compress, convert &amp; rotate — no sign-up needed.
          </p>
        </section>

        {/* ━━ Tools ━━ */}
        <section aria-label="PDF Tools" className="mb-12 sm:mb-16">
          {/* ── Mobile: Compact list ── */}
          <div className="sm:hidden space-y-3">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.path}
                  href={tool.path}
                  // ✅ FIXED: Added min-h-[48px] for mobile touch target requirement
                  className={`flex items-center gap-4 bg-white border border-gray-200
                              rounded-xl px-4 py-4 active:scale-[0.98] ${tool.activeBg}
                              transition-all touch-manipulation min-h-[48px]`}
                >
                  <div
                    className={`${tool.bg} ${tool.color} w-12 h-12 rounded-xl
                                flex items-center justify-center shrink-0`}
                  >
                    <Icon size={24} strokeWidth={2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="font-semibold text-gray-900 text-base">
                        {tool.name}
                      </h2>
                      {tool.badge && (
                        <span className="bg-gray-100 text-gray-600 text-xs font-semibold px-2 py-0.5 rounded-full">
                          {tool.badge}
                        </span>
                      )}
                    </div>
                    {/* ✅ FIXED: Increased text size from 13px to text-sm */}
                    <p className="text-sm text-gray-500 leading-snug mt-1 truncate">
                      {tool.desc}
                    </p>
                  </div>
                  <ChevronRight size={20} className="text-gray-400 shrink-0" />
                </Link>
              );
            })}
          </div>

          {/* ── Desktop: Card grid ── */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.path}
                  href={tool.path}
                  className="group block h-full"
                >
                  <article
                    className={`relative bg-white border border-gray-200 rounded-2xl p-6
                                transition-all duration-200 h-full flex flex-col
                                hover:shadow-lg hover:-translate-y-1 ${tool.hoverBorder}
                                active:scale-[0.98]`}
                  >
                    {tool.badge && (
                      <span className="absolute top-4 right-4 bg-gray-900 text-white text-xs font-semibold px-3 py-1 rounded-full">
                        {tool.badge}
                      </span>
                    )}
                    <div
                      className={`${tool.bg} ${tool.color} w-14 h-14 rounded-xl
                                  flex items-center justify-center mb-5`}
                    >
                      <Icon size={24} strokeWidth={2} />
                    </div>
                    <h2 className="font-bold text-gray-900 text-lg mb-2">
                      {tool.name}
                    </h2>
                    <p className="text-sm text-gray-600 leading-relaxed mb-6 flex-grow">
                      {tool.longDesc}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold mt-auto
                                  ${tool.color} group-hover:gap-2.5 transition-all`}
                    >
                      Use tool <ArrowRight size={16} />
                    </span>
                  </article>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ━━ Features ━━ */}
        <section aria-label="Features" className="mb-12 sm:mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-5">
            Why ModifyPDF?
          </h2>

          <div className="sm:hidden flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="flex items-center gap-4 bg-white border border-gray-200
                             rounded-xl px-5 py-4 min-w-[280px] snap-start shrink-0"
                >
                  <div
                    className={`${f.bg} ${f.color} w-12 h-12 rounded-lg
                                flex items-center justify-center shrink-0`}
                  >
                    <Icon size={24} strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">
                      {f.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{f.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="hidden sm:grid sm:grid-cols-3 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow"
                >
                  <div
                    className={`${f.bg} ${f.color} w-14 h-14 rounded-xl
                                flex items-center justify-center mb-5`}
                  >
                    <Icon size={24} strokeWidth={2} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">
                    {f.title}
                  </h3>
                  <p className="text-base text-gray-600 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ━━ About & Bottom CTA ━━ */}
        <section aria-label="About" className="mb-12 sm:mb-16">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              About ModifyPDF
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8 max-w-3xl mx-auto">
              A free, browser-based PDF toolkit for students, professionals, and
              everyone in between. All files are processed securely and deleted
              immediately — no sign-up or software required.
            </p>

            <Link
              href="/merge-pdf"
              className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800
                         text-white font-bold text-base px-8 py-4 rounded-xl min-h-[48px]
                         transition-all active:scale-[0.97] touch-manipulation"
            >
              Get started for free <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* ━━ Footer ━━ */}
        <footer className="text-sm text-gray-500 text-center pb-8 border-t border-gray-200 pt-8">
          © {new Date().getFullYear()} ModifyPDF — Free online PDF tools.
        </footer>
      </main>
    </>
  );
}
