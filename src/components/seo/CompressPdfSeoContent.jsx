"use client";

import Image from "next/image";
import FaqAccordion from "@/components/FaqAccordion";
import HighRevenueBanner from "@/components/ads/HighRevenueBanner";
import {
  Check,
  Gauge,
  Target,
  ImageIcon,
  Mail,
  Upload,
  Cloud,
  Smartphone,
} from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Gauge,
    title: "Smart compression",
    text: "Reduce PDF file size while keeping text sharp and images readable.",
    color: "text-nb-ink",
    bg: "bg-nb-sky/40",
  },
  {
    icon: Target,
    title: "Target file size",
    text: "Enter an exact target size in MB or KB to match upload or email limits.",
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
  },
  {
    icon: ImageIcon,
    title: "Great for image PDFs",
    text: "Compress scans and image-heavy documents by a large percentage with just a few clicks.",
    color: "text-nb-ink",
    bg: "bg-nb-lemon-soft",
  },
];

const SECTIONS = [
  {
    eyebrow: "Free online PDF compressor",
    heading: "Compress PDF files to make them smaller and easier to share",
    image: "/seo/compress-pdf/compress-pdf-upload.png",
    imageAlt: "Upload a PDF file to compress it online",
    paragraphs: [
      "Large PDF files can be hard to email, upload, or store. ModifyPDF helps you compress PDF documents online quickly, so you can share them without hitting size limits.",
      "You do not need any software. Upload a PDF, choose a compression option, and download a smaller version of your file in seconds.",
    ],
    bullets: [
      "Reduce PDF file size in a few clicks",
      "No installation and no complicated setup",
      "Works for reports, scans, portfolios, and forms",
      "Perfect when a file is too large to email or upload",
    ],
  },
  {
    eyebrow: "Choose the right compression level",
    heading: "Pick a preset or target an exact file size",
    image: "/seo/compress-pdf/compress-pdf-settings.png",
    imageAlt: "Choose compression level or target file size for a PDF",
    paragraphs: [
      "Different documents need different levels of compression. Use a light preset when you want to keep the highest quality, or a stronger preset when the smallest possible file is more important.",
      "If you need to meet a specific limit, use the target size option to set an exact value in MB or KB. This is helpful for job portals, exam portals, government forms, and email attachments.",
    ],
    bullets: [
      "Pick from multiple compression presets",
      "Set an exact target size in MB or KB",
      "Balance quality and file size the way you want",
      "Ideal for strict upload or email limits",
    ],
  },
  {
    eyebrow: "Great results for image-heavy PDFs",
    heading: "Compress scanned documents and image-based PDFs",
    image: "/seo/compress-pdf/compress-pdf-quality.png",
    imageAlt: "Compress a scanned or image-heavy PDF while keeping quality",
    paragraphs: [
      "Scanned PDFs and image-based documents are usually the largest files. ModifyPDF optimizes images inside the PDF to bring the file size down while keeping the content clear and readable.",
      "This is especially useful for scanned contracts, ID copies, resumes with images, product catalogs, and photo-based reports.",
    ],
    bullets: [
      "Compress scans, ID copies, and catalogs",
      "Keep images clear and easy to read",
      "Reduce large files by a significant amount",
      "Get output that is still fully viewable in any PDF reader",
    ],
  },
  {
    eyebrow: "Compress PDFs from any device",
    heading: "Reduce PDF size on desktop and mobile",
    image: "/seo/compress-pdf/compress-pdf-mobile.png",
    imageAlt: "Compress PDF files on desktop and mobile devices",
    paragraphs: [
      "You can compress PDF files from your laptop, desktop, tablet, or phone. The tool is built to work in modern browsers, so you do not need to install any app to reduce PDF size.",
      "This is helpful when you need to shrink a PDF quickly on the go, such as before uploading it to a form or sending it as an email attachment.",
    ],
    bullets: [
      "Works on Windows, Mac, Android, and iPhone",
      "Runs in modern web browsers",
      "No app or plugin required",
      "Handy when you need a smaller PDF right away",
    ],
  },
];

const USE_CASES = [
  {
    icon: Mail,
    label: "Email attachments",
    desc: "Fit PDFs under email size limits",
    color: "text-nb-ink",
    bg: "bg-nb-sky/40",
  },
  {
    icon: Upload,
    label: "Online forms",
    desc: "Meet strict upload size restrictions",
    color: "text-nb-ink",
    bg: "bg-nb-lilac/40",
  },
  {
    icon: Cloud,
    label: "Cloud storage",
    desc: "Save space in Drive, Dropbox, and OneDrive",
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
  },
  {
    icon: Smartphone,
    label: "Mobile sharing",
    desc: "Send smaller PDFs quickly over data",
    color: "text-nb-ink",
    bg: "bg-nb-lemon-soft",
  },
];

const FAQS = [
  {
    q: "How do I compress a PDF online?",
    a: "Upload your PDF, choose a compression preset or a target file size, and download the smaller PDF.",
  },
  {
    q: "How much can I reduce a PDF file size?",
    a: "It depends on the content. PDFs with lots of images can often be reduced by a large percentage, while text-only PDFs usually shrink less.",
  },
  {
    q: "Will compression reduce the quality of my PDF?",
    a: "Lighter compression preserves quality very well. Stronger compression reduces file size more, and images may look slightly softer than the original.",
  },
  {
    q: "What is target file size compression?",
    a: "Instead of choosing a quality level, you enter an exact output size such as 2 MB or 500 KB. The tool adjusts compression to try to match that target.",
  },
  {
    q: "Can I compress a PDF on my phone?",
    a: "Yes. The tool is designed to work in modern mobile browsers, so you can compress PDFs from your phone or tablet.",
  },
  {
    q: "Is the compressed PDF still viewable in normal PDF readers?",
    a: "Yes. The output is a standard PDF that opens in any modern PDF reader on desktop and mobile.",
  },
];

export default function CompressPdfSeoContent() {
  return (
    <div className="mt-12 sm:mt-16 border-t-[3px] border-nb-ink">
      <HighRevenueBanner placement="compress-pdf-seo-content" format="rectangle" />
      {/* Intro */}
      <section className="border-t-[3px] border-nb-ink bg-nb-cream px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="nb-kicker mb-4">
            Online PDF compressor
          </p>

          <h2 className="mx-auto max-w-3xl text-[30px] leading-[1.05] tracking-tight text-nb-ink sm:text-[42px]">
            Compress PDF files without losing readability
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-nb-ink-soft sm:text-lg">
            Reduce PDF file size for easier sharing, faster uploads, and smaller
            email attachments. Use a preset for quick compression or target an
            exact file size in MB or KB.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {HIGHLIGHTS.map(({ icon: Icon, title, text, color, bg }) => (
              <div
                key={title}
                className="border-[3px] border-nb-ink bg-nb-paper p-5 text-left shadow-nb-xs"
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center ${bg} ${color}`}
                >
                  <Icon size={22} aria-hidden="true" />
                </div>

                <h3 className="mb-2 font-bold text-nb-ink">{title}</h3>
                <p className="text-sm leading-6 text-nb-ink-soft">{text}</p>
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
            className={`px-4 py-14 sm:px-6 sm:py-20 lg:px-8 ${ index % 2 === 0 ? "bg-nb-paper" : "bg-nb-cream" }`}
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

                <ul className="mt-6 space-y-3">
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

      {/* Use cases */}
      <section className="border-t-[3px] border-nb-ink bg-nb-cream px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="nb-kicker mb-4">
              Popular use cases
            </p>
            <h2 className="text-2xl font-extrabold text-nb-ink sm:text-3xl">
              When a smaller PDF makes a big difference
            </h2>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 list-none">
            {USE_CASES.map((item) => {
              const Icon = item.icon;

              return (
                <li
                  key={item.label}
                  className="border-[3px] border-nb-ink bg-nb-paper p-5 text-center shadow-nb-xs transition-all hover:-translate-y-1 hover:shadow-nb"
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
      <section className="border-t-[3px] border-nb-ink bg-nb-paper px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <p className="nb-kicker mb-4">
              Questions and answers
            </p>

            <h2 className="text-2xl font-extrabold text-nb-ink sm:text-3xl">
              Frequently asked questions about PDF compression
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
