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
  title: "ModifyPDF — Free Online PDF Tools | Merge, Split, Compress & Convert",
  description:
    "Merge, split, compress, convert and rotate PDFs online for free. No sign-up, no watermark, fast and secure.",
  alternates: {
    canonical: "/",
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
    url: "https://modifypdf.com",
    description:
      "Free online PDF tools �� merge, split, compress, convert and rotate PDFs.",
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
        <section aria-label="Introduction" className="mb-6 sm:mb-10">
          <h1 className="text-[22px] sm:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight">
            Free Online PDF Tools
          </h1>
          <p className="text-gray-500 text-[13px] sm:text-base mt-1.5 leading-relaxed">
            Merge, split, compress, convert &amp; rotate — no sign-up needed.
          </p>
        </section>

        {/* ━━ Tools ━━ */}
        <section aria-label="PDF Tools" className="mb-10 sm:mb-16">
          {/* ── Mobile: Compact list ── */}
          <div className="sm:hidden space-y-2">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.path}
                  href={tool.path}
                  className={`flex items-center gap-3.5 bg-white border border-gray-200
                              rounded-xl px-4 py-3.5 active:scale-[0.98] ${tool.activeBg}
                              transition-all touch-manipulation`}
                >
                  <div
                    className={`${tool.bg} ${tool.color} w-11 h-11 rounded-xl
                                flex items-center justify-center shrink-0`}
                  >
                    <Icon size={20} strokeWidth={2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="font-semibold text-gray-900 text-[15px]">
                        {tool.name}
                      </h2>
                      {tool.badge && (
                        <span className="bg-gray-100 text-gray-500 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                          {tool.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] text-gray-500 leading-snug mt-0.5 truncate">
                      {tool.desc}
                    </p>
                  </div>
                  <ChevronRight size={18} className="text-gray-300 shrink-0" />
                </Link>
              );
            })}
          </div>

          {/* ── Desktop: Card grid ── */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link key={tool.path} href={tool.path} className="group block">
                  <article
                    className={`relative bg-white border border-gray-200 rounded-2xl p-5
                                transition-all duration-200 h-full
                                hover:shadow-md hover:-translate-y-0.5 ${tool.hoverBorder}
                                active:scale-[0.98]`}
                  >
                    {tool.badge && (
                      <span className="absolute top-4 right-4 bg-gray-900 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
                        {tool.badge}
                      </span>
                    )}
                    <div
                      className={`${tool.bg} ${tool.color} w-11 h-11 rounded-xl
                                  flex items-center justify-center mb-4`}
                    >
                      <Icon size={20} strokeWidth={2} />
                    </div>
                    <h3 className="font-semibold text-gray-900 text-[15px] mb-1.5">
                      {tool.name}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed mb-4">
                      {tool.longDesc}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold
                                  ${tool.color} group-hover:gap-2 transition-all`}
                    >
                      Use tool <ArrowRight size={12} />
                    </span>
                  </article>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ━━ Features ━━ */}
        <section aria-label="Features" className="mb-10 sm:mb-16">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-5">
            Why ModifyPDF?
          </h2>

          {/* Mobile: horizontal scroll chips */}
          <div className="sm:hidden flex gap-2.5 overflow-x-auto pb-2 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="flex items-center gap-3 bg-white border border-gray-200
                             rounded-xl px-4 py-3.5 min-w-[260px] snap-start shrink-0"
                >
                  <div
                    className={`${f.bg} ${f.color} w-10 h-10 rounded-lg
                                flex items-center justify-center shrink-0`}
                  >
                    <Icon size={18} strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-[13px]">
                      {f.title}
                    </h3>
                    <p className="text-[12px] text-gray-500 leading-snug mt-0.5">
                      {f.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop: grid */}
          <div className="hidden sm:grid sm:grid-cols-3 gap-4">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-sm transition-shadow"
                >
                  <div
                    className={`${f.bg} ${f.color} w-11 h-11 rounded-xl
                                flex items-center justify-center mb-4`}
                  >
                    <Icon size={20} strokeWidth={2} />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-[15px] mb-1.5">
                    {f.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ━━ How It Works ━━ */}
        <section aria-label="How it works" className="mb-10 sm:mb-16">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-5">
            How It Works
          </h2>

          {/* Mobile: vertical stepper */}
          <div className="sm:hidden space-y-0">
            {[
              {
                step: "1",
                title: "Pick a tool",
                desc: "Choose from 8 free PDF tools.",
              },
              {
                step: "2",
                title: "Upload your file",
                desc: "Drag & drop or tap to browse.",
              },
              {
                step: "3",
                title: "Download result",
                desc: "Get your file instantly.",
              },
            ].map((item, i) => (
              <div key={item.step} className="flex gap-3.5">
                {/* Stepper line */}
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 bg-gray-900 text-white text-xs font-bold rounded-full flex items-center justify-center shrink-0">
                    {item.step}
                  </div>
                  {i < 2 && <div className="w-0.5 h-full bg-gray-200 my-1" />}
                </div>
                <div className={`pb-5 ${i === 2 ? "" : ""}`}>
                  <h3 className="font-semibold text-gray-900 text-[14px] leading-none mt-1.5">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-gray-500 leading-snug mt-1">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: horizontal cards */}
          <div className="hidden sm:grid sm:grid-cols-3 gap-4">
            {[
              {
                step: "1",
                title: "Choose a Tool",
                desc: "Pick from merge, split, compress, convert or rotate.",
              },
              {
                step: "2",
                title: "Upload Your File",
                desc: "Drag & drop or browse. We accept PDF, Word, JPG & PNG.",
              },
              {
                step: "3",
                title: "Download Result",
                desc: "Get your processed file instantly. It's automatically deleted after.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-gray-50 border border-gray-100 rounded-2xl p-6 text-center"
              >
                <div className="w-10 h-10 bg-gray-900 text-white text-sm font-bold rounded-full flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-900 text-[15px] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ━━ Blog ━━ */}
        {posts.length > 0 && (
          <section aria-label="Blog" className="mb-10 sm:mb-16">
            <div className="flex items-center justify-between mb-3 sm:mb-5">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                Latest Articles
              </h2>
              <Link
                href="/blog"
                className="text-[13px] sm:text-sm text-blue-600 font-medium
                           inline-flex items-center gap-1 hover:gap-2 transition-all"
              >
                View all <ChevronRight size={14} />
              </Link>
            </div>

            {/* Mobile: compact list · Desktop: grid */}
            <div className="space-y-2 sm:space-y-0 sm:grid sm:grid-cols-3 sm:gap-4">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group block"
                >
                  <article
                    className="bg-white border border-gray-200 rounded-xl
                               px-4 py-3.5 sm:p-5 h-full
                               active:bg-gray-50 sm:hover:shadow-sm sm:hover:border-gray-300
                               transition-all touch-manipulation"
                  >
                    {/* Mobile: row layout */}
                    <div className="flex sm:flex-col gap-3 sm:gap-0">
                      <div
                        className="sm:hidden w-10 h-10 bg-blue-50 text-blue-600
                                    rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                      >
                        <BookOpen size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div
                          className="hidden sm:inline-flex items-center gap-1.5 bg-blue-50
                                      text-blue-600 text-[11px] font-medium px-2.5 py-1
                                      rounded-full mb-3"
                        >
                          <BookOpen size={10} />
                          {post.tag || "Guide"}
                        </div>
                        <h3
                          className="font-semibold text-gray-900 text-[14px] sm:text-sm
                                     leading-snug sm:mb-2 group-hover:text-blue-600
                                     transition-colors line-clamp-2"
                        >
                          {post.title}
                        </h3>
                        <p className="hidden sm:block text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center gap-1.5 text-[11px] text-gray-400 mt-1 sm:mt-0">
                          <Clock size={11} />
                          {post.readingTime}
                        </div>
                      </div>
                      <ChevronRight
                        size={18}
                        className="text-gray-300 shrink-0 self-center sm:hidden"
                      />
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ━━ About ━━ */}
        <section aria-label="About" className="mb-10 sm:mb-14">
          <div className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-5 sm:p-10">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
              About ModifyPDF
            </h2>
            <p className="text-[13px] sm:text-base text-gray-500 leading-relaxed mb-6 max-w-2xl">
              A free, browser-based PDF toolkit for students, professionals, and
              everyone in between. All files are processed securely and deleted
              immediately — no sign-up or software required.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-gray-100">
              {[
                { value: "8+", label: "PDF Tools" },
                { value: "100%", label: "Free Forever" },
                { value: "0", label: "Sign-ups" },
                { value: "Instant", label: "File Deletion" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <p className="text-xl sm:text-2xl font-extrabold text-gray-900">
                    {s.value}
                  </p>
                  <p className="text-[11px] sm:text-sm text-gray-500 mt-0.5">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ━━ Bottom CTA ━━ */}
        <section
          aria-label="Call to action"
          className="text-center mb-10 sm:mb-14"
        >
          <h2 className="text-base sm:text-xl font-bold text-gray-900 mb-1.5">
            Ready to get started?
          </h2>
          <p className="text-[13px] sm:text-sm text-gray-500 mb-4">
            Pick a tool and edit your PDF — it&apos;s free.
          </p>
          <Link
            href="/merge-pdf"
            className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800
                       text-white font-semibold text-sm px-6 py-3 rounded-xl
                       transition-all active:scale-[0.97] touch-manipulation"
          >
            Get started <ArrowRight size={15} />
          </Link>
        </section>

        {/* ━━ Footer ━━ */}
        <p className="text-[11px] text-gray-400 text-center pb-6">
          © {new Date().getFullYear()} ModifyPDF — Free online PDF tools.
        </p>
      </main>
    </>
  );
}
