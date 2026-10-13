import Image from "next/image";
import HighRevenueBanner from "@/components/ads/HighRevenueBanner";
import {
  Check,
  LockKeyhole,
  SlidersHorizontal,
  FileCheck2,
} from "lucide-react";

const highlights = [
  {
    icon: LockKeyhole,
    title: "Private by design",
    text: "Your PDF is processed directly in your browser instead of being uploaded to a remote server.",
  },
  {
    icon: SlidersHorizontal,
    title: "Complete control",
    text: "Choose the watermark text, font, color, size, opacity, rotation, and position.",
  },
  {
    icon: FileCheck2,
    title: "Ready in seconds",
    text: "Preview your watermark on every page before downloading the finished PDF.",
  },
];

const contentSections = [
  {
    eyebrow: "Simple PDF editing",
    heading: "Add a watermark to a PDF online",
    image: "/seo/add-watermark/upload-pdf.png",
    imageAlt: "Upload a PDF document to add a text watermark online",
    paragraphs: [
      "Adding a watermark to a PDF does not require expensive software or a complicated installation. Upload your document and create a professional text watermark directly in your browser.",
      "You can preview the watermark before downloading the final document, making it easy to prepare PDFs for sharing, printing, or online distribution.",
    ],
    bullets: [
      "Upload a PDF using drag and drop or the file selector",
      "Enter your watermark text",
      "Preview the watermark across your PDF pages",
      "Download your watermarked PDF",
    ],
  },
  {
    eyebrow: "Customize your watermark",
    heading: "Control the appearance of every PDF watermark",
    image: "/seo/add-watermark/customize-watermark.png",
    imageAlt: "Customize PDF watermark font color opacity size and position",
    paragraphs: [
      "Every document has different requirements. A subtle watermark may be ideal for business documents, while a large diagonal watermark can help protect presentations, artwork, or preview files.",
      "ModifyPDF gives you the controls needed to create a watermark that matches your document and remains easy to read.",
    ],
    bullets: [
      "Select from multiple font styles",
      "Choose a custom watermark color",
      "Adjust font size and opacity",
      "Rotate the watermark from -90 to 90 degrees",
      "Place the watermark in the top, center, or bottom area",
    ],
  },
  {
    eyebrow: "Protect and organize documents",
    heading: "Use PDF watermarks for copyright, branding, and status labels",
    image: "/seo/add-watermark/protect-pdf.png",
    imageAlt:
      "A watermarked PDF document used for copyright and document protection",
    paragraphs: [
      "A watermark can help identify who created a document, show how it should be used, or communicate its current status. Watermarks are useful for individuals, businesses, educators, and creative professionals.",
      "Add your name, company, website, or a status label such as DRAFT, CONFIDENTIAL, SAMPLE, or FINAL.",
    ],
    bullets: [
      "Protect documents with copyright or ownership text",
      "Mark confidential or internal files",
      "Add company names and brand information",
      "Label draft, sample, and final documents",
    ],
  },
  {
    eyebrow: "Private browser-based processing",
    heading: "Watermark sensitive PDFs without uploading them",
    image: "/seo/add-watermark/private-pdf.png",
    imageAlt:
      "Private browser-based PDF watermarking without uploading documents",
    paragraphs: [
      "Your PDF may contain contracts, reports, invoices, or personal information. The watermarking process runs in your browser, so your original file does not need to be sent to a server.",
      "There is no account creation or complicated setup. Open the tool, select your PDF, add the watermark, and download the result.",
    ],
    bullets: [
      "No account required",
      "No software installation",
      "No server upload needed for processing",
      "Works in modern desktop and mobile browsers",
    ],
  },
];

const faqs = [
  {
    question: "How do I add a watermark to a PDF?",
    answer:
      "Upload your PDF, enter the watermark text, choose the font and color, adjust the size and opacity, select a position, and preview the result. When you are satisfied, apply the watermark and download your PDF.",
  },
  {
    question: "Can I customize the PDF watermark?",
    answer:
      "Yes. You can customize the watermark text, font, color, font size, opacity, rotation, and position on the page.",
  },
  {
    question: "Will the watermark be added to every page?",
    answer: "Yes. The watermark is applied to every page in the uploaded PDF.",
  },
  {
    question: "Is my PDF uploaded to a server?",
    answer:
      "No. The watermarking process runs in your browser. Your PDF is processed locally on your device.",
  },
  {
    question: "Can I watermark a PDF on my phone?",
    answer:
      "Yes. The tool is designed to work in modern mobile browsers as well as desktop browsers.",
  },
  {
    question: "What type of watermark can I add?",
    answer:
      "This tool adds text watermarks. You can use text such as your name, company name, website, DRAFT, CONFIDENTIAL, SAMPLE, or COPYRIGHT.",
  },
];

export default function WatermarkSeoContent() {
  return (
    <div className="mt-16 border-t-[3px] border-nb-ink">
      <HighRevenueBanner placement="watermark-seo-content" format="rectangle" />
      {/* Intro section */}
      <section className="border-t-[3px] border-nb-ink bg-nb-cream px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-nb-coral-deep">
            Free online PDF watermark tool
          </p>

          <h2 className="mx-auto max-w-3xl text-[30px] leading-[1.05] tracking-tight text-nb-ink sm:text-[42px]">
            Add a professional watermark to your PDF in a few clicks
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-nb-ink-soft sm:text-lg">
            Add text watermarks to PDF documents for copyright protection,
            branding, confidentiality, document status, and more. Customize the
            watermark and preview it before downloading.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, title, text }) => (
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

      {/* Alternating image and content sections */}
      {contentSections.map((section, index) => {
        const imageOnRight = index % 2 === 1;

        return (
          <section
            key={section.heading}
            className={`px-4 py-14 sm:px-6 sm:py-20 lg:px-8 ${ index % 2 === 0 ? "bg-nb-paper" : "bg-nb-cream" }`}
          >
            <div
              className={`mx-auto flex max-w-6xl flex-col items-center gap-10 lg:gap-16 ${ imageOnRight ? "lg:flex-row-reverse" : "lg:flex-row" }`}
            >
              {/* Image with browser-style frame */}
              {/* Image */}
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-[16/9] overflow-hidden border-2 border-nb-ink bg-nb-cream shadow-nb">
                  <Image
                    src={section.image}
                    alt={section.imageAlt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain"
                  />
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

      {/* FAQ section */}
      <section className="border-t-[3px] border-nb-ink bg-nb-paper px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <p className="nb-kicker mb-4">
              Questions and answers
            </p>

            <h2 className="text-2xl font-extrabold text-nb-ink sm:text-3xl">
              Frequently asked questions about PDF watermarks
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group border-[3px] border-nb-ink bg-nb-cream shadow-nb-xs open:bg-nb-lemon-soft open:shadow-nb"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold text-nb-ink marker:hidden">
                  <span>{faq.question}</span>

                  <span className="flex h-7 w-7 shrink-0 items-center justify-center border-2 border-nb-ink bg-nb-paper transition-transform group-open:rotate-45">
                    <span className="text-xl font-normal leading-none">+</span>
                  </span>
                </summary>

                <div className="border-t-[3px] border-nb-ink bg-nb-paper px-5 py-4 text-sm leading-7 text-nb-ink-soft sm:text-base">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </div>
  );
}
