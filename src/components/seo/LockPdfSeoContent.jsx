"use client";

import Image from "next/image";
import FaqAccordion from "@/components/FaqAccordion";
import HighRevenueBanner from "@/components/ads/HighRevenueBanner";
import {
  Check,
  Shield,
  FileKey,
  Lock,
  UploadCloud,
  Download,
  Briefcase,
  FileSignature,
  UserCheck,
  Building2,
} from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Shield,
    title: "Strong encryption",
    text: "Locks your PDF with a password so it cannot be opened without permission.",
  },
  {
    icon: FileKey,
    title: "Restrict actions",
    text: "Prevent copying, editing, or printing your document by unauthorized users.",
  },
  {
    icon: Lock,
    title: "Private processing",
    text: "Your file is processed in your browser and never stored or shared.",
  },
];

const SECTIONS = [
  {
    eyebrow: "Free online PDF password protection",
    heading: "Lock a PDF with a password in seconds",
    image: "/seo/lock-pdf/upload-pdf.png",
    imageAlt: "Upload a PDF to protect it with a password",
    paragraphs: [
      "Password-protecting a PDF is one of the fastest ways to keep private information safe. Whether it's a contract, invoice, offer letter, or personal document, adding a password ensures that only people with the correct password can open it.",
      "ModifyPDF lets you lock any PDF right from your browser — no signup, no software installation, and no waiting on server queues.",
    ],
    bullets: [
      "Upload PDFs up to 100 MB",
      "Choose your own password",
      "Locked instantly and ready to download",
      "Works on desktop, tablet, and mobile browsers",
    ],
  },
  {
    eyebrow: "Control what others can do",
    heading: "Prevent copying, editing, and printing",
    image: "/seo/lock-pdf/restrict-permissions.png",
    imageAlt:
      "Restrict PDF permissions to prevent editing copying and printing",
    paragraphs: [
      "A locked PDF is more than just password-protected. You can also restrict what someone is allowed to do with the file even after they open it — such as blocking copy, edit, or print actions.",
      "This is useful for contracts, exams, reports, and any document where the content should stay exactly as delivered.",
    ],
    bullets: [
      "Block copying of text and images",
      "Prevent unauthorized editing",
      "Restrict printing where required",
      "Keep your document intact for viewers",
    ],
  },
  {
    eyebrow: "Perfect for sensitive documents",
    heading: "Protect contracts, invoices, and personal files",
    image: "/seo/lock-pdf/protect-documents.jpg",
    imageAlt:
      "Password-protected PDF documents for contracts and personal files",
    paragraphs: [
      "Documents often contain private information — bank details, business terms, medical records, legal papers, or client data. Sending them unprotected over email or messaging apps puts that information at risk.",
      "By adding a password, you make sure that only the intended recipient can open the file, even if the document is forwarded, downloaded, or intercepted.",
    ],
    bullets: [
      "Contracts, NDAs, and legal papers",
      "Invoices, receipts, and financial statements",
      "Medical and personal records",
      "HR documents like offer letters and payslips",
    ],
  },
  {
    eyebrow: "Private and secure",
    heading: "Your PDF never leaves your device",
    image: "/seo/lock-pdf/private-processing.png",
    imageAlt: "Private browser-based PDF password protection without upload",
    paragraphs: [
      "Encryption happens directly in your browser using local processing. The tool does not upload the original PDF to a server, which makes it a safer option for sensitive files compared to traditional online tools.",
      "There is no account required and no watermark added. Just upload, set your password, and download the locked PDF.",
    ],
    bullets: [
      "Browser-based processing",
      "No account or signup required",
      "No watermarks added",
      "Safe for confidential documents",
    ],
  },
];

const HOW_STEPS = [
  {
    step: "1",
    title: "Upload PDF",
    desc: "Drag and drop or browse for the PDF you want to lock.",
    icon: UploadCloud,
  },
  {
    step: "2",
    title: "Set a password",
    desc: "Enter a strong password to encrypt the document.",
    icon: Lock,
  },
  {
    step: "3",
    title: "Download PDF",
    desc: "Get your protected PDF instantly and share it safely.",
    icon: Download,
  },
];

const USE_CASES = [
  {
    icon: Briefcase,
    label: "Business contracts",
    desc: "Protect agreements, NDAs, and proposals before sending",
    color: "text-nb-ink",
    bg: "bg-nb-sky/40",
  },
  {
    icon: FileSignature,
    label: "Legal documents",
    desc: "Keep legal papers safe when sharing with clients",
    color: "text-nb-ink",
    bg: "bg-nb-lilac/40",
  },
  {
    icon: UserCheck,
    label: "Personal files",
    desc: "Protect IDs, medical records, and personal reports",
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
  },
  {
    icon: Building2,
    label: "HR documents",
    desc: "Secure offer letters, payslips, and internal reports",
    color: "text-nb-ink",
    bg: "bg-nb-lemon-soft",
  },
];

const PASSWORD_TIPS = [
  "Use at least 8 to 12 characters",
  "Mix uppercase, lowercase, numbers, and symbols",
  "Avoid names, birthdays, or common words",
  "Do not reuse passwords across other accounts",
  "Store the password in a secure password manager",
];

const FAQS = [
  {
    q: "How secure is the password protection?",
    a: "We use standard strong encryption. Once locked, the PDF cannot be opened, printed, or modified without the correct password.",
  },
  {
    q: "Can I recover a forgotten password?",
    a: "No. The password is cryptographically embedded into the file. If you forget it, the file cannot be recovered, so please keep your password safe.",
  },
  {
    q: "Is my document uploaded to a server?",
    a: "Your file is processed in your browser and is never stored or shared.",
  },
  {
    q: "Can I use this tool on my smartphone?",
    a: "Yes. ModifyPDF is fully optimized for iOS and Android, so you can lock PDFs directly from your mobile browser.",
  },
  {
    q: "Is there a file size limit?",
    a: "You can securely lock PDF files up to 100 MB for free.",
  },
  {
    q: "Can I unlock the PDF later?",
    a: "Yes. If you know the password, you can remove protection using an unlock tool. Without the password, the PDF cannot be unlocked.",
  },
];

export default function LockPdfSeoContent() {
  return (
    <div className="mt-12 sm:mt-16 border-t-[3px] border-nb-ink">
      <HighRevenueBanner placement="lock-pdf-seo-content" format="rectangle" />
      {/* Intro */}
      <section className="border-t-[3px] border-nb-ink bg-nb-cream px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="nb-kicker mb-4">
            Free online PDF password protection
          </p>

          <h2 className="mx-auto max-w-3xl text-[30px] leading-[1.05] tracking-tight text-nb-ink sm:text-[42px]">
            Lock your PDF with a password in a few clicks
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-nb-ink-soft sm:text-lg">
            Protect sensitive PDFs from unauthorized access. Add a password,
            restrict copying and printing, and share your files with confidence.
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
            How to password-protect a PDF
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

      {/* Password tips */}
      <section className="border-t-[3px] border-nb-ink bg-nb-cream px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <p className="nb-kicker mb-4">
              Best practices
            </p>
            <h2 className="text-2xl font-extrabold text-nb-ink sm:text-3xl">
              Tips for choosing a strong PDF password
            </h2>
          </div>

          <div className="border-[3px] border-nb-ink bg-nb-paper p-6 shadow-nb sm:p-8">
            <ul className="space-y-4">
              {PASSWORD_TIPS.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-3 text-sm leading-6 text-nb-ink-soft sm:text-base"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border-2 border-nb-ink bg-nb-coral text-nb-ink">
                    <Check size={14} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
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
              Where PDF password protection helps most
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
              Frequently asked questions about locking PDFs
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
