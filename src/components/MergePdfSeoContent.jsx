"use client";

import Image from "next/image";
import FaqAccordion from "@/components/FaqAccordion";
import {
  Check,
  ShieldCheck,
  Zap,
  GripVertical,
  Files,
  Smartphone,
  BookOpen,
  Briefcase,
  GraduationCap,
  Receipt,
} from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "Simple and secure",
    text: "Merge PDF files online with a clean workflow designed for speed, privacy, and ease of use.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Zap,
    title: "Fast PDF merging",
    text: "Upload your files, arrange them, and combine them into a single PDF in just a few clicks.",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: GripVertical,
    title: "Reorder before merge",
    text: "Drag and drop your PDF files into the exact order you want before creating the final document.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
];

const SECTIONS = [
  {
    eyebrow: "Free online PDF merger",
    heading: "Merge PDF files into one document without installing software",
    image: "/seo/merge-pdf/merge-pdf-upload.png",
    imageAlt: "Upload multiple PDF files to merge them into one document",
    paragraphs: [
      "ModifyPDF makes it easy to merge PDF files online into a single organized document. Whether you are combining reports, scanned pages, forms, contracts, or study material, the process is quick and straightforward.",
      "You do not need advanced software or technical skills. Just upload your files, arrange them in the correct order, and download one merged PDF that is ready to share, print, or archive.",
    ],
    bullets: [
      "Combine multiple PDF files into one file",
      "Use a simple browser-based PDF merger",
      "No complicated setup or learning curve",
      "Great for personal, school, and business documents",
    ],
  },
  {
    eyebrow: "Arrange files before combining",
    heading: "Drag and drop PDFs to set the perfect file order",
    image: "/seo/merge-pdf/reorder-pdf-files.png",
    imageAlt: "Reorder PDF files before merging them online",
    paragraphs: [
      "When merging several PDFs, the final order matters. You may want a cover page first, annexures at the end, or invoices arranged by date. With drag-and-drop sorting, you stay in full control before the merge happens.",
      "This helps you create cleaner and more professional documents without needing to merge first and fix the order later.",
    ],
    bullets: [
      "Move files up or down before merging",
      "Prepare reports, proposals, and document bundles neatly",
      "Keep attachments and supporting pages in the right sequence",
      "Create one polished final PDF for download",
    ],
  },
  {
    eyebrow: "Useful for everyday documents",
    heading: "Combine contracts, reports, assignments, invoices, and more",
    image: "/seo/merge-pdf/merge-pdf-use-cases.png",
    imageAlt: "Common use cases for merging PDF files online",
    paragraphs: [
      "A PDF merger is useful in many situations. Students can join assignment pages, businesses can combine contracts and appendices, and freelancers can send one professional PDF instead of multiple attachments.",
      "Using one merged PDF also makes it easier for clients, teachers, or colleagues to read, review, and store your documents.",
    ],
    bullets: [
      "Merge contracts and supporting documents",
      "Combine invoices into one monthly PDF",
      "Join project reports and appendices",
      "Create one easy-to-share file instead of many attachments",
    ],
  },
  {
    eyebrow: "Works across devices",
    heading: "Merge PDF documents from desktop, tablet, or mobile",
    image: "/seo/merge-pdf/merge-pdf-mobile.png",
    imageAlt: "Merge PDF files on desktop and mobile devices",
    paragraphs: [
      "You can merge PDF files from almost any modern device. The tool is designed to work smoothly on laptops, desktops, tablets, and phones, so you can combine documents whenever you need to.",
      "If you are at home, in the office, or working on the go, you can open the tool in your browser and merge PDFs without installing an app.",
    ],
    bullets: [
      "Works on Windows, Mac, Android, and iPhone",
      "Use it in modern browsers",
      "No app download required",
      "Designed for fast, convenient PDF merging anywhere",
    ],
  },
];

const USE_CASES = [
  {
    icon: BookOpen,
    label: "Reports",
    desc: "Combine chapters, appendices, and summaries into one PDF",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Briefcase,
    label: "Contracts",
    desc: "Merge agreements, annexures, and signed pages together",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: GraduationCap,
    label: "Assignments",
    desc: "Join multiple study or coursework PDFs into one file",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: Receipt,
    label: "Invoices",
    desc: "Bundle billing documents into one organized PDF",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
];

const FAQS = [
  {
    q: "How do I merge PDF files online?",
    a: "Upload your PDF files, drag them into the order you want, click the merge button, and download the final combined PDF.",
  },
  {
    q: "Can I reorder PDF files before merging?",
    a: "Yes. You can drag and drop your files before merging so the final document follows your preferred order.",
  },
  {
    q: "Will the merged PDF keep the original quality?",
    a: "Yes. A good PDF merger keeps the text, images, and formatting from your original files intact in the merged output.",
  },
  {
    q: "How many PDF files can I merge at once?",
    a: "You can merge multiple PDF files in one session. The exact practical limit depends on your device and file sizes.",
  },
  {
    q: "Can I merge PDFs on my phone?",
    a: "Yes. The tool is designed to work on mobile browsers as well as desktop browsers, so you can merge PDFs from your phone or tablet.",
  },
  {
    q: "Is this PDF merge tool free to use?",
    a: "Yes. You can use the Merge PDF tool for free without complicated setup.",
  },
];

export default function MergePdfSeoContent() {
  return (
    <div className="mt-12 sm:mt-16 border-t border-gray-200">
      {/* Intro */}
      <section className="bg-gray-50 px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary">
            Online PDF merger
          </p>

          <h2 className="mx-auto max-w-3xl text-2xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Merge PDF files into one clean, organized document
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            Combine multiple PDF files online for work, school, and everyday
            use. Arrange files in the right order, merge them in seconds, and
            download one final PDF that is easier to share and manage.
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
              Why people use a PDF merger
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
              Frequently asked questions about merging PDF files
            </h2>
          </div>

          <FaqAccordion faqs={FAQS} />
        </div>
      </section>

      {/* FAQ Schema */}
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
