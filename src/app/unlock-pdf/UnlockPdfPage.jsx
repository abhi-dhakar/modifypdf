"use client";

import ToolLayout from "@/components/ToolLayout";
import FaqAccordion from "@/components/FaqAccordion";
import UnlockPdfContent from "@/components/UnlockPdfContent";
import {
  UploadCloud,
  Unlock,
  Download,
  Shield,
  Zap,
  Smartphone,
  CheckCircle2,
  FileCheck,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Upload your PDF",
    desc: "Select or drag and drop the protected PDF you want to unlock.",
    icon: UploadCloud,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    step: "2",
    title: "Enter Password",
    desc: "Type the current password to verify you have the right to unlock it.",
    icon: Unlock,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    step: "3",
    title: "Download PDF",
    desc: "Click unlock and instantly download your restriction-free file.",
    icon: Download,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
];

const FEATURES = [
  {
    icon: Shield,
    title: "100% Secure",
    desc: "Files are processed in your browser. We never store your passwords or files.",
  },
  {
    icon: FileCheck,
    title: "Removes Restrictions",
    desc: "Permanently removes print, copy, and edit restrictions from the document.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    desc: "Decryption happens instantly using your device's processing power.",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    desc: "Works flawlessly on iPhones, iPads, and Android devices.",
  },
  {
    icon: CheckCircle2,
    title: "Completely Free",
    desc: "No hidden fees, no watermarks, and no sign-up required.",
  },
  {
    icon: Unlock,
    title: "Easy to Use",
    desc: "Just upload, enter the password once, and download the open file.",
  },
];

const FAQS = [
  {
    q: "Can I unlock a PDF if I don't know the password?",
    a: "No. To protect user privacy and security, our tool requires you to know the current password to unlock and decrypt the document.",
  },
  {
    q: "Is my document uploaded to a server?",
    a: "Your privacy is our priority. Your file is processed securely within your own browser. We do not store or upload your files to our servers.",
  },
  {
    q: "Are the restrictions (like printing/copying) removed too?",
    a: "Yes! Once you unlock the file with the correct password, all owner restrictions like preventing printing, copying, or editing are permanently removed.",
  },
  {
    q: "Does unlocking affect the quality of the PDF?",
    a: "Our tool decrypts and recreates the PDF to remove security layers. The visual quality remains exactly the same.",
  },
  {
    q: "Can I unlock PDFs on my phone?",
    a: "Absolutely! ModifyPDF works perfectly on iOS and Android devices directly through your web browser.",
  },
];

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function UnlockPdfPage() {
  return (
    <>
      <ToolLayout
        title="Unlock PDF"
        description="Remove password protection and security restrictions from your PDF files instantly."
      >
        <UnlockPdfContent />
      </ToolLayout>

      <div className="max-w-5xl mx-auto mt-12 sm:mt-16 px-4">
        <section
          aria-labelledby="how-unlock-heading"
          className="mb-12 sm:mb-16"
        >
          <h2
            id="how-unlock-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center"
          >
            How to Unlock a PDF File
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
          aria-labelledby="features-unlock-heading"
          className="mb-12 sm:mb-16"
        >
          <div className="text-center mb-8">
            <h2
              id="features-unlock-heading"
              className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3"
            >
              Why Use ModifyPDF to Unlock?
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              The fastest and most secure way to remove PDF passwords.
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
                    className="text-emerald-600 bg-emerald-50 w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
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

        <section aria-labelledby="faq-unlock-heading" className="mb-12">
          <h2
            id="faq-unlock-heading"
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
