"use client";

import Image from "next/image";
import FaqAccordion from "@/components/FaqAccordion";
import HighRevenueBanner from "@/components/ads/HighRevenueBanner";
import {
  Check,
  RotateCw,
  MousePointerClick,
  ShieldCheck,
  UploadCloud,
  Download,
  Scan,
  FileText,
  Printer,
  Layout,
} from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: RotateCw,
    title: "Per-page control",
    text: "Rotate individual pages independently — no need to flip the whole document.",
  },
  {
    icon: MousePointerClick,
    title: "Visual page preview",
    text: "See a live thumbnail of every page as you rotate. What you see is what you get.",
  },
  {
    icon: ShieldCheck,
    title: "Private processing",
    text: "Files are deleted immediately after processing. Never stored or shared.",
  },
];

const SECTIONS = [
  {
    eyebrow: "Free online PDF rotator",
    heading: "Rotate a PDF page or the whole document in seconds",
    image: "/seo/rotate-pdf/upload-pdf.png",
    imageAlt: "Upload a PDF file to rotate its pages online",
    paragraphs: [
      "Upside-down scans, sideways contracts, and mixed-orientation PDFs are common problems. ModifyPDF makes it simple to correct them without downloading extra software.",
      "Upload your PDF, see every page as a thumbnail, rotate what you need, and download the corrected PDF instantly. Everything stays sharp because rotation does not re-encode your content.",
    ],
    bullets: [
      "Works with any PDF document",
      "Rotate one page, several pages, or all pages",
      "No installation and no signup required",
      "Runs in modern desktop and mobile browsers",
    ],
  },
  {
    eyebrow: "Rotate exactly what you need",
    heading: "Choose specific pages instead of the whole document",
    image: "/seo/rotate-pdf/per-page-rotation.png",
    imageAlt: "Rotate specific PDF pages independently using thumbnails",
    paragraphs: [
      "Documents often mix portrait and landscape pages. With ModifyPDF you can rotate each page independently — some 90 degrees, others 180, and leave the rest untouched.",
      "This is perfect for mixed scans, reports with charts, and multi-source PDFs that were merged together.",
    ],
    bullets: [
      "Rotate any single page 90°, 180°, or 270°",
      "Mix and match rotations across the same PDF",
      "See page numbers and thumbnails while working",
      "Undo simply by clicking rotate again",
    ],
  },
  {
    eyebrow: "Rotate everything at once",
    heading: "Fix an entire PDF with one click",
    image: "/seo/rotate-pdf/rotate-all-pages.png",
    imageAlt: "Rotate all PDF pages at once using All Left or All Right",
    paragraphs: [
      "If every page was scanned or exported the wrong way, you don't need to click each one. Use the All Left or All Right buttons to rotate the entire document at once.",
      "This is ideal for scanned books, forms, receipts, or full PDF exports that came out sideways.",
    ],
    bullets: [
      "One-click rotation for the whole PDF",
      "Great for full scanned documents",
      "Combine with per-page rotation if needed",
      "Applies uniformly to every page",
    ],
  },
  {
    eyebrow: "No quality loss",
    heading: "Rotation without re-encoding your PDF",
    image: "/seo/rotate-pdf/quality-preserved.png",
    imageAlt: "PDF rotation with no quality loss and no re-encoding",
    paragraphs: [
      "PDF rotation is a metadata operation. The actual content of the PDF is not re-encoded or compressed, so the visual quality of text, images, and diagrams stays identical to the original.",
      "You get the same crisp file you uploaded — just with the correct orientation for reading, printing, or sharing.",
    ],
    bullets: [
      "No re-encoding or compression",
      "Text and images remain crisp",
      "File size stays close to the original",
      "Perfect for print-ready documents",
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
    title: "Rotate pages",
    desc: "Rotate individual pages or use All Left / All Right.",
    icon: RotateCw,
  },
  {
    step: "3",
    title: "Download PDF",
    desc: "Get the corrected PDF instantly with no quality loss.",
    icon: Download,
  },
];

const USE_CASES = [
  {
    icon: Scan,
    label: "Scanned documents",
    desc: "Fix upside-down or sideways scans in seconds",
    color: "text-nb-ink",
    bg: "bg-nb-sky/40",
  },
  {
    icon: FileText,
    label: "Contracts and reports",
    desc: "Correct orientation on mixed-source PDFs",
    color: "text-nb-ink",
    bg: "bg-nb-lilac/40",
  },
  {
    icon: Printer,
    label: "Print preparation",
    desc: "Rotate pages before sending to a printer",
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
  },
  {
    icon: Layout,
    label: "Presentations",
    desc: "Fix slide orientation before sharing PDFs",
    color: "text-nb-ink",
    bg: "bg-nb-lemon-soft",
  },
];

const ROTATION_ANGLES = [
  {
    angle: 0,
    label: "0°",
    desc: "Original",
    color: "text-nb-ink-soft",
    bg: "bg-nb-cream",
    border: "border-nb-ink",
  },
  {
    angle: 90,
    label: "90°",
    desc: "Quarter turn right",
    color: "text-nb-ink",
    bg: "bg-nb-sky/40",
    border: "border-nb-ink",
  },
  {
    angle: 180,
    label: "180°",
    desc: "Upside down",
    color: "text-nb-ink",
    bg: "bg-nb-lilac/40",
    border: "border-nb-ink",
  },
  {
    angle: 270,
    label: "270°",
    desc: "Quarter turn left",
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
    border: "border-nb-ink",
  },
];

const FAQS = [
  {
    q: "Can I rotate only specific pages?",
    a: "Yes. Use the left and right rotate buttons on each page card to rotate individual pages. You can rotate some pages 90 degrees, others 180 degrees, and leave the rest untouched.",
  },
  {
    q: "What rotation angles are supported?",
    a: "You can rotate pages by 90, 180, or 270 degrees in either direction. Click the rotate button again to cycle through the angles.",
  },
  {
    q: "Will rotating a PDF reduce its quality?",
    a: "No. Rotation is a metadata operation — the actual content of the PDF is not re-encoded or compressed. Quality is fully preserved.",
  },
  {
    q: "Can I rotate all pages at once?",
    a: "Yes. Use the All Left or All Right buttons to apply the same rotation to every page in the PDF at the same time.",
  },
  {
    q: "Is there a page limit for rotation?",
    a: "There is no page limit. You can rotate any number of pages in PDFs up to 100 MB in size.",
  },
  {
    q: "Can I rotate a PDF on my phone?",
    a: "Yes. The tool works in modern mobile browsers as well as on desktop.",
  },
];

export default function RotatePdfSeoContent() {
  return (
    <div className="mt-12 sm:mt-16 border-t-[3px] border-nb-ink">
      <HighRevenueBanner placement="rotate-pdf-seo-content" format="rectangle" />
      {/* Intro */}
      <section className="border-t-[3px] border-nb-ink bg-nb-cream px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="nb-kicker mb-4">
            Free online PDF rotator
          </p>

          <h2 className="mx-auto max-w-3xl text-[30px] leading-[1.05] tracking-tight text-nb-ink sm:text-[42px]">
            Rotate PDF pages the fast, visual way
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-nb-ink-soft sm:text-lg">
            Fix upside-down scans, sideways pages, and mixed-orientation PDFs.
            Rotate one page or the whole document — no quality loss, no signup.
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
            How to rotate a PDF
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

      {/* Rotation angles */}
      <section className="border-t-[3px] border-nb-ink bg-nb-cream px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <p className="nb-kicker mb-4">
              Rotation options
            </p>
            <h2 className="text-2xl font-extrabold text-nb-ink sm:text-3xl">
              Supported rotation angles
            </h2>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4 list-none">
            {ROTATION_ANGLES.map((item) => (
              <li
                key={item.angle}
                className={`bg-nb-paper border-2 ${item.border} shadow-nb-sm p-5 text-center`}
              >
                <div
                  className={`w-14 h-20 mx-auto mb-4 ${item.bg} border-2 ${item.border} flex items-center justify-center transition-transform`}
                  style={{ transform: `rotate(${item.angle}deg)` }}
                  aria-hidden="true"
                >
                  <div className="flex flex-col gap-1.5 w-8">
                    <div className={`h-1.5 bg-current ${item.color}`} />
                    <div className={`h-1.5 bg-current ${item.color} w-5`} />
                    <div className={`h-1.5 bg-current ${item.color}`} />
                  </div>
                </div>
                <p className={`font-bold text-xl ${item.color}`}>
                  {item.label}
                </p>
                <p className="text-sm font-medium text-nb-ink-soft/75 mt-1">
                  {item.desc}
                </p>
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
              When to rotate a PDF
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
              Frequently asked questions about rotating PDFs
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
