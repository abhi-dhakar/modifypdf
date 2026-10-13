"use client";

import Image from "next/image";
import FaqAccordion from "@/components/FaqAccordion";
import HighRevenueBanner from "@/components/ads/HighRevenueBanner";
import {
  Check,
  Unlock,
  Shield,
  FileCheck,
  UploadCloud,
  Download,
  Printer,
  Copy,
  Pencil,
  Smartphone,
} from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Unlock,
    title: "Removes password protection",
    text: "Enter the current password once and get a clean, unlocked PDF ready to use.",
  },
  {
    icon: FileCheck,
    title: "Removes owner restrictions",
    text: "Permanently removes print, copy, and edit restrictions from the document.",
  },
  {
    icon: Shield,
    title: "Private processing",
    text: "Your file is processed in your browser. Files and passwords are not stored.",
  },
];

const SECTIONS = [
  {
    eyebrow: "Free online PDF unlocker",
    heading: "Remove password protection from your PDF",
    image: "/seo/unlock-pdf/upload-pdf.png",
    imageAlt: "Upload a password-protected PDF to remove its protection",
    paragraphs: [
      "Password-protected PDFs are great for security, but they can also be inconvenient when you need to open the document often, print it, or share it with people who already have permission to view it.",
      "ModifyPDF makes it easy to unlock a PDF you legitimately own. Upload the file, enter the password you already know, and download an unrestricted PDF instantly.",
    ],
    bullets: [
      "Upload PDFs up to 100 MB",
      "Enter the password once",
      "Download an unlocked, ready-to-use PDF",
      "No signup, no software installation",
    ],
  },
  {
    eyebrow: "Password required",
    heading: "You must know the current password",
    image: "/seo/unlock-pdf/password-required.png",
    imageAlt: "PDF unlock tool requires the current password for security",
    paragraphs: [
      "To protect user privacy and prevent misuse, the tool only unlocks PDFs when you provide the correct password. If you do not know the password, the file cannot be unlocked.",
      "This ensures that only the rightful owner of the PDF can remove protection — not a stranger who happened to find the file.",
    ],
    bullets: [
      "Only unlocks PDFs when the password is correct",
      "No password cracking or bypassing",
      "Password is used once and never stored",
      "Safe for personal and business documents",
    ],
  },
  {
    eyebrow: "Removes all restrictions",
    heading: "Restore printing, copying, and editing",
    image: "/seo/unlock-pdf/remove-restrictions.png",
    imageAlt: "Removed PDF restrictions allowing print copy and edit",
    paragraphs: [
      "Many PDFs come with owner restrictions that prevent common actions such as printing, copying text, or editing content. Once you unlock the PDF with the correct password, all of these restrictions are removed.",
      "The result is a clean, standard PDF that behaves like any regular document you can freely work with.",
    ],
    bullets: [
      "Enable printing on restricted documents",
      "Allow copying of text and images",
      "Remove edit and modification blocks",
      "Get a normal, standard PDF file",
    ],
  },
  {
    eyebrow: "Secure browser-based unlocking",
    heading: "Your PDF and password stay on your device",
    image: "/seo/unlock-pdf/private-processing.png",
    imageAlt: "Browser-based PDF unlocking without upload for maximum privacy",
    paragraphs: [
      "The unlock process runs directly in your browser. Your PDF and your password are not uploaded to a server, which makes this tool safer for sensitive documents than typical online converters.",
      "There is no account required and no watermark added to your final PDF. Just upload, enter the password, and download.",
    ],
    bullets: [
      "Runs in your browser",
      "Files and passwords are not stored",
      "No account or signup required",
      "Safe for personal, financial, and legal documents",
    ],
  },
];

const HOW_STEPS = [
  {
    step: "1",
    title: "Upload PDF",
    desc: "Drag and drop the protected PDF or browse for it.",
    icon: UploadCloud,
  },
  {
    step: "2",
    title: "Enter password",
    desc: "Type the current password to authorize the unlock.",
    icon: Unlock,
  },
  {
    step: "3",
    title: "Download PDF",
    desc: "Get your unrestricted PDF instantly and use it freely.",
    icon: Download,
  },
];

const RESTRICTIONS = [
  {
    icon: Printer,
    label: "Enable printing",
    desc: "Print PDFs that were previously blocked from printing",
    color: "text-nb-ink",
    bg: "bg-nb-sky/40",
  },
  {
    icon: Copy,
    label: "Allow copying",
    desc: "Copy text and images from the document for reuse",
    color: "text-nb-ink",
    bg: "bg-nb-lilac/40",
  },
  {
    icon: Pencil,
    label: "Enable editing",
    desc: "Modify the PDF or fill in forms without limits",
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
  },
  {
    icon: FileCheck,
    label: "Clean PDF",
    desc: "Behaves like a standard PDF with no owner restrictions",
    color: "text-nb-ink",
    bg: "bg-nb-lemon-soft",
  },
];

const FAQS = [
  {
    q: "Can I unlock a PDF if I don't know the password?",
    a: "No. To protect user privacy and security, our tool requires you to know the current password to unlock and decrypt the document.",
  },
  {
    q: "Is my document uploaded to a server?",
    a: "Your file is processed securely within your browser. We do not store or upload your files to our servers.",
  },
  {
    q: "Are the restrictions (like printing or copying) removed too?",
    a: "Yes. Once you unlock the file with the correct password, all owner restrictions such as preventing printing, copying, or editing are removed.",
  },
  {
    q: "Does unlocking affect the quality of the PDF?",
    a: "No. The tool removes the security layer without changing the visible content, so the quality of your PDF remains the same.",
  },
  {
    q: "Can I unlock PDFs on my phone?",
    a: "Yes. ModifyPDF works on iOS and Android devices directly through your web browser.",
  },
  {
    q: "Is unlocking a PDF legal?",
    a: "Yes, as long as you are the rightful owner or have permission to access the document. You should not use unlock tools on files you do not have the right to modify.",
  },
];

export default function UnlockPdfSeoContent() {
  return (
    <div className="mt-12 sm:mt-16 border-t-[3px] border-nb-ink">
      <HighRevenueBanner placement="unlock-pdf-seo-content" format="rectangle" />
      {/* Intro */}
      <section className="border-t-[3px] border-nb-ink bg-nb-cream px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="nb-kicker mb-4">
            Free online PDF unlocker
          </p>

          <h2 className="mx-auto max-w-3xl text-[30px] leading-[1.05] tracking-tight text-nb-ink sm:text-[42px]">
            Unlock protected PDFs and remove restrictions
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-nb-ink-soft sm:text-lg">
            Remove password protection and owner restrictions from PDFs you own.
            Fast, secure, and processed directly in your browser.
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
            How to unlock a PDF file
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

      {/* Restrictions removed */}
      <section className="border-t-[3px] border-nb-ink bg-nb-cream px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="nb-kicker mb-4">
              What gets removed
            </p>
            <h2 className="text-2xl font-extrabold text-nb-ink sm:text-3xl">
              Restrictions removed when you unlock a PDF
            </h2>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 list-none">
            {RESTRICTIONS.map((item) => {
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

      {/* Device strip */}
      <section className="border-t-[3px] border-nb-ink bg-nb-paper px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="nb-chip nb-sticker mb-4">
            <Smartphone size={16} aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Works on any device
            </span>
          </div>

          <h2 className="text-2xl font-extrabold text-nb-ink sm:text-3xl mb-3">
            Unlock PDFs on desktop, tablet, or phone
          </h2>

          <p className="text-base leading-7 text-nb-ink-soft sm:text-lg mx-auto max-w-2xl">
            No installation. No app download. The Unlock PDF tool runs in any
            modern browser on Windows, Mac, iPhone, and Android.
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
              Frequently asked questions about unlocking PDFs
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
