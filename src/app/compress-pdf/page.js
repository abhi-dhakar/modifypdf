// src/app/compress-pdf/page.js
import ToolLayout from "@/components/ToolLayout";
import CompressPdfClient from "@/components/CompressPdfClient";
import FaqAccordion from "@/components/FaqAccordion";
import {
  UploadCloud,
  Settings2,
  Download,
  Shield,
  Target,
  Zap,
  Smartphone,
  CheckCircle2,
  Image as ImageIcon,
} from "lucide-react";

export const viewport = {
  themeColor: "#F5C857", //yellow
};
export const metadata = {
  // ✅ FIXED: Perfect title length
  title: "Compress PDF Online Free - Reduce File Size | ModifyPDF",
  description:
    "Reduce PDF file size without losing quality. Compress large PDFs instantly for email, upload, or storage. Free, no sign-up.",
  keywords: [
    "compress pdf",
    "reduce pdf size",
    "pdf compressor",
    "compress pdf online free",
  ],
  alternates: {
    // ✅ FIXED: Absolute Canonical URL
    canonical: "https://www.modifypdf.in/compress-pdf",
  },
  openGraph: {
    title: "Compress PDF Online Free - Reduce File Size",
    description:
      "Reduce PDF file size without losing quality. Free, no sign-up.",
    url: "https://www.modifypdf.in/compress-pdf",
    // ✅ FIXED: Social Image Added
    images: [{ url: "/og-image.jpg" }],
  },
};

function ToolJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ModifyPDF Compress Tool",
    url: "https://www.modifypdf.in/compress-pdf",
    description: "Reduce PDF file sizes instantly while maintaining quality.",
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
    q: "How much can I compress a PDF?",
    a: "It depends on the content. PDFs with images can be compressed by 50–90%. Text-only PDFs compress less, typically 10–30%.",
  },
  {
    q: "Will compressing a PDF reduce its quality?",
    a: "Minimal and Recommended presets preserve quality well. Strong and Maximum presets reduce file size significantly but may make images slightly less sharp.",
  },
  {
    q: "Is there a file size limit?",
    a: "ModifyPDF supports PDFs up to 100MB. For most documents this is more than enough.",
  },
  {
    q: "Is my PDF safe when I upload it?",
    a: "Yes. Your file is processed entirely on our secure servers and deleted immediately after conversion. We never store or share your files.",
  },
  {
    q: "Can I compress a PDF on my phone?",
    a: "Absolutely. ModifyPDF is fully optimized for mobile browsers on both iOS and Android — no app required.",
  },
  {
    q: "What is target file size compression?",
    a: "Instead of choosing a quality level, you specify an exact output size (e.g. 2 MB). Our tool automatically adjusts compression to hit that target.",
  },
];

export default function CompressPDF() {
  return (
    <>
      <ToolJsonLd />
      <ToolLayout
        title="Compress PDF"
        description="Reduce PDF file size while maintaining maximum quality."
      >
        <CompressPdfClient />
      </ToolLayout>

      {/* ━━ SEO Content Section ━━ */}
      <article className="max-w-5xl mx-auto mt-12 sm:mt-16 px-4">
        {/* How it works */}
        <section className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            How to Compress a PDF
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                step: "1",
                title: "Upload your PDF",
                desc: "Drag and drop your PDF file or tap to browse. No sign-up required.",
                icon: UploadCloud,
                color: "text-blue-600",
                bg: "bg-blue-50",
              },
              {
                step: "2",
                title: "Choose compression",
                desc: "Pick a preset level or set a custom target file size in MB or KB.",
                icon: Settings2,
                color: "text-purple-600",
                bg: "bg-purple-50",
              },
              {
                step: "3",
                title: "Download compressed",
                desc: "Click compress and download your smaller PDF instantly.",
                icon: Download,
                color: "text-green-600",
                bg: "bg-green-50",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-sm transition-shadow flex flex-col items-start"
              >
                <div
                  className={`${item.bg} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}
                >
                  <item.icon size={24} strokeWidth={2} />
                </div>
                <p className="text-sm text-blue-600 font-bold mb-1 uppercase tracking-wide">
                  Step {item.step}
                </p>
                <h3 className="font-bold text-gray-900 text-lg mb-2">
                  {item.title}
                </h3>
                {/* ✅ FIXED: Font size bumped for mobile readability */}
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            Why Use ModifyPDF to Compress PDFs?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: Shield,
                title: "100% Private",
                desc: "Your files are processed securely and deleted instantly.",
              },
              {
                icon: Target,
                title: "Target File Size",
                desc: "Set an exact target size in MB or KB to hit strict upload limits.",
              },
              {
                icon: Zap,
                title: "Fast Compression",
                desc: "Compress heavy, image-rich PDFs in seconds.",
              },
              {
                icon: Smartphone,
                title: "Works on Mobile",
                desc: "Fully optimized for phones and tablets — no app needed.",
              },
              {
                icon: CheckCircle2,
                title: "Completely Free",
                desc: "No watermarks, no sign-up, no limits. Just compress.",
              },
              {
                icon: ImageIcon,
                title: "Preserves Quality",
                desc: "Smart compression keeps text sharp and images clear.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white border border-gray-200 rounded-2xl p-5 flex gap-4 items-start"
              >
                <div className="text-blue-600 bg-blue-50 w-10 h-10 rounded-lg flex items-center justify-center shrink-0">
                  <item.icon size={20} />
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
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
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
