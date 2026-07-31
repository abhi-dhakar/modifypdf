"use client";

import Image from "next/image";
import FaqAccordion from "@/components/FaqAccordion";
import {
  Check,
  ShieldCheck,
  Zap,
  Layers,
  RotateCw,
  Maximize2,
  Smartphone,
  ImagePlus,
  SlidersHorizontal,
  Download,
  IdCard,
  Camera,
  ScrollText,
  BookOpen,
} from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Layers,
    title: "Multi-image PDF",
    text: "Combine unlimited JPG or PNG images into one clean, organized PDF file.",
  },
  {
    icon: RotateCw,
    title: "Rotate and reorder",
    text: "Drag pages into any order and rotate images before creating the PDF.",
  },
  {
    icon: Maximize2,
    title: "Full layout control",
    text: "Choose A4, Letter, custom sizes, and margins — or fit the PDF to your images.",
  },
];

const SECTIONS = [
  {
    eyebrow: "Free online image to PDF converter",
    heading: "Convert JPG and PNG images into a single PDF document",
    image: "/seo/jpg-to-pdf/upload-images.png",
    imageAlt: "Upload JPG and PNG images to convert into a single PDF file",
    paragraphs: [
      "ModifyPDF makes it easy to convert images into a PDF document. Upload JPG, JPEG, or PNG files and combine them into one clean PDF that is easier to share, print, and store.",
      "This is useful for scanned documents, ID cards, receipts, photos, screenshots, and study material. Instead of sending several images, you send one professional PDF that opens the same on any device.",
    ],
    bullets: [
      "Convert JPG, JPEG, and PNG images",
      "Combine multiple images into one PDF",
      "No installation or signup required",
      "Works on desktop, tablet, and mobile browsers",
    ],
  },
  {
    eyebrow: "Reorder, rotate, and fine-tune",
    heading: "Arrange your pages exactly the way you want",
    image: "/seo/jpg-to-pdf/reorder-rotate.png",
    imageAlt: "Reorder and rotate images before converting them to PDF",
    paragraphs: [
      "Order matters in a document. With drag-and-drop sorting, you can move images into any position before creating the PDF. Each image can be rotated individually to correct scans or photos taken at odd angles.",
      "This gives you the same control you would expect from a desktop tool, without installing anything.",
    ],
    bullets: [
      "Drag and drop to reorder pages",
      "Rotate each image 90° at a time",
      "Preview before converting",
      "Perfect for scanned documents and photo sets",
    ],
  },
  {
    eyebrow: "Custom page sizes and margins",
    heading: "Choose A4, Letter, fit-to-image, and more",
    image: "/seo/jpg-to-pdf/page-settings.png",
    imageAlt: "Choose page size margin and orientation for the output PDF",
    paragraphs: [
      "Every document has different requirements. A CV or report might need standard A4, an assignment might need Letter, and a photo album might look best when the PDF fits the image exactly.",
      "You can pick from A3, A4, A5, B4, B5, Letter, Legal, Tabloid, or Fit-to-Image. Add margins if you want white space around your images, or remove them for a clean edge-to-edge look.",
    ],
    bullets: [
      "A3, A4, A5, B4, B5, Letter, Legal, Tabloid",
      "Fit-to-image size for photo-perfect output",
      "Portrait, landscape, or automatic orientation",
      "Adjustable margins from 0 to 50 px",
    ],
  },
  {
    eyebrow: "Private and secure",
    heading: "Convert sensitive images without worry",
    image: "/seo/jpg-to-pdf/secure-conversion.png",
    imageAlt: "Secure JPG to PDF conversion with automatic file deletion",
    paragraphs: [
      "Images often contain private information — ID cards, invoices, contracts, medical documents, or personal photos. ModifyPDF processes your files securely and deletes them immediately after conversion.",
      "No account is required, no data is stored, and no watermark is added. Just upload, convert, and download.",
    ],
    bullets: [
      "Files deleted immediately after conversion",
      "No account or signup required",
      "No watermarks added to your PDF",
      "Safe for personal and confidential images",
    ],
  },
];

const HOW_STEPS = [
  {
    step: "1",
    title: "Upload images",
    desc: "Drag and drop JPG or PNG files, or browse from your device.",
    icon: ImagePlus,
  },
  {
    step: "2",
    title: "Reorder and adjust",
    desc: "Drag to reorder, rotate images, and choose page size.",
    icon: SlidersHorizontal,
  },
  {
    step: "3",
    title: "Download PDF",
    desc: "Convert and download your merged PDF instantly.",
    icon: Download,
  },
];

const USE_CASES = [
  {
    icon: IdCard,
    label: "ID and documents",
    desc: "Combine passport, license, or ID card scans into one PDF",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: ScrollText,
    label: "Receipts and invoices",
    desc: "Bundle receipts, bills, and invoices as a single record",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: BookOpen,
    label: "Notes and assignments",
    desc: "Convert scanned pages into one submission-ready PDF",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Camera,
    label: "Photo collections",
    desc: "Turn image sets into a shareable PDF album",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
];

const FAQS = [
  {
    q: "What image formats are supported?",
    a: "ModifyPDF supports JPG, JPEG, and PNG images. You can mix different formats in a single conversion.",
  },
  {
    q: "Can I convert multiple images into one PDF?",
    a: "Yes. Upload as many images as you need. Each image becomes one page, and you can drag them into any order before converting.",
  },
  {
    q: "Will my image quality be reduced?",
    a: "No. Images are embedded at their original resolution, so image quality is fully preserved in the final PDF.",
  },
  {
    q: "Is there a limit on how many images I can convert?",
    a: "You can convert up to 50 images at once. For larger batches, run multiple conversions.",
  },
  {
    q: "Can I rotate images before converting?",
    a: "Yes. Each image card has a rotate button so you can rotate individual images 90 degrees at a time before converting.",
  },
  {
    q: "Is my data safe?",
    a: "Yes. Files are processed securely and deleted immediately after conversion. Your images are never stored or shared.",
  },
];

export default function JpgToPdfSeoContent() {
  return (
    <div className="mt-12 sm:mt-16 border-t border-gray-200">
      {/* Intro */}
      <section className="bg-gray-50 px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary">
            Free JPG and PNG to PDF converter
          </p>

          <h2 className="mx-auto max-w-3xl text-2xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Convert images to a single professional PDF
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            Turn JPG, JPEG, and PNG images into one clean PDF. Reorder, rotate,
            choose page size, and download — all in your browser.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="border border-gray-200 bg-white p-5 text-left shadow-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center bg-red-50 text-primary">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="mb-2 font-bold text-gray-900">{title}</h3>
                <p className="text-sm leading-6 text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-white px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-extrabold text-gray-900 text-center mb-8">
            How to convert JPG to PDF
          </h2>

          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-5 list-none">
            {HOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.step}>
                  <div className="bg-gray-50 border border-gray-200 p-6 text-center h-full flex flex-col">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center bg-white text-primary shadow-sm">
                      <Icon size={24} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                      Step {item.step}
                    </span>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Alternating sections */}
      {SECTIONS.map((section, index) => {
        const reverse = index % 2 === 1;

        return (
          <section
            key={section.heading}
            className={`px-4 py-14 sm:px-6 sm:py-20 lg:px-8 ${
              index % 2 === 0 ? "bg-gray-50" : "bg-white"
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

                <ul className="mt-7 space-y-3">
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
              What people convert JPG to PDF for
            </h2>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 list-none">
            {USE_CASES.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="border border-gray-200 bg-white p-5 shadow-sm text-center"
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

      {/* Cross-device strip */}
      <section className="bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center justify-center gap-2 mb-4 bg-red-50 text-primary px-4 py-1.5">
            <Smartphone size={16} aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Works on any device
            </span>
          </div>

          <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl mb-3">
            Convert JPG to PDF from desktop or phone
          </h2>

          <p className="text-base leading-7 text-gray-600 sm:text-lg mx-auto max-w-2xl">
            No installation. No app download. The JPG to PDF tool works smoothly
            in modern browsers on Windows, Mac, iPhone, and Android.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary">
              Questions and answers
            </p>
            <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Frequently asked questions about JPG to PDF
            </h2>
          </div>

          <FaqAccordion faqs={FAQS} />
        </div>
      </section>

      {/* Schema */}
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
