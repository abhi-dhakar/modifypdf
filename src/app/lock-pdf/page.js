// src/app/lock-pdf/page.js
import ToolLayout from "@/components/ToolLayout";
import LockPdfContent from "@/components/LockPdfContent";
import FaqAccordion from "@/components/FaqAccordion";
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

export const viewport = {
  themeColor: "#FFF1CB", // light yellow
};
export const metadata = {
  title: "Lock PDF Online Free - Password Protect PDF | ModifyPDF",
  description:
    "Protect your PDF with password encryption. Add password security to prevent unauthorized access. Free, fast, and no sign-up required.",
  keywords: [
    "lock pdf",
    "password protect pdf",
    "encrypt pdf",
    "secure pdf",
    "add password to pdf",
  ],
  alternates: {
    canonical: "https://www.modifypdf.in/lock-pdf",
  },
  openGraph: {
    title: "Lock PDF Online Free - Password Protect PDF",
    description:
      "Add password protection to your PDF files instantly. Free and secure.",
    url: "https://www.modifypdf.in/lock-pdf",
    images: [{ url: "/og-image.jpg" }],
  },
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ModifyPDF Lock PDF Tool",
    url: "https://www.modifypdf.in/lock-pdf",
    description: "Add password protection and encryption to your PDF files.",
    applicationCategory: "BrowserApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

const faqs = [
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
    a: "You can securely lock PDF files up to 100MB for free.",
  },
];

export default function LockPdfPage() {
  return (
    <>
      <ToolJsonLd />

      {/* ━━ TOOL SECTION (Using ToolLayout) ━━ */}
      <ToolLayout
        title="Lock PDF"
        description="Protect your PDF with strong password encryption and control who can open or edit it."
      >
        <LockPdfContent />
      </ToolLayout>

      {/* ━━ SEO CONTENT SECTION ━━ */}
      <article className="max-w-5xl mx-auto mt-12 sm:mt-16 px-4">
        {/* How it works */}
        <section className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">
            How to Password Protect a PDF
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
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
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-sm transition-shadow flex flex-col items-center text-center"
              >
                <div
                  className={`${item.bg} ${item.color} w-14 h-14 rounded-full flex items-center justify-center mb-4`}
                >
                  <item.icon size={28} strokeWidth={2} />
                </div>
                <p className="text-sm text-gray-900 font-bold mb-1 uppercase tracking-wide">
                  Step {item.step}
                </p>
                <h3 className="font-bold text-gray-900 text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mb-12 sm:mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Why Secure PDFs with ModifyPDF?
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              The safest way to protect sensitive information from unauthorized
              access.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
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
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white border border-gray-200 rounded-2xl p-5 flex gap-4 items-start"
              >
                <div className="text-red-600 bg-red-50 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                  <item.icon size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-base mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <FaqAccordion faqs={faqs} />
        </section>

        {/* Footer note */}
        <p className="text-sm text-gray-500 font-medium text-center pb-8 border-t border-gray-200 pt-8">
          ModifyPDF — Free online PDF tools. No sign-up required.
        </p>
      </article>
    </>
  );
}
