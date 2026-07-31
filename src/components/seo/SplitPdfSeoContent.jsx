"use client";

import Image from "next/image";
import FaqAccordion from "@/components/FaqAccordion";
import {
  Check,
  Scissors,
  LayoutGrid,
  FileStack,
  BookOpen,
  Briefcase,
  GraduationCap,
  Archive,
} from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Scissors,
    title: "Three flexible modes",
    text: "Extract chosen pages, split every page separately, or split by custom page ranges.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: LayoutGrid,
    title: "Visual page selection",
    text: "See every page as a thumbnail and click the exact pages you want to keep.",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: FileStack,
    title: "Clean output files",
    text: "Download one extracted PDF or a ZIP with multiple split files, ready to share.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
];

const SECTIONS = [
  {
    eyebrow: "Free online PDF splitter",
    heading: "Split a PDF into smaller documents online",
    image: "/seo/split-pdf/split-pdf-upload.png",
    imageAlt: "Upload a PDF to split it into smaller documents",
    paragraphs: [
      "ModifyPDF makes it simple to split PDF files online. Upload a document and instantly see every page as a thumbnail, ready to be selected, extracted, or divided into multiple files.",
      "This is useful when you need only a few pages from a long document or when a large PDF must be broken into smaller, more manageable files.",
    ],
    bullets: [
      "Upload any PDF and see all pages visually",
      "Split large PDFs into smaller, focused files",
      "No installation, no complicated software",
      "Works for reports, contracts, books, forms, and more",
    ],
  },
  {
    eyebrow: "Extract only the pages you need",
    heading: "Pick specific pages and save them as a single PDF",
    image: "/seo/split-pdf/split-pdf-extract.png",
    imageAlt: "Extract selected pages from a PDF into a single new file",
    paragraphs: [
      "Sometimes you only need a small portion of a long PDF. With Extract mode you can click any pages, in any order, and combine them into one clean output file.",
      "This is perfect for pulling out invoices, forms, key sections of a report, or specific pages from a scan without touching the rest of the document.",
    ],
    bullets: [
      "Select pages in any order",
      "Extract non-consecutive pages easily",
      "Get one clean PDF with only what you need",
      "Ideal for reports, invoices, and forms",
    ],
  },
  {
    eyebrow: "Split by custom page ranges",
    heading: "Divide long PDFs into chapters or sections",
    image: "/seo/split-pdf/split-pdf-ranges.png",
    imageAlt: "Split a PDF by custom page ranges into multiple files",
    paragraphs: [
      "Ranges mode is designed for larger documents like books, manuals, and long reports. You can define multiple page ranges and each range becomes its own separate PDF file.",
      "This is a fast way to break a big document into logical parts, such as chapters, sections, or topics, without doing it manually one file at a time.",
    ],
    bullets: [
      "Define multiple page ranges in one go",
      "Each range becomes a separate PDF",
      "Split books, manuals, and reports easily",
      "Get all outputs bundled in a ZIP file",
    ],
  },
  {
    eyebrow: "Split every page automatically",
    heading: "Turn each page of a PDF into its own file",
    image: "/seo/split-pdf/split-pdf-all-pages.png",
    imageAlt: "Split every page of a PDF into its own separate PDF file",
    paragraphs: [
      "Split All mode automatically converts every page in the document into its own individual PDF. This is useful for archiving page by page, scanning workflows, or preparing single-page documents for upload.",
      "The output is packaged as a ZIP file so you can download all the pages in one click and organize them wherever you want.",
    ],
    bullets: [
      "Every page saved as its own PDF",
      "One ZIP file with all output pages",
      "Great for archiving and record keeping",
      "Perfect for uploading page-by-page",
    ],
  },
];

const USE_CASES = [
  {
    icon: BookOpen,
    label: "Chapters",
    desc: "Split books and long documents into chapter files",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Briefcase,
    label: "Contracts",
    desc: "Extract clauses, annexures, or signed pages",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: GraduationCap,
    label: "Assignments",
    desc: "Pull specific pages for individual submissions",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: Archive,
    label: "Archiving",
    desc: "Break large PDFs into smaller archive files",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
];

const FAQS = [
  {
    q: "How do I split a PDF online?",
    a: "Upload your PDF, choose a split mode, pick pages or define ranges, and download the resulting file or ZIP archive with the split PDFs.",
  },
  {
    q: "What split modes can I use?",
    a: "You can extract selected pages into one PDF, split every page into its own PDF, or split the document by custom page ranges.",
  },
  {
    q: "Can I extract non-consecutive pages?",
    a: "Yes. In Extract mode you can click any pages in any order. Only the selected pages will be included in the final PDF.",
  },
  {
    q: "How do page ranges work?",
    a: "In Ranges mode you define one or more page ranges. Each range becomes its own separate PDF file, and all output files are bundled in a ZIP.",
  },
  {
    q: "Will splitting reduce the quality of my PDF?",
    a: "No. Pages are copied without re-encoding, so text, images, and formatting stay exactly the same as the original document.",
  },
  {
    q: "Can I split PDFs on my phone?",
    a: "Yes. The tool is designed to work in modern mobile browsers as well as on desktop.",
  },
];

export default function SplitPdfSeoContent() {
  return (
    <div className="mt-12 sm:mt-16 border-t border-gray-200">
      {/* Intro */}
      <section className="bg-gray-50 px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary">
            Online PDF splitter
          </p>

          <h2 className="mx-auto max-w-3xl text-2xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Split PDF files into smaller, easier-to-manage documents
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            Extract selected pages, break every page into its own PDF, or split
            long documents by custom page ranges. Everything happens in your
            browser with a clean visual interface.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {HIGHLIGHTS.map(({ icon: Icon, title, text, color, bg }) => (
              <div
                key={title}
                className="border border-gray-200 bg-white p-5 text-left shadow-sm"
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center ${bg} ${color}`}
                >
                  <Icon size={22} aria-hidden="true" />
                </div>

                <h3 className="mb-2 font-bold text-gray-900">{title}</h3>
                <p className="text-sm leading-6 text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating sections */}
      {SECTIONS.map((section, index) => {
        const reverse = index % 2 === 1;

        return (
          <section
            key={section.heading}
            className={`px-4 py-14 sm:px-6 sm:py-20 lg:px-8 ${
              index % 2 === 0 ? "bg-white" : "bg-gray-50"
            }`}
          >
            <div
              className={`mx-auto flex max-w-6xl flex-col items-center gap-10 lg:gap-16 ${
                reverse ? "lg:flex-row-reverse" : "lg:flex-row"
              }`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2">
                <div className="overflow-hidden border border-gray-200 bg-white shadow-xl">
                  <div className="flex items-center gap-1.5 border-b border-gray-200 bg-gray-50 px-3 py-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                  </div>

                  <div className="relative aspect-[16/9] bg-gray-50">
                    <Image
                      src={section.image}
                      alt={section.imageAlt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-contain object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2">
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary">
                  {section.eyebrow}
                </p>

                <h2 className="mb-5 text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl">
                  {section.heading}
                </h2>

                <div className="space-y-4 text-base leading-7 text-gray-600">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <ul className="mt-6 space-y-3">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-6 text-gray-700 sm:text-base"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-red-50 text-primary">
                        <Check size={13} strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        );
      })}

      {/* Use cases */}
      <section className="bg-gray-50 px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary">
              Popular use cases
            </p>
            <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Why people use a PDF splitter
            </h2>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 list-none">
            {USE_CASES.map((item) => {
              const Icon = item.icon;

              return (
                <li
                  key={item.label}
                  className="border border-gray-200 bg-white p-5 text-center shadow-sm"
                >
                  <div
                    className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center ${item.bg} ${item.color}`}
                  >
                    <Icon size={26} aria-hidden="true" />
                  </div>

                  <h3 className="mb-2 font-bold text-gray-900">{item.label}</h3>
                  <p className="text-sm leading-6 text-gray-600">{item.desc}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary">
              Questions and answers
            </p>

            <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Frequently asked questions about splitting PDF files
            </h2>
          </div>

          <FaqAccordion faqs={FAQS} />
        </div>
      </section>

      {/* FAQ schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          }),
        }}
      />
    </div>
  );
}
