// src/app/unlock-pdf/page.js
import ToolLayout from "@/components/ToolLayout";
import UnlockPdfContent from "@/components/UnlockPdfContent";
import FaqAccordion from "@/components/FaqAccordion";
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

export const viewport = {
  themeColor: "#16a34a", // green
};
export const metadata = {
  // ✅ FIXED: Perfect Title Length (56 chars)
  title: "Unlock PDF Online Free - Remove PDF Password | ModifyPDF",
  description:
    "Remove password protection from PDF files instantly. Unlock secured PDFs for free without any software installation or sign-up.",
  keywords: [
    "unlock pdf",
    "remove pdf password",
    "decrypt pdf",
    "pdf password remover",
    "unlock secured pdf",
  ],
  alternates: {
    // ✅ FIXED: Absolute Canonical URL
    canonical: "https://www.modifypdf.in/unlock-pdf",
  },
  openGraph: {
    title: "Unlock PDF Online Free - Remove PDF Password",
    description:
      "Remove password protection from PDF files instantly. Free and secure.",
    url: "https://www.modifypdf.in/unlock-pdf",
    images: [{ url: "/og-image.jpg" }],
  },
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ModifyPDF Unlock PDF Tool",
    url: "https://www.modifypdf.in/unlock-pdf",
    description: "Remove passwords and decryption security from PDF files.",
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

export default function UnlockPdfPage() {
  return (
    <>
      <ToolJsonLd />

      {/* ━━ TOOL SECTION (Using ToolLayout) ━━ */}
      <ToolLayout
        title="Unlock PDF"
        description="Remove password protection and security restrictions from your PDF files instantly."
      >
        <UnlockPdfContent />
      </ToolLayout>

      {/* ━━ SEO CONTENT SECTION ━━ */}
      <article className="max-w-5xl mx-auto mt-12 sm:mt-16 px-4">
        {/* How it works */}
        <section className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">
            How to Unlock a PDF File
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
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
                <p className="text-sm text-[#16a34a] font-bold mb-1 uppercase tracking-wide">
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
              Why Use ModifyPDF to Unlock?
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              The fastest and most secure way to remove PDF passwords.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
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
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white border border-gray-200 rounded-2xl p-5 flex gap-4 items-start"
              >
                <div className="text-emerald-600 bg-emerald-50 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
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
