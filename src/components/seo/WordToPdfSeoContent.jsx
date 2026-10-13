import Image from "next/image";
import HighRevenueBanner from "@/components/ads/HighRevenueBanner";
import {
  Check,
  Zap,
  ShieldCheck,
  Smartphone,
  FileCheck2,
  UploadCloud,
  RefreshCw,
  Download,
} from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: FileCheck2,
    title: "Formatting preserved",
    text: "Tables, fonts, images, headers, footers, and layouts stay exactly as in your Word file.",
  },
  {
    icon: Zap,
    title: "Instant conversion",
    text: "Convert .doc and .docx files to PDF in seconds with a smooth, distraction-free flow.",
  },
  {
    icon: ShieldCheck,
    title: "Secure processing",
    text: "Files processed over HTTPS and deleted immediately after conversion. Never stored.",
  },
];

const SECTIONS = [
  {
    eyebrow: "Coming soon to ModifyPDF",
    heading: "Convert Word documents to PDF the easy way",
    image: "/seo/word-to-pdf/upload-word.webp",
    imageAlt: "Upload a Word document to convert to PDF",
    paragraphs: [
      "Word to PDF conversion is one of the most common tasks in offices, schools, and freelance work. A PDF version of your document looks the same on every device, prevents accidental edits, and is accepted by almost every platform, portal, and printer.",
      "ModifyPDF's upcoming Word to PDF tool is designed to make this workflow effortless. Upload a .doc or .docx file, convert it to a clean PDF, and download it in seconds. No signup, no watermark, no installation.",
    ],
    bullets: [
      "Supports both .doc and .docx files",
      "No signup or software installation required",
      "Free to use with no watermarks",
      "Works on desktop, tablet, and mobile browsers",
    ],
  },
  {
    eyebrow: "Layout stays intact",
    heading: "Keep your fonts, tables, images, and page structure",
    image: "/seo/word-to-pdf/preserve-formatting.jpg",
    imageAlt: "PDF output preserving Word document tables images and fonts",
    paragraphs: [
      "Nothing is more frustrating than converting a document only to find broken tables, shifted images, or replaced fonts. Our converter is being built to preserve your Word file's layout as closely as possible.",
      "Whether you are exporting a resume, project report, invoice, contract, or study material, the output PDF is designed to look exactly like your original.",
    ],
    bullets: [
      "Fonts, headings, and paragraphs preserved",
      "Tables, bullet lists, and numbering stay intact",
      "Images, charts, and diagrams keep positioning",
      "Headers, footers, and page margins retained",
    ],
  },
  {
    eyebrow: "Why choose PDF",
    heading: "Send documents that look right everywhere",
    image: "/seo/word-to-pdf/pdf-benefits.jpg",
    imageAlt: "PDF files opened consistently across desktop and mobile devices",
    paragraphs: [
      "PDF is the global standard for sharing documents. Unlike Word files, a PDF looks identical whether it is opened on Windows, Mac, iPhone, Android, or in a browser. That consistency matters for job applications, submissions, contracts, and formal communications.",
      "PDFs are also harder to accidentally edit, which is why colleges, government portals, and companies usually require them for uploads and submissions.",
    ],
    bullets: [
      "Perfect for resumes, contracts, and assignments",
      "Accepted by government and college portals",
      "Prevents accidental editing of your content",
      "Easier to email, print, and archive",
    ],
  },
  {
    eyebrow: "Private and secure",
    heading: "Your Word documents stay protected during conversion",
    image: "/seo/word-to-pdf/secure-conversion.jpg",
    imageAlt:
      "Secure Word to PDF conversion with encrypted transfer and instant file deletion",
    paragraphs: [
      "Word documents often contain personal or sensitive content — contracts, invoices, offer letters, financial data, or private reports. ModifyPDF's Word to PDF tool is being built with security in mind.",
      "Uploads happen over HTTPS, and files are deleted from our system immediately after conversion. We never read, share, or store your documents.",
    ],
    bullets: [
      "Encrypted upload over HTTPS",
      "Files deleted right after conversion",
      "No account required to use",
      "Safe for sensitive documents",
    ],
  },
];

const HOW_STEPS = [
  {
    step: "1",
    title: "Upload your Word file",
    desc: "Drag and drop a .doc or .docx file, or browse from your device.",
    icon: UploadCloud,
  },
  {
    step: "2",
    title: "Convert to PDF",
    desc: "Our engine converts your document while preserving formatting.",
    icon: RefreshCw,
  },
  {
    step: "3",
    title: "Download your PDF",
    desc: "Get your finished PDF instantly. Original file is auto-deleted.",
    icon: Download,
  },
];

const USE_CASES = [
  {
    title: "Resumes and cover letters",
    desc: "Send job applications in the format employers expect.",
  },
  {
    title: "College and school submissions",
    desc: "Submit assignments and projects that keep formatting intact.",
  },
  {
    title: "Contracts and agreements",
    desc: "Share business documents that cannot be accidentally edited.",
  },
  {
    title: "Invoices and reports",
    desc: "Deliver clean, professional PDFs to clients and teams.",
  },
];

const FAQS = [
  {
    q: "What Word formats will be supported?",
    a: "The tool will support both .doc (older Word format) and .docx (modern Word format) files.",
  },
  {
    q: "Will my formatting be preserved?",
    a: "Yes. Tables, images, fonts, headers, footers, margins, and layout will be preserved as closely as possible.",
  },
  {
    q: "Will there be a file size limit?",
    a: "The tool is planned to support Word files up to 100 MB. Large files may take a few extra seconds to process.",
  },
  {
    q: "Is this tool really free?",
    a: "Yes. It will be completely free with no signup and no watermarks on the converted PDF.",
  },
  {
    q: "Are my documents safe during conversion?",
    a: "Yes. Files will be uploaded over HTTPS and deleted immediately after conversion. We never read or store your documents.",
  },
  {
    q: "Will batch conversion be supported?",
    a: "Batch conversion is planned as a future update. At launch, you will be able to convert one Word file at a time.",
  },
];

export default function WordToPdfSeoContent() {
  return (
    <div className="mt-12 sm:mt-16 border-t-[3px] border-nb-ink">
      <HighRevenueBanner placement="word-to-pdf-seo-content" format="rectangle" />
      {/* Intro */}
      <section className="border-t-[3px] border-nb-ink bg-nb-cream px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="nb-kicker mb-4">
            Free online Word to PDF converter — coming soon
          </p>

          <h2 className="mx-auto max-w-3xl text-[30px] leading-[1.05] tracking-tight text-nb-ink sm:text-[42px]">
            Turn .doc and .docx into clean, shareable PDF files
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-nb-ink-soft sm:text-lg">
            Convert Word documents to PDF quickly, without losing formatting. No
            signup, no watermarks, and no software installation required.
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
            How Word to PDF conversion works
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

      {/* Use cases */}
      <section className="border-t-[3px] border-nb-ink bg-nb-cream px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="nb-kicker mb-4">
              Popular use cases
            </p>
            <h2 className="text-2xl font-extrabold text-nb-ink sm:text-3xl">
              What Word to PDF conversion is used for
            </h2>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 list-none">
            {USE_CASES.map((item) => (
              <li
                key={item.title}
                className="border-[3px] border-nb-ink bg-nb-paper p-5 shadow-nb-xs transition-all hover:-translate-y-1 hover:shadow-nb"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center border-2 border-nb-ink bg-nb-coral text-nb-ink">
                  <FileCheck2 size={22} aria-hidden="true" />
                </div>
                <h3 className="mb-2 font-bold text-nb-ink">{item.title}</h3>
                <p className="text-sm leading-6 text-nb-ink-soft">{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Compatibility strip */}
      <section className="border-t-[3px] border-nb-ink bg-nb-paper px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="nb-chip nb-sticker mb-4">
            <Smartphone size={16} aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Works on any device
            </span>
          </div>

          <h2 className="text-2xl font-extrabold text-nb-ink sm:text-3xl mb-3">
            Convert Word to PDF from desktop or phone
          </h2>

          <p className="text-base leading-7 text-nb-ink-soft sm:text-lg mx-auto max-w-2xl">
            No installation. No app download. The Word to PDF tool will run in
            any modern browser on Windows, Mac, iPhone, and Android.
          </p>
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
              Frequently asked questions about Word to PDF
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => (
              <details
                key={faq.q}
                open={index === 0}
                className="group border-[3px] border-nb-ink bg-nb-paper shadow-nb-xs open:bg-nb-lemon-soft open:shadow-nb"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold text-nb-ink marker:hidden">
                  <span>{faq.q}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center border-2 border-nb-ink bg-nb-paper transition-transform group-open:rotate-45">
                    <span className="text-xl font-normal leading-none">+</span>
                  </span>
                </summary>
                <div className="border-t-[3px] border-nb-ink bg-nb-cream px-5 py-4 text-sm leading-7 text-nb-ink-soft sm:text-base">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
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
