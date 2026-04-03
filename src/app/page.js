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
  Clock,
  ChevronRight,
  Stamp,
  Lock,
  Unlock,
} from "lucide-react";
import { getAllPosts } from "@/lib/mdx";

// ✅ FIXED: Added viewport theme color
export const viewport = {
  themeColor: "#0891b2",
};

// ✅ FIXED: Added OpenGraph, Twitter meta tags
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

// ━━ Tool Data ━━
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

// ━━ Feature Data ━━
const features = [
  {
    icon: ShieldCheck,
    title: "100% Private",
    desc: "Files deleted immediately after processing. We never store or read your documents.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    desc: "Get instant results with our optimized processing engine — no waiting around.",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: Smartphone,
    title: "Works on Any Device",
    desc: "Fully responsive — works perfectly on desktop, tablet, and mobile browsers.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
];

// ━━ FAQ Data ━━
const faqs = [
  {
    q: "Is ModifyPDF completely free?",
    a: "Yes! All our PDF tools are 100% free to use. There are no hidden fees, no sign-up required, and no watermarks added to your files.",
  },
  {
    q: "Are my files safe and private?",
    a: "Absolutely. All files are processed securely using HTTPS encryption and deleted immediately after processing. We never store, read, or share your documents with anyone.",
  },
  {
    q: "Do I need to install any software?",
    a: "No. ModifyPDF works entirely in your browser. There is nothing to download or install — it works on desktop, tablet, and mobile devices.",
  },
  {
    q: "What file formats are supported?",
    a: "We support PDF, DOCX, DOC, JPG, and PNG formats. You can convert between these formats, merge PDFs, compress files, add watermarks, and much more.",
  },
  {
    q: "Is there a file size limit?",
    a: "For most tools, you can upload files up to 100MB. Larger files may take slightly longer to process depending on your internet connection.",
  },
  {
    q: "Can I use ModifyPDF on my phone?",
    a: "Yes! ModifyPDF is fully responsive and works perfectly on all modern mobile browsers including Chrome, Safari, and Firefox on both Android and iOS.",
  },
];

// ━━ JSON-LD Schemas ━━
function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ModifyPDF",
    url: "https://www.modifypdf.in",
    description:
      "Free online PDF tools — merge, split, compress, convert and rotate PDFs. No sign-up required.",
    applicationCategory: "Utility",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    featureList: tools.map((t) => t.name),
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

// ━━ Page Component ━━
export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      <JsonLd />
      <FaqJsonLd />

      <main className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* ━━ Hero / Header ━━ */}
        <section aria-label="Introduction" className="mb-8 sm:mb-12 mt-0">
          <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight">
            Free Online PDF Tools
          </h1>
          <p className="text-gray-600 text-base sm:text-lg mt-2 leading-relaxed max-w-2xl">
            Merge, split, compress, convert &amp; rotate — no sign-up, no
            watermarks, no software needed.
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
            Why Choose ModifyPDF?
          </h2>

          {/* Mobile: Scroll row */}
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

          {/* Desktop: Grid */}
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

        {/* ━━ FAQ ━━ */}
        <section
          aria-label="Frequently Asked Questions"
          className="mb-12 sm:mb-16"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group bg-white border border-gray-200 rounded-xl
                           overflow-hidden hover:shadow-sm transition-shadow"
              >
                <summary
                  className="flex items-center justify-between cursor-pointer
                             px-5 py-4 text-base font-semibold text-gray-900
                             min-h-[48px] select-none list-none
                             [&::-webkit-details-marker]:hidden"
                >
                  <span className="pr-4">{faq.q}</span>
                  <ChevronRight
                    size={18}
                    className="text-gray-400 transition-transform duration-200
                               group-open:rotate-90 shrink-0"
                  />
                </summary>
                <div className="px-5 pb-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* ━━ Latest Blog Posts ━━ */}
        {posts.length > 0 && (
          <section aria-label="Latest Blog Posts" className="mb-12 sm:mb-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Latest from Our Blog
              </h2>
              <Link
                href="/blog"
                className="text-sm font-semibold text-blue-600 hover:text-blue-700
                           inline-flex items-center gap-1 transition-colors"
              >
                View all <ArrowRight size={16} />
              </Link>
            </div>

            {/* Mobile: Scroll row */}
            <div
              className="sm:hidden flex gap-4 overflow-x-auto pb-4 -mx-4 px-4
                          snap-x snap-mandatory scrollbar-hide"
            >
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="bg-white border border-gray-200 rounded-xl p-5
                             min-w-[280px] snap-start shrink-0 active:scale-[0.98]
                             transition-transform touch-manipulation"
                >
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                    <Clock size={14} />
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("en-IN", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </time>
                    {post.readingTime && (
                      <>
                        <span>·</span>
                        <span>{post.readingTime}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-bold text-gray-900 text-base leading-snug mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                    {post.description}
                  </p>
                </Link>
              ))}
            </div>

            {/* Desktop: Grid */}
            <div className="hidden sm:grid sm:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group block"
                >
                  <article
                    className="bg-white border border-gray-200 rounded-2xl p-6
                               h-full flex flex-col hover:shadow-lg hover:-translate-y-1
                               hover:border-blue-200 transition-all duration-200"
                  >
                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-4">
                      <Clock size={14} />
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString("en-IN", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </time>
                      {post.readingTime && (
                        <>
                          <span>·</span>
                          <span>{post.readingTime}</span>
                        </>
                      )}
                    </div>
                    <h3
                      className="font-bold text-gray-900 text-lg leading-snug mb-3
                                 line-clamp-2 group-hover:text-blue-600 transition-colors"
                    >
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed flex-grow line-clamp-3">
                      {post.description}
                    </p>
                    <span
                      className="inline-flex items-center gap-1.5 text-sm font-semibold
                                 text-blue-600 mt-4 group-hover:gap-2.5 transition-all"
                    >
                      Read more <ArrowRight size={16} />
                    </span>
                  </article>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ━━ About & CTA ━━ */}
        <section aria-label="About" className="mb-12 sm:mb-16">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              About ModifyPDF
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-4 max-w-3xl mx-auto text-center">
              ModifyPDF is a free, browser-based PDF toolkit designed for
              students, professionals, and everyone in between. Whether you need
              to merge multiple PDFs, compress large files for email, convert
              documents between formats, or add watermarks for security — we
              have got you covered.
            </p>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8 max-w-3xl mx-auto text-center">
              All files are processed securely and deleted immediately after
              use. No sign-up, no software installation, no watermarks — just
              fast, reliable PDF tools that work on any device.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/merge-pdf"
                className="inline-flex items-center justify-center gap-2 bg-gray-900
                           hover:bg-gray-800 text-white font-bold text-base px-8 py-4
                           rounded-xl min-h-[48px] transition-all active:scale-[0.97]
                           touch-manipulation"
              >
                Get started for free <ArrowRight size={18} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 bg-white
                           border border-gray-300 hover:border-gray-400 text-gray-700
                           font-semibold text-base px-8 py-4 rounded-xl min-h-[48px]
                           transition-all active:scale-[0.97] touch-manipulation"
              >
                Learn more about us
              </Link>
            </div>
          </div>
        </section>

        {/* ━━ How It Works ━━ */}
        <section aria-label="How It Works" className="mb-12 sm:mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            How It Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                step: "1",
                title: "Choose a Tool",
                desc: "Pick from our collection of free PDF tools — merge, split, compress, convert, and more.",
                color: "text-blue-600",
                bg: "bg-blue-50",
                border: "border-blue-200",
              },
              {
                step: "2",
                title: "Upload Your File",
                desc: "Drag and drop your PDF, Word, or image files. We support PDF, DOCX, JPG, and PNG formats.",
                color: "text-violet-600",
                bg: "bg-violet-50",
                border: "border-violet-200",
              },
              {
                step: "3",
                title: "Download Result",
                desc: "Your processed file is ready instantly. Download it and your original files are deleted automatically.",
                color: "text-emerald-600",
                bg: "bg-emerald-50",
                border: "border-emerald-200",
              },
            ].map((item) => (
              <div
                key={item.step}
                className={`bg-white border ${item.border} rounded-2xl p-6 text-center
                            hover:shadow-md transition-shadow`}
              >
                <div
                  className={`${item.bg} ${item.color} w-14 h-14 rounded-full
                              flex items-center justify-center mx-auto mb-4
                              text-xl font-extrabold`}
                >
                  {item.step}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ━━ Trusted By / Stats ━━ */}
        <section aria-label="Statistics" className="mb-12 sm:mb-16">
          <div
            className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl
                        p-6 sm:p-10 text-center text-white"
          >
            <h2 className="text-2xl font-bold mb-2">
              Trusted by Thousands of Users
            </h2>
            <p className="text-gray-400 text-base mb-8 max-w-xl mx-auto">
              Simple, fast, and secure PDF tools — used by students,
              professionals, and businesses across India and worldwide.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { value: "11+", label: "PDF Tools" },
                { value: "100%", label: "Free Forever" },
                { value: "0", label: "Sign-ups Required" },
                { value: "∞", label: "Files Processed" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ━━ Final CTA ━━ */}
        <section aria-label="Call to Action" className="mb-0">
          <div
            className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl
                        p-6 sm:p-10 text-center text-white"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              Ready to Modify Your PDFs?
            </h2>
            <p className="text-blue-100 text-base sm:text-lg mb-6 max-w-xl mx-auto">
              No sign-up, no watermarks, no limits. Start using our free PDF
              tools right now.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/merge-pdf"
                className="inline-flex items-center justify-center gap-2 bg-white
                           text-blue-700 font-bold text-base px-8 py-4 rounded-xl
                           min-h-[48px] hover:bg-blue-50 transition-all
                           active:scale-[0.97] touch-manipulation"
              >
                Merge PDF <ArrowRight size={18} />
              </Link>
              <Link
                href="/compress-pdf"
                className="inline-flex items-center justify-center gap-2
                           bg-white/10 hover:bg-white/20 text-white border border-white/30
                           font-semibold text-base px-8 py-4 rounded-xl min-h-[48px]
                           transition-all active:scale-[0.97] touch-manipulation"
              >
                Compress PDF <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
