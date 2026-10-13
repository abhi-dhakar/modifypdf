"use client";

import Image from "next/image";
import FaqAccordion from "@/components/FaqAccordion";
import HighRevenueBanner from "@/components/ads/HighRevenueBanner";
import {
  Check,
  ShieldCheck,
  SlidersHorizontal,
  FileSearch,
  ImageDown,
  Image as ImageIcon,
  UploadCloud,
  Settings2,
  Download,
  Presentation,
  BookImage,
  ScanLine,
  Monitor,
} from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: SlidersHorizontal,
    title: "Full quality control",
    text: "Adjust resolution from 72 DPI up to 288 DPI HD for crisp, print-ready images.",
  },
  {
    icon: FileSearch,
    title: "Convert selected pages",
    text: "Extract every page or hand-pick only the pages you need in the output.",
  },
  {
    icon: ImageDown,
    title: "JPG and PNG output",
    text: "Choose compact JPG for sharing or lossless PNG for perfect quality.",
  },
];

const SECTIONS = [
  {
    eyebrow: "Free PDF to image converter",
    heading: "Convert PDF pages into high-quality images",
    image: "/seo/pdf-to-jpg/upload-pdf.png",
    imageAlt: "Upload a PDF to convert its pages into JPG or PNG images",
    paragraphs: [
      "ModifyPDF lets you turn any PDF into JPG or PNG images quickly. Each page becomes a separate image, so you can use them in presentations, websites, social posts, or as thumbnails.",
      "There is no installation and no signup. Upload your PDF, choose your output settings, and download all your images bundled in a ZIP.",
    ],
    bullets: [
      "Works with any PDF document",
      "Each page becomes a separate image",
      "No signup or software installation",
      "Works in desktop and mobile browsers",
    ],
  },
  {
    eyebrow: "Select specific pages",
    heading: "Convert every page or just the ones you need",
    image: "/seo/pdf-to-jpg/select-pages.png",
    imageAlt: "Select specific PDF pages to convert into JPG or PNG images",
    paragraphs: [
      "Sometimes you need images of the whole document, and sometimes you only need one or two pages. With ModifyPDF you can switch between converting all pages or selecting exactly which pages to extract.",
      "This is perfect for pulling out cover pages, diagrams, charts, or specific slides without processing the entire file.",
    ],
    bullets: [
      "Convert every page in the PDF",
      "Or hand-pick specific pages",
      "See page thumbnails while selecting",
      "Ideal for slides, diagrams, and reports",
    ],
  },
  {
    eyebrow: "Choose format and quality",
    heading: "JPG for smaller size, PNG for perfect quality",
    image: "/seo/pdf-to-jpg/output-settings.png",
    imageAlt: "Output settings for JPG or PNG format and image quality",
    paragraphs: [
      "Different projects need different output formats. JPG produces smaller files that are ideal for email, sharing online, or embedding on the web. PNG is lossless, preserving every detail — perfect for text-heavy pages, diagrams, or print.",
      "You can also adjust the resolution from 72 DPI up to 288 DPI HD to get sharper images for presentations, printing, or archiving.",
    ],
    bullets: [
      "JPG output with adjustable quality (10 to 100%)",
      "PNG output for lossless, perfect image quality",
      "Choose between 72, 144, 216, and 288 DPI",
      "Preview settings from the toolbar dropdown",
    ],
  },
  {
    eyebrow: "Private and secure",
    heading: "Convert PDFs to images without worry",
    image: "/seo/pdf-to-jpg/secure-conversion.png",
    imageAlt: "Secure PDF to JPG conversion with automatic file deletion",
    paragraphs: [
      "PDF documents often include personal or business information — contracts, invoices, ID scans, medical records, and internal reports. ModifyPDF processes your files securely and deletes them right after conversion.",
      "No account is required, no watermarks are added, and no limits are placed on your conversions.",
    ],
    bullets: [
      "Files deleted immediately after conversion",
      "No account or signup required",
      "No watermarks on output images",
      "Safe for personal and confidential PDFs",
    ],
  },
];

const HOW_STEPS = [
  {
    step: "1",
    title: "Upload PDF",
    desc: "Drag and drop your PDF or browse from your device.",
    icon: UploadCloud,
  },
  {
    step: "2",
    title: "Choose settings",
    desc: "Pick JPG or PNG, adjust quality and resolution.",
    icon: Settings2,
  },
  {
    step: "3",
    title: "Download images",
    desc: "Get every page as an image in one ZIP file.",
    icon: Download,
  },
];

const USE_CASES = [
  {
    icon: Presentation,
    label: "Presentations",
    desc: "Use PDF slides as images in PowerPoint or Google Slides",
    color: "text-nb-ink",
    bg: "bg-nb-sky/40",
  },
  {
    icon: BookImage,
    label: "Thumbnails",
    desc: "Create preview images from PDF pages for gallery views",
    color: "text-nb-ink",
    bg: "bg-nb-lilac/40",
  },
  {
    icon: ScanLine,
    label: "Archiving",
    desc: "Save scanned PDFs as images for long-term storage",
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
  },
  {
    icon: Monitor,
    label: "Web use",
    desc: "Embed PDF content directly on websites and blogs",
    color: "text-nb-ink",
    bg: "bg-nb-lemon-soft",
  },
];

const FORMAT_COMPARE = [
  {
    format: "JPG",
    color: "text-nb-ink",
    bg: "bg-nb-sky/40",
    border: "border-nb-ink",
    pros: [
      "Smaller file size",
      "Great for photos and scans",
      "Widely supported",
      "Easy to share via email",
    ],
    cons: ["Lossy compression", "Not ideal for pages with fine text"],
    bestFor: "Photos, scanned pages, sharing online",
  },
  {
    format: "PNG",
    color: "text-nb-ink",
    bg: "bg-nb-lilac/40",
    border: "border-nb-ink",
    pros: [
      "Lossless — perfect quality",
      "Crisp text and diagrams",
      "Transparent background support",
      "Ideal for printing",
    ],
    cons: ["Larger file size", "Takes more storage space"],
    bestFor: "Documents with text, diagrams, or print",
  },
];

const FAQS = [
  {
    q: "What image quality can I choose?",
    a: "You can adjust JPG quality from 10 percent to 100 percent. Higher quality means larger files but sharper images. PNG output is always lossless.",
  },
  {
    q: "What resolution should I pick?",
    a: "144 DPI (Medium) is recommended for most uses. Choose 288 DPI (HD) for printing or presentations where sharpness is critical.",
  },
  {
    q: "Can I convert only specific pages?",
    a: "Yes. Switch to Select Pages mode and click the pages you want. Only those pages will be converted to images.",
  },
  {
    q: "What is the difference between JPG and PNG?",
    a: "JPG is smaller and great for sharing. PNG is lossless with perfect quality — ideal for documents with text, diagrams, or when printing.",
  },
  {
    q: "Will the converted images have watermarks?",
    a: "No. ModifyPDF is completely free with no watermarks, no signup, and no limits on conversions.",
  },
  {
    q: "How are the images downloaded?",
    a: "All converted images are bundled into a single ZIP file for a fast, one-click download.",
  },
];

export default function PdfToJpgSeoContent() {
  return (
    <div className="mt-12 sm:mt-16 border-t-[3px] border-nb-ink">
      <HighRevenueBanner placement="pdf-to-jpg-seo-content" format="rectangle" />
      {/* Intro */}
      <section className="border-t-[3px] border-nb-ink bg-nb-cream px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="nb-kicker mb-4">
            Free PDF to JPG and PNG converter
          </p>

          <h2 className="mx-auto max-w-3xl text-[30px] leading-[1.05] tracking-tight text-nb-ink sm:text-[42px]">
            Convert PDF pages to sharp, high-quality images
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-nb-ink-soft sm:text-lg">
            Turn any PDF into JPG or PNG images in seconds. Choose page range,
            output format, quality, and resolution — all in your browser.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="border-[3px] border-nb-ink bg-nb-paper p-5 text-left shadow-nb-xs"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center border-2 border-nb-ink bg-nb-coral text-nb-ink">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="mb-2 font-bold text-nb-ink">{title}</h3>
                <p className="text-sm leading-6 text-nb-ink-soft">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="border-t-[3px] border-nb-ink bg-nb-paper px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-extrabold text-nb-ink text-center mb-8">
            How to convert PDF to JPG or PNG
          </h2>

          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-5 list-none">
            {HOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.step}>
                  <div className="flex h-full flex-col border-[3px] border-nb-ink bg-nb-cream p-6 text-center shadow-nb-xs">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center border-[3px] border-nb-ink bg-nb-lemon text-nb-ink shadow-nb-xs">
                      <Icon size={24} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-nb-ink-soft/75 mb-2">
                      Step {item.step}
                    </span>
                    <h3 className="mb-2 font-display text-lg leading-tight tracking-tight text-nb-ink">
                      {item.title}
                    </h3>
                    <p className="text-sm text-nb-ink-soft">{item.desc}</p>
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
            className={`px-4 py-14 sm:px-6 sm:py-20 lg:px-8 ${ index % 2 === 0 ? "bg-nb-cream" : "bg-nb-paper" }`}
          >
            <div
              className={`mx-auto flex max-w-6xl flex-col items-center gap-10 lg:gap-16 ${ reverse ? "lg:flex-row-reverse" : "lg:flex-row" }`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2">
                <div className="overflow-hidden border-2 border-nb-ink bg-nb-paper shadow-nb">
                  <div className="flex items-center gap-1.5 border-b-[3px] border-nb-ink bg-nb-cream px-3 py-2">
                    <span className="h-2.5 w-2.5 border-2 border-nb-ink bg-nb-lemon" />
                    <span className="h-2.5 w-2.5 border-2 border-nb-ink bg-nb-lemon" />
                    <span className="h-2.5 w-2.5 border-2 border-nb-ink bg-nb-mint" />
                  </div>
                  <div className="relative aspect-[16/9] bg-nb-cream">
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
                <p className="nb-kicker mb-4">
                  {section.eyebrow}
                </p>
                <h2 className="mb-5 text-2xl font-extrabold leading-tight text-nb-ink sm:text-3xl">
                  {section.heading}
                </h2>

                <div className="space-y-4 text-base leading-7 text-nb-ink-soft">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <ul className="mt-7 space-y-3">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-6 text-nb-ink-soft sm:text-base"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 border-nb-ink bg-nb-coral text-nb-ink">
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

      {/* JPG vs PNG */}
      <section className="border-t-[3px] border-nb-ink bg-nb-cream px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <p className="nb-kicker mb-4">
              Format comparison
            </p>
            <h2 className="text-2xl font-extrabold text-nb-ink sm:text-3xl">
              JPG or PNG — which one should you pick?
            </h2>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5 list-none">
            {FORMAT_COMPARE.map((item) => (
              <li
                key={item.format}
                className={`bg-nb-paper border-2 ${item.border} p-6 shadow-nb-sm`}
              >
                <div
                  className={`inline-flex items-center gap-2 ${item.bg} ${item.color} px-4 py-2 text-base font-bold mb-5`}
                >
                  <ImageIcon size={20} aria-hidden="true" /> {item.format}{" "}
                  format
                </div>

                <div className="mb-4">
                  <p className="text-xs font-bold text-nb-ink-soft/75 uppercase tracking-wider mb-3">
                    Pros
                  </p>
                  <ul className="flex flex-col gap-2 list-none">
                    {item.pros.map((p) => (
                      <li
                        key={p}
                        className="flex items-start gap-2 text-sm text-nb-ink-soft font-medium"
                      >
                        <span className="text-nb-ink font-bold mt-0.5">
                          ✓
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-5">
                  <p className="text-xs font-bold text-nb-ink-soft/75 uppercase tracking-wider mb-3">
                    Cons
                  </p>
                  <ul className="flex flex-col gap-2 list-none">
                    {item.cons.map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-2 text-sm text-nb-ink-soft font-medium"
                      >
                        <span className="text-nb-coral-deep font-bold mt-0.5">✗</span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`${item.bg} px-4 py-3 border-2 ${item.border}`}>
                  <p className="text-sm text-nb-ink-soft">
                    <span className={`font-bold ${item.color}`}>
                      Best for:{" "}
                    </span>
                    {item.bestFor}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Use cases */}
      <section className="border-t-[3px] border-nb-ink bg-nb-paper px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="nb-kicker mb-4">
              Popular use cases
            </p>
            <h2 className="text-2xl font-extrabold text-nb-ink sm:text-3xl">
              What people convert PDF to JPG for
            </h2>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 list-none">
            {USE_CASES.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="border-[3px] border-nb-ink bg-nb-cream p-5 text-center shadow-nb-xs"
                >
                  <div
                    className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center ${item.bg} ${item.color}`}
                  >
                    <Icon size={26} aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 font-bold text-nb-ink">{item.label}</h3>
                  <p className="text-sm leading-6 text-nb-ink-soft">{item.desc}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t-[3px] border-nb-ink bg-nb-cream px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <p className="nb-kicker mb-4">
              Questions and answers
            </p>
            <h2 className="text-2xl font-extrabold text-nb-ink sm:text-3xl">
              Frequently asked questions about PDF to image conversion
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
