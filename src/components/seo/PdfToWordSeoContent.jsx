"use client";

import Image from "next/image";
import FaqAccordion from "@/components/FaqAccordion";
import HighRevenueBanner from "@/components/ads/HighRevenueBanner";
import {
  Check,
  Shield,
  Zap,
  Smartphone,
  UploadCloud,
  FileText,
  Layers,
  Image as ImageIcon,
} from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Shield,
    title: "Private by design",
    text: "Files are processed directly in your browser. Nothing is uploaded to a server.",
  },
  {
    icon: Zap,
    title: "Fast conversion",
    text: "No queues, no long waits. Get your editable Word file quickly.",
  },
  {
    icon: Smartphone,
    title: "Works on mobile",
    text: "Convert PDF to Word on iPhone, Android, tablet, or desktop — no app needed.",
  },
];

const SECTIONS = [
  {
    eyebrow: "Free PDF to Word converter",
    heading: "Convert PDF documents to editable Word files",
    image: "/seo/pdf-to-word/upload-pdf.png",
    imageAlt: "Upload a PDF file to convert it into an editable Word document",
    paragraphs: [
      "ModifyPDF makes it simple to turn a PDF into a Word (.docx) file. Whether you need to edit a contract, update a report, or reuse text from a scanned document, our converter gives you a clean editable output ready for Microsoft Word, Google Docs, or LibreOffice.",
      "You don't need to install extra software or sign up for an account. Upload your PDF, choose the mode that fits your document, and download the Word version in seconds.",
    ],
    bullets: [
      "Upload PDF files up to 50 MB",
      "No installation and no signup required",
      "Compatible with Microsoft Word, Google Docs, LibreOffice",
      "Works on desktop, tablet, and mobile browsers",
    ],
  },
  {
    eyebrow: "Choose the right conversion mode",
    heading: "Plain text, formatted content, or image-preserved layout",
    image: "/seo/pdf-to-word/conversion-modes.png",
    imageAlt:
      "Three PDF to Word conversion modes: plain text, formatted, and image-preserved",
    paragraphs: [
      "Different PDFs need different conversion strategies. A simple report may only need clean text extraction, while a scanned document benefits from an image-preserved layout that keeps the original appearance intact.",
      "ModifyPDF offers three modes so you always get the best output for your file type without needing to guess.",
    ],
    bullets: [
      "Plain Text — fastest option for copying content",
      "Formatted — preserves headings, styles, and structure",
      "Image + Text — keeps visual layout for scanned PDFs",
      "Switch modes instantly before converting",
    ],
  },
  {
    eyebrow: "Edit and reuse your content",
    heading: "Turn locked PDFs into fully editable Word documents",
    image: "/seo/pdf-to-word/edit-word.png",
    imageAlt: "Editing a converted Word document with headings and styles",
    paragraphs: [
      "Once your PDF is converted to Word, you can rewrite paragraphs, fix typos, update tables, reformat headings, and add new content just like any other document. This saves hours compared to retyping content manually.",
      "Great for updating outdated documents, revising school assignments, editing contracts, or repurposing existing PDFs for a new project.",
    ],
    bullets: [
      "Edit text, headings, and formatting freely",
      "Update reports, contracts, and study material",
      "Copy content into other documents easily",
      "Save output as .docx for full compatibility",
    ],
  },
  {
    eyebrow: "Secure browser-based conversion",
    heading: "Convert sensitive PDFs without uploading them",
    image: "/seo/pdf-to-word/private-conversion.png",
    imageAlt:
      "Secure browser-based PDF to Word conversion with no server upload",
    paragraphs: [
      "Documents often contain private data — contracts, personal records, invoices, or work reports. With ModifyPDF, conversion happens directly in your browser using local processing, so your file never has to be uploaded to a server.",
      "This makes it a safer option for sensitive content compared to traditional online converters that store or process files remotely.",
    ],
    bullets: [
      "Local, browser-based processing",
      "No server upload for your PDF content",
      "No account creation required",
      "Safe for confidential documents",
    ],
  },
];

const MODE_CARDS = [
  {
    icon: FileText,
    title: "Plain Text",
    desc: "Extract just the text content — fastest option for copying and reusing content.",
    color: "text-nb-ink",
    bg: "bg-nb-sky/40",
  },
  {
    icon: Layers,
    title: "Formatted",
    desc: "Preserve headings, bold, italic, and layout structure for standard documents.",
    color: "text-nb-ink",
    bg: "bg-nb-lilac/40",
  },
  {
    icon: ImageIcon,
    title: "Image + Text",
    desc: "Keep the visual layout intact — ideal for scanned or complex-layout PDFs.",
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
  },
];

const HOW_STEPS = [
  {
    step: "1",
    title: "Upload PDF",
    desc: "Drag and drop or browse for your file.",
    icon: UploadCloud,
  },
  {
    step: "2",
    title: "Pick a mode",
    desc: "Choose plain text, formatted, or image + text.",
    icon: Layers,
  },
  {
    step: "3",
    title: "Download DOCX",
    desc: "Get your editable Word file instantly.",
    icon: FileText,
  },
];

const FAQS = [
  {
    q: "Is this PDF to Word converter really free?",
    a: "Yes. Our PDF to Word converter is completely free with no hidden charges, no signup, and no file limits.",
  },
  {
    q: "Is my PDF file secure?",
    a: "Absolutely. Files are processed locally in your browser. We do not upload or store your documents on any server.",
  },
  {
    q: "Can I convert scanned PDFs to Word?",
    a: "Yes. Use the Image + Text mode for the best results with scanned or image-based PDF documents.",
  },
  {
    q: "What is the maximum file size allowed?",
    a: "You can convert PDF files up to 50 MB. Since processing happens locally, speed depends on your device.",
  },
  {
    q: "Will the formatting be preserved?",
    a: "Yes. The Formatted mode preserves headings, fonts, bold and italic text, and layout structure wherever possible.",
  },
  {
    q: "Can I open the converted Word file in Google Docs?",
    a: "Yes. The output .docx file works in Microsoft Word, Google Docs, LibreOffice, WPS Office, and other compatible editors.",
  },
];

export default function PdfToWordSeoContent() {
  return (
    <div className="mt-12 sm:mt-16 border-t-[3px] border-nb-ink">
      <HighRevenueBanner placement="pdf-to-word-seo-content" format="rectangle" />
      {/* Intro */}
      <section className="border-t-[3px] border-nb-ink bg-nb-cream px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="nb-kicker mb-4">
            Free PDF to Word converter
          </p>

          <h2 className="mx-auto max-w-3xl text-[30px] leading-[1.05] tracking-tight text-nb-ink sm:text-[42px]">
            Convert PDF to Word online without losing content
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-nb-ink-soft sm:text-lg">
            Turn any PDF into an editable Word document quickly. Choose the
            conversion mode that fits your file, keep formatting intact, and
            download a ready-to-edit .docx.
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
            How to convert a PDF to Word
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

      {/* Alternating image / content sections */}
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

      {/* Modes explainer */}
      <section className="border-t-[3px] border-nb-ink bg-nb-cream px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="nb-kicker mb-4">
              Conversion modes
            </p>
            <h2 className="text-2xl font-extrabold text-nb-ink sm:text-3xl">
              Pick the best mode for your PDF
            </h2>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3 list-none">
            {MODE_CARDS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className="border-[3px] border-nb-ink bg-nb-paper p-5 shadow-nb-xs transition-all hover:-translate-y-1 hover:shadow-nb"
                >
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center ${item.bg} ${item.color}`}
                  >
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 font-display text-lg leading-tight tracking-tight text-nb-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-6 text-nb-ink-soft">{item.desc}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t-[3px] border-nb-ink bg-nb-paper px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <p className="nb-kicker mb-4">
              Questions and answers
            </p>
            <h2 className="text-2xl font-extrabold text-nb-ink sm:text-3xl">
              Frequently asked questions about PDF to Word conversion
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
