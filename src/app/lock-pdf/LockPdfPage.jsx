"use client";

import ToolLayout from "@/components/ToolLayout";
import FaqAccordion from "@/components/FaqAccordion";
import LockPdfContent from "@/components/LockPdfContent";
import {
  UploadCloud,
  Lock,
  Download,
  Shield,
  Zap,
  Smartphone,
  CheckCircle2,
  FileKey,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Upload your PDF",
    desc: "Select or drag and drop the PDF you want to secure.",
    icon: UploadCloud,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    step: "2",
    title: "Set a Password",
    desc: "Type a strong password to encrypt your document.",
    icon: Lock,
    color: "text-red-600",
    bg: "bg-red-50",
  },
  {
    step: "3",
    title: "Download PDF",
    desc: "Click lock and instantly download your protected file.",
    icon: Download,
    color: "text-green-600",
    bg: "bg-green-50",
  },
];

const FEATURES = [
  {
    icon: Shield,
    title: "Strong Encryption",
    desc: "We use advanced encryption standards to lock your files.",
  },
  {
    icon: FileKey,
    title: "Restrict Permissions",
    desc: "Prevent copying, editing, and printing of your document.",
  },
  {
    icon: Zap,
    title: "Instant Processing",
    desc: "Files are locked immediately without long waiting times.",
  },
  {
    icon: Smartphone,
    title: "Mobile Ready",
    desc: "Protect files on-the-go directly from your smartphone.",
  },
  {
    icon: CheckCircle2,
    title: "100% Free",
    desc: "No hidden fees, no subscriptions. Use it for free.",
  },
  {
    icon: Lock,
    title: "Total Privacy",
    desc: "Your files never leave your device, ensuring maximum confidentiality.",
  },
];

const FAQS = [
  {
    q: "How secure is the password protection?",
    a: "We use standard strong encryption methods. Once locked, the PDF cannot be opened, printed, or modified without the correct password.",
  },
  {
    q: "Can I recover a forgotten password?",
    a: "No. The password is cryptographically embedded into the file. If you forget it, the file cannot be recovered. Please keep your password safe.",
  },
  {
    q: "Is my document uploaded to a server?",
    a: "Your privacy is our priority. Your file is processed securely in your browser and is never stored or shared with anyone.",
  },
  {
    q: "Can I use this tool on my smartphone?",
    a: "Yes! ModifyPDF is fully optimized for iOS and Android. You can lock PDFs directly from your mobile browser.",
  },
  {
    q: "Is there a file size limit?",
    a: "You can securely lock PDF files up to 100 MB for free.",
  },
];

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function LockPdfPage() {
  return (
    <>
      <ToolLayout
        title="Lock PDF"
        description="Protect your PDF with strong password encryption."
      >
        <LockPdfContent />
      </ToolLayout>

      <div className="max-w-5xl mx-auto mt-12 sm:mt-16 px-4">
        <section aria-labelledby="how-lock-heading" className="mb-12 sm:mb-16">
          <h2
            id="how-lock-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center"
          >
            How to Password Protect a PDF
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-5 list-none">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.step}>
                  <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-sm transition-shadow flex flex-col items-center text-center h-full">
                    <div
                      className={`${item.bg} ${item.color} w-14 h-14 rounded-full flex items-center justify-center mb-4`}
                      aria-hidden="true"
                    >
                      <Icon size={28} />
                    </div>
                    <div
                      className={`${item.bg} ${item.color} text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wide inline-flex`}
                    >
                      Step {item.step}
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section
          aria-labelledby="features-lock-heading"
          className="mb-12 sm:mb-16"
        >
          <div className="text-center mb-8">
            <h2
              id="features-lock-heading"
              className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3"
            >
              Why Secure PDFs with ModifyPDF?
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              The safest way to protect sensitive information from unauthorized
              access.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 list-none">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className="bg-white border border-gray-200 rounded-2xl p-5 flex gap-4 items-start hover:shadow-sm transition-shadow"
                >
                  <div
                    className="text-red-600 bg-red-50 w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="faq-lock-heading" className="mb-12">
          <h2
            id="faq-lock-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center"
          >
            Frequently Asked Questions
          </h2>
          <FaqAccordion faqs={FAQS} />
        </section>
      </div>
    </>
  );
}
