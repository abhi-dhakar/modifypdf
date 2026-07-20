"use client";

import { useState } from "react";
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
  UploadCloud,
  Settings2,
  Download,
  FileIcon,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Upload Your PDF",
    desc: "Drag & drop your PDF or tap to browse. All pages load as visual thumbnails instantly.",
    icon: UploadCloud,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    step: "2",
    title: "Choose Split Mode",
    desc: "Pick pages to extract, split all pages, or define custom ranges — each becoming a separate PDF.",
    icon: Settings2,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    step: "3",
    title: "Download Results",
    desc: "Get your extracted PDF instantly, or download a ZIP file containing all split pages.",
    icon: Download,
    color: "text-green-600",
    bg: "bg-green-50",
  },
];

const SPLIT_MODES = [
  {
    icon: FileIcon,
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
    icon: FileStack,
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
    icon: Scissors,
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
];

const FEATURES = [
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
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    desc: "Fully optimized for phones and tablets. No app or software required.",
    color: "text-pink-600",
    bg: "bg-pink-50",
  },
];

const USE_CASES = [
  {
    icon: BookOpen,
    label: "Chapters",
    desc: "Split a book into individual chapters",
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
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
];

const FAQS = [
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
    a: "No limit on number of pages. You can split PDFs up to 100 MB in size.",
  },
];

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function SplitPDFPage() {
  const [hasFiles, setHasFiles] = useState(false);

  return (
    <>
      <ToolLayout
        title="Split PDF"
        description="Extract pages or split a PDF into multiple documents instantly."
        hideHeader={hasFiles}
        noCard={hasFiles}
      >
        <SplitPdfClient onFilesChange={setHasFiles} />
      </ToolLayout>

      <div className="max-w-5xl mx-auto mt-12 sm:mt-16 px-4">
        <section aria-labelledby="how-split-heading" className="mb-12 sm:mb-16">
          <h2
            id="how-split-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center"
          >
            How to Split a PDF
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-5 list-none">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.step}>
                  <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6 text-center hover:shadow-md transition-shadow h-full">
                    <div
                      className={`w-14 h-14 mx-auto ${item.bg} ${item.color} rounded-full flex items-center justify-center mb-4`}
                      aria-hidden="true"
                    >
                      <Icon size={28} />
                    </div>
                    <div
                      className={`inline-flex items-center gap-1.5 ${item.bg} ${item.color} text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wide`}
                    >
                      Step {item.step}
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section
          aria-labelledby="modes-split-heading"
          className="mb-12 sm:mb-16"
        >
          <h2
            id="modes-split-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center"
          >
            3 Ways to Split Your PDF
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-5 list-none">
            {SPLIT_MODES.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className={`bg-white border-2 ${item.border} rounded-2xl p-6 shadow-sm`}
                >
                  <div
                    className={`inline-flex items-center gap-2 ${item.bg} ${item.color} px-4 py-2 rounded-xl text-base font-bold mb-5`}
                  >
                    <Icon size={20} aria-hidden="true" /> {item.title}
                  </div>
                  <ul className="flex flex-col gap-3 list-none">
                    {item.points.map((p) => (
                      <li
                        key={p}
                        className="flex items-start gap-2 text-sm sm:text-base text-gray-700 font-medium"
                      >
                        <span
                          className={`${item.color} font-bold mt-0.5`}
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </section>

        <section
          aria-labelledby="features-split-heading"
          className="mb-12 sm:mb-16"
        >
          <div className="text-center mb-8">
            <h2
              id="features-split-heading"
              className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3"
            >
              Why Use ModifyPDF to Split?
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              The most flexible free PDF splitter with live visual page
              selection.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 list-none">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className="bg-white border border-gray-200 rounded-2xl p-5 flex gap-4 items-start hover:shadow-sm transition-shadow"
                >
                  <div
                    className={`${item.bg} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center shrink-0`}
                    aria-hidden="true"
                  >
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section
          aria-labelledby="usecases-split-heading"
          className="mb-12 sm:mb-16"
        >
          <h2
            id="usecases-split-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center"
          >
            Popular Use Cases
          </h2>
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4 list-none">
            {USE_CASES.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="bg-white border border-gray-200 rounded-2xl p-5 text-center hover:shadow-sm transition-shadow"
                >
                  <div
                    className={`${item.bg} ${item.color} w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-3`}
                    aria-hidden="true"
                  >
                    <Icon size={26} />
                  </div>
                  <p className="font-bold text-gray-900 text-sm sm:text-base mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm text-gray-500 hidden sm:block">
                    {item.desc}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="faq-split-heading" className="mb-12">
          <h2
            id="faq-split-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center"
          >
            Frequently Asked Questions
          </h2>
          <FaqAccordion faqs={FAQS} />
        </section>
      </div>
    </>
  );
}
