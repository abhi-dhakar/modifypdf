// src/app/compress-pdf/page.js
import ToolLayout from "@/components/ToolLayout";
import CompressPdfClient from "@/components/CompressPdfClient";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata = {
  title: "Compress PDF Online Free",
  description:
    "Reduce PDF file size without losing quality. Compress large PDFs instantly for email, upload, or storage. Free, no sign-up.",
  keywords: [
    "compress pdf",
    "reduce pdf size",
    "pdf compressor",
    "compress pdf online free",
  ],
  alternates: { canonical: "/compress-pdf" },
  openGraph: {
    title: "Compress PDF Online Free — ModifyPDF",
    description:
      "Reduce PDF file size without losing quality. Free, no sign-up.",
    url: "/compress-pdf",
  },
};

const faqs = [
  {
    q: "How much can I compress a PDF?",
    a: "It depends on the content. PDFs with images can be compressed by 50\u201390%. Text-only PDFs compress less, typically 10\u201330%.",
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
    a: "Absolutely. ModifyPDF is fully optimized for mobile browsers on both iOS and Android \u2014 no app required.",
  },
  {
    q: "What is target file size compression?",
    a: "Instead of choosing a quality level, you specify an exact output size (e.g. 2 MB). Our tool automatically adjusts compression to hit that target.",
  },
];

export default function CompressPDF() {
  return (
    <>
      <ToolLayout
        title="Compress PDF"
        description="Reduce PDF file size while maintaining quality."
      >
        <CompressPdfClient />
      </ToolLayout>

      {/* \u2500\u2500 SEO Content Section \u2500\u2500 */}
      <div className="max-w-5xl mx-auto mt-12 sm:mt-16 px-1">
        {/* How it works */}
        <section className="mb-10 sm:mb-12">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
            How to Compress a PDF
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                step: "1",
                title: "Upload your PDF",
                desc: "Drag and drop your PDF file or tap to browse. No sign-up required.",
                icon: "\ud83d\udcc2",
              },
              {
                step: "2",
                title: "Choose compression",
                desc: "Pick a preset level or set a custom target file size in MB or KB.",
                icon: "\u2699\ufe0f",
              },
              {
                step: "3",
                title: "Download compressed PDF",
                desc: "Click compress and download your smaller PDF instantly.",
                icon: "\u2b07\ufe0f",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white border rounded-xl p-4 sm:p-5 flex gap-4 items-start"
              >
                <div className="text-2xl sm:text-3xl shrink-0">{item.icon}</div>
                <div>
                  <p className="text-xs text-blue-600 font-semibold mb-1">
                    Step {item.step}
                  </p>
                  <h3 className="font-semibold text-gray-800 text-sm sm:text-base mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mb-10 sm:mb-12">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
            Why Use ModifyPDF to Compress PDFs?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                icon: "\ud83d\udd12",
                title: "100% Private",
                desc: "Your files are processed securely and never stored on our servers.",
              },
              {
                icon: "\ud83c\udfaf",
                title: "Target File Size",
                desc: "Unlike other tools, you can set an exact target size in MB or KB.",
              },
              {
                icon: "\u26a1",
                title: "Fast Compression",
                desc: "Compress large PDFs in seconds directly in your browser.",
              },
              {
                icon: "\ud83d\udcf1",
                title: "Works on Mobile",
                desc: "Fully optimized for phones and tablets \u2014 no app download needed.",
              },
              {
                icon: "\ud83c\udd93",
                title: "Completely Free",
                desc: "No watermarks, no sign-up, no limits. Just upload and compress.",
              },
              {
                icon: "\ud83d\uddbc\ufe0f",
                title: "Preserves Quality",
                desc: "Smart compression keeps text sharp and images readable.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white border rounded-xl p-4 flex gap-3 items-start"
              >
                <span className="text-xl sm:text-2xl shrink-0">
                  {item.icon}
                </span>
                <div>
                  <h3 className="font-semibold text-gray-800 text-sm sm:text-base mb-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10 sm:mb-12">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
            Frequently Asked Questions
          </h2>
          <FaqAccordion faqs={faqs} />
        </section>

        {/* Footer note */}
        <p className="text-xs text-gray-400 text-center pb-8">
          ModifyPDF \u2014 Free online PDF tools. No sign-up required.
        </p>
      </div>
    </>
  );
}
