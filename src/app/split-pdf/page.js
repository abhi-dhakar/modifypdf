// src/app/split-pdf/page.js
import ToolLayout from "@/components/ToolLayout";
import SplitPdfClient from "@/components/SplitPdfClient";
import FaqAccordion from "@/components/FaqAccordion";
import {
  ShieldCheck,
  Zap,
  Smartphone,
  Scissors,
  FileStack,
  LayoutGrid,
  BookOpen,
  Briefcase,
  GraduationCap,
  Archive,
} from "lucide-react";

export const metadata = {
  title: "Split PDF Online Free",
  description:
    "Split a PDF into multiple files instantly. Extract specific pages or divide by page ranges. Free, no sign-up required.",
  keywords: [
    "split pdf",
    "divide pdf",
    "extract pdf pages",
    "split pdf online free",
  ],
  alternates: { canonical: "/split-pdf" },
  openGraph: {
    title: "Split PDF Online Free — ModifyPDF",
    description:
      "Split a PDF into multiple files or extract specific pages. Free, no sign-up.",
    url: "/split-pdf",
  },
};

const features = [
  {
    icon: Scissors,
    title: "3 Split Modes",
    desc: "Extract pages, split all into separate files, or define custom page ranges.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: LayoutGrid,
    title: "Visual Page Picker",
    desc: "See thumbnails of every page and click to select exactly what you need.",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: FileStack,
    title: "Range Splitting",
    desc: "Define multiple page ranges — each range becomes its own separate PDF file.",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    icon: ShieldCheck,
    title: "100% Private",
    desc: "Files are deleted immediately after processing. Never stored or shared.",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: Zap,
    title: "Instant Processing",
    desc: "Split large PDFs in seconds. Download results as a ZIP when splitting all.",
    color: "text-yellow-600",
    bg: "bg-yellow-50",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    desc: "Fully optimized for phones and tablets. No app or software required.",
    color: "text-pink-600",
    bg: "bg-pink-50",
  },
];

const faqs = [
  {
    q: "What split modes are available?",
    a: "Three modes: Extract Selected Pages (pick specific pages into one PDF), Split All Pages (every page becomes its own PDF in a ZIP), and Split By Ranges (define custom page ranges, each becomes a separate PDF).",
  },
  {
    q: "Can I extract non-consecutive pages?",
    a: "Yes! In Extract mode, click any pages in any order. You can select page 1, 5, and 12 for example — only those pages will be included in the output PDF.",
  },
  {
    q: "How do page ranges work?",
    a: "In Ranges mode, click a start page then an end page to define a range. Add as many ranges as you need. Each range is saved as a separate PDF file, all bundled in a ZIP download.",
  },
  {
    q: "Will splitting affect the PDF quality?",
    a: "No. Pages are extracted exactly as-is with no re-encoding or quality loss. Text, images, and formatting are fully preserved.",
  },
  {
    q: "Is there a page limit?",
    a: "No limit on number of pages. You can split PDFs up to 100MB in size.",
  },
  {
    q: "Can I split a PDF on my phone?",
    a: "Yes! ModifyPDF works perfectly on iOS and Android mobile browsers. No app download required.",
  },
];

const useCases = [
  {
    icon: BookOpen,
    label: "Chapters",
    desc: "Split a book PDF into individual chapters",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Briefcase,
    label: "Contracts",
    desc: "Extract specific clauses or annexures",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: GraduationCap,
    label: "Assignments",
    desc: "Extract pages for individual submissions",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: Archive,
    label: "Archiving",
    desc: "Separate a large PDF into smaller archives",
    color: "text-yellow-600",
    bg: "bg-yellow-50",
  },
];

export default function SplitPDF() {
  return (
    <>
      <ToolLayout
        title="Split PDF"
        description="Extract pages or split a PDF into multiple files."
      >
        <SplitPdfClient />
      </ToolLayout>

      {/* ── SEO Content Section ── */}
      <div className="max-w-5xl mx-auto mt-12 sm:mt-16 px-1">
        {/* How it works */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 text-center">
            How to Split a PDF
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                step: "1",
                title: "Upload Your PDF",
                desc: "Drag & drop your PDF or tap to browse. All pages load as visual thumbnails instantly.",
                color: "text-blue-600",
                bg: "bg-blue-50",
                svg: (
                  <svg
                    viewBox="0 0 80 60"
                    className="w-16 h-12 mx-auto mb-3 opacity-90"
                  >
                    <rect
                      x="20"
                      y="6"
                      width="32"
                      height="44"
                      rx="4"
                      fill="#dbeafe"
                      stroke="#93c5fd"
                      strokeWidth="2"
                    />
                    <line
                      x1="28"
                      y1="18"
                      x2="44"
                      y2="18"
                      stroke="#93c5fd"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="28"
                      y1="24"
                      x2="44"
                      y2="24"
                      stroke="#93c5fd"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="28"
                      y1="30"
                      x2="38"
                      y2="30"
                      stroke="#93c5fd"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="28"
                      y1="36"
                      x2="44"
                      y2="36"
                      stroke="#93c5fd"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <circle cx="58" cy="46" r="10" fill="#3b82f6" />
                    <line
                      x1="58"
                      y1="41"
                      x2="58"
                      y2="46"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="54"
                      y1="44"
                      x2="58"
                      y2="48"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="62"
                      y1="44"
                      x2="58"
                      y2="48"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
              {
                step: "2",
                title: "Choose Split Mode",
                desc: "Pick pages to extract, split all pages, or define custom ranges — each becoming a separate PDF.",
                color: "text-purple-600",
                bg: "bg-purple-50",
                svg: (
                  <svg
                    viewBox="0 0 80 60"
                    className="w-16 h-12 mx-auto mb-3 opacity-90"
                  >
                    <rect
                      x="10"
                      y="8"
                      width="26"
                      height="44"
                      rx="3"
                      fill="#ede9fe"
                      stroke="#a78bfa"
                      strokeWidth="2"
                    />
                    <line
                      x1="16"
                      y1="18"
                      x2="30"
                      y2="18"
                      stroke="#c4b5fd"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="16"
                      y1="23"
                      x2="30"
                      y2="23"
                      stroke="#c4b5fd"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="16"
                      y1="28"
                      x2="30"
                      y2="28"
                      stroke="#c4b5fd"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="16"
                      y1="33"
                      x2="30"
                      y2="33"
                      stroke="#c4b5fd"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="44"
                      cy="25"
                      r="5"
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth="2"
                    />
                    <circle
                      cx="44"
                      cy="37"
                      r="5"
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth="2"
                    />
                    <line
                      x1="48"
                      y1="22"
                      x2="68"
                      y2="10"
                      stroke="#8b5cf6"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="48"
                      y1="40"
                      x2="68"
                      y2="52"
                      stroke="#8b5cf6"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="44"
                      y1="30"
                      x2="44"
                      y2="32"
                      stroke="#8b5cf6"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
              {
                step: "3",
                title: "Download Results",
                desc: "Get your extracted PDF instantly, or download a ZIP file containing all split pages.",
                color: "text-green-600",
                bg: "bg-green-50",
                svg: (
                  <svg
                    viewBox="0 0 80 60"
                    className="w-16 h-12 mx-auto mb-3 opacity-90"
                  >
                    <rect
                      x="4"
                      y="10"
                      width="22"
                      height="30"
                      rx="3"
                      fill="#bbf7d0"
                      stroke="#4ade80"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="30"
                      y="16"
                      width="22"
                      height="30"
                      rx="3"
                      fill="#86efac"
                      stroke="#22c55e"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="10"
                      y1="20"
                      x2="20"
                      y2="20"
                      stroke="#4ade80"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="10"
                      y1="25"
                      x2="20"
                      y2="25"
                      stroke="#4ade80"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="36"
                      y1="26"
                      x2="46"
                      y2="26"
                      stroke="#22c55e"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="36"
                      y1="31"
                      x2="46"
                      y2="31"
                      stroke="#22c55e"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <circle cx="63" cy="44" r="12" fill="#16a34a" />
                    <line
                      x1="63"
                      y1="38"
                      x2="63"
                      y2="44"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M59 42 L63 46 L67 42"
                      stroke="white"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="59"
                      y1="49"
                      x2="67"
                      y2="49"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white border rounded-xl p-5 text-center"
              >
                {item.svg}
                <div
                  className={`inline-flex items-center gap-1.5 ${item.bg} ${item.color} text-xs font-bold px-3 py-1 rounded-full mb-3`}
                >
                  Step {item.step}
                </div>
                <h3 className="font-semibold text-gray-800 text-sm sm:text-base mb-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Split modes explained */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 text-center">
            3 Ways to Split Your PDF
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                emoji: "📄",
                title: "Extract Pages",
                color: "text-blue-600",
                bg: "bg-blue-50",
                border: "border-blue-200",
                points: [
                  "Click any pages to select them",
                  "Select pages in any order",
                  "Get one PDF with selected pages",
                  "Great for pulling specific content",
                ],
              },
              {
                emoji: "📑",
                title: "Split All Pages",
                color: "text-purple-600",
                bg: "bg-purple-50",
                border: "border-purple-200",
                points: [
                  "Every page becomes its own PDF",
                  "All files bundled in a ZIP",
                  "No selection needed",
                  "Perfect for archiving page by page",
                ],
              },
              {
                emoji: "✂️",
                title: "Split By Ranges",
                color: "text-green-600",
                bg: "bg-green-50",
                border: "border-green-200",
                points: [
                  "Click a start page then end page",
                  "Add multiple ranges",
                  "Each range = one PDF file",
                  "Ideal for splitting chapters",
                ],
              },
            ].map((item) => (
              <div
                key={item.title}
                className={`bg-white border-2 ${item.border} rounded-xl p-5`}
              >
                <div
                  className={`inline-flex items-center gap-2 ${item.bg} ${item.color} px-3 py-1.5 rounded-full text-sm font-bold mb-4`}
                >
                  <span>{item.emoji}</span> {item.title}
                </div>
                <ul className="flex flex-col gap-2">
                  {item.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-2 text-xs sm:text-sm text-gray-600"
                    >
                      <span className={`${item.color} mt-0.5 font-bold`}>
                        ✓
                      </span>{" "}
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 text-center">
            Why Use ModifyPDF to Split PDFs?
          </h2>
          <p className="text-gray-500 text-sm text-center mb-6">
            The most flexible free PDF splitter with visual page selection.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border rounded-xl p-4 flex gap-3 items-start hover:shadow-sm transition-shadow"
                >
                  <div
                    className={`${item.bg} ${item.color} p-2.5 rounded-lg shrink-0`}
                  >
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm sm:text-base mb-0.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Use cases */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 text-center">
            Popular Use Cases
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {useCases.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="bg-white border rounded-xl p-4 text-center hover:shadow-sm transition-shadow"
                >
                  <div
                    className={`${item.bg} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3`}
                  >
                    <Icon size={22} />
                  </div>
                  <p className="font-semibold text-gray-800 text-xs sm:text-sm">
                    {item.label}
                  </p>
                  <p className="text-xs text-gray-400 mt-1 hidden sm:block">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <FaqAccordion faqs={faqs} />
        </section>

        {/* Footer note */}
        <p className="text-xs text-gray-400 text-center pb-8">
          ModifyPDF — Free online PDF tools. No sign-up required.
        </p>
      </div>
    </>
  );
}
