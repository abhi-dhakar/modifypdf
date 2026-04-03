// src/app/word-to-pdf/page.js
import Link from "next/link";
import ToolLayout from "@/components/ToolLayout";
import {
  FileText,
  Clock,
  Bell,
  ArrowRight,
  CheckCircle,
  Zap,
  ShieldCheck,
  Smartphone,
  HelpCircle,
  ChevronRight,
} from "lucide-react";

export const viewport = {
  themeColor: "#0891b2",
};

export const metadata = {
  title: "Word to PDF - Convert DOCX to PDF Free | ModifyPDF",
  description:
    "Convert Word documents (.doc, .docx) to PDF format online for free. No sign-up, no watermark. Preserves formatting perfectly. Coming soon to ModifyPDF.",
  alternates: {
    canonical: "https://www.modifypdf.in/word-to-pdf",
  },
  openGraph: {
    title: "Word to PDF - Convert DOCX to PDF Free | ModifyPDF",
    description:
      "Convert Word documents to PDF format online for free. No sign-up, no watermark.",
    url: "https://www.modifypdf.in/word-to-pdf",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ModifyPDF - Word to PDF Converter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Word to PDF - Convert DOCX to PDF Free | ModifyPDF",
    description: "Convert Word documents to PDF format online for free.",
    images: ["/og-image.jpg"],
  },
};

const upcomingFeatures = [
  {
    icon: Zap,
    title: "Instant Conversion",
    desc: "Convert .doc and .docx files to PDF in seconds with our optimized processing engine.",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: CheckCircle,
    title: "Formatting Preserved",
    desc: "Tables, images, fonts, headers, footers, and page layouts are kept exactly as they appear in Word.",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: ShieldCheck,
    title: "100% Private & Secure",
    desc: "Your documents are processed securely and deleted immediately. We never store or read your files.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Smartphone,
    title: "Works on Any Device",
    desc: "Convert Word to PDF on desktop, tablet, or mobile — no software installation needed.",
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
];

const steps = [
  {
    step: "1",
    title: "Upload Your Word File",
    desc: "Drag and drop your .doc or .docx file, or click to browse from your device.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
  {
    step: "2",
    title: "Convert to PDF",
    desc: "Our engine converts your Word document to PDF while preserving all formatting and layout.",
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-200",
  },
  {
    step: "3",
    title: "Download Your PDF",
    desc: "Your converted PDF is ready instantly. Download it and the original file is deleted automatically.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
  },
];

const faqs = [
  {
    q: "What Word formats are supported?",
    a: "We will support both .doc (older Word format) and .docx (modern Word format) files for conversion to PDF.",
  },
  {
    q: "Will my formatting be preserved?",
    a: "Yes. Tables, images, fonts, headers, footers, page margins, and overall layout will be preserved as closely as possible during conversion.",
  },
  {
    q: "Is there a file size limit?",
    a: "We plan to support Word files up to 100MB. For very large documents, processing may take a few extra seconds.",
  },
  {
    q: "Is this tool really free?",
    a: "Yes, completely free with no sign-up required and no watermarks added to your converted PDF.",
  },
  {
    q: "Are my documents safe?",
    a: "Absolutely. Files are processed securely over HTTPS and deleted immediately after conversion. We never store, read, or share your documents.",
  },
  {
    q: "Can I convert multiple Word files at once?",
    a: "Batch conversion is planned for a future update. Initially, you will be able to convert one file at a time.",
  },
];

const alternativeTools = [
  {
    name: "PDF to Word",
    path: "/pdf-to-word",
    desc: "Convert PDF to editable Word document",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    name: "Merge PDF",
    path: "/merge-pdf",
    desc: "Combine multiple PDFs into one",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    name: "Compress PDF",
    path: "/compress-pdf",
    desc: "Reduce PDF file size",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    name: "JPG to PDF",
    path: "/jpg-to-pdf",
    desc: "Convert images to PDF",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
];

function WordToPdfJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Word to PDF - Convert DOCX to PDF Free",
    url: "https://www.modifypdf.in/word-to-pdf",
    description:
      "Convert Word documents to PDF format online for free. Coming soon to ModifyPDF.",
    isPartOf: {
      "@type": "WebSite",
      name: "ModifyPDF",
      url: "https://www.modifypdf.in",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}

export default function WordToPdf() {
  return (
    <>
      <WordToPdfJsonLd />

      <ToolLayout
        title="Word to PDF"
        description="Convert Word documents (.doc, .docx) to PDF format for free."
      >
        <div className="max-w-4xl mx-auto">
          {/* Coming Soon Banner */}
          <div className="bg-gradient-to-r from-sky-600 to-blue-700 rounded-2xl p-6 sm:p-10 mb-8 text-white shadow-md text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
              <Clock size={16} />
              Coming Soon
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Word to PDF Converter
            </h2>
            <p className="text-blue-100 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-6">
              We are building a fast, free, and secure Word to PDF converter.
              Convert your .doc and .docx files to PDF while preserving
              formatting — no sign-up, no watermarks.
            </p>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white text-sm font-medium px-5 py-3 rounded-xl">
              <Bell size={16} />
              Expected launch: Coming very soon!
            </div>
          </div>

          {/* How It Will Work */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              How It Will Work
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {steps.map((item) => (
                <div
                  key={item.step}
                  className={`bg-white border ${item.border} rounded-2xl p-6 text-center
                              hover:shadow-md transition-shadow`}
                >
                  <div
                    className={`${item.bg} ${item.color} w-14 h-14 rounded-full
                                flex items-center justify-center mx-auto mb-4
                                text-xl font-extrabold`}
                  >
                    {item.step}
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              What to Expect
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {upcomingFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow flex gap-4 items-start"
                  >
                    <div
                      className={`${feature.bg} ${feature.color} w-12 h-12 rounded-xl flex items-center justify-center shrink-0`}
                    >
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* What is Word to PDF - SEO content */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 mb-10 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              What is Word to PDF Conversion?
            </h2>
            <div className="text-base text-gray-600 leading-relaxed flex flex-col gap-4">
              <p>
                Word to PDF conversion is the process of transforming Microsoft
                Word documents (.doc or .docx format) into Portable Document
                Format (PDF) files. PDF is the universal standard for sharing
                documents because it preserves formatting across all devices and
                operating systems.
              </p>
              <p>
                Whether you are a student submitting assignments, a professional
                sharing reports, or a business sending contracts — converting
                Word to PDF ensures your document looks exactly the same on every
                device, every time.
              </p>
              <p>
                Common reasons to convert Word to PDF include:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-600 ml-2">
                <li>Preserving document formatting for sharing</li>
                <li>Preventing unwanted edits to your document</li>
                <li>Reducing file size for email attachments</li>
                <li>Creating professional-looking documents</li>
                <li>Ensuring compatibility across all platforms</li>
                <li>Meeting submission requirements (colleges, offices, government)</li>
              </ul>
              <p>
                ModifyPDF&apos;s upcoming Word to PDF tool will handle all of
                this for free — no sign-up, no watermarks, and no software
                installation required. Just upload, convert, and download.
              </p>
            </div>
          </div>

          {/* FAQ */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <HelpCircle size={24} className="text-blue-600" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <details
                  key={i}
                  className="group bg-white border border-gray-200 rounded-xl
                             overflow-hidden hover:shadow-sm transition-shadow"
                >
                  <summary
                    className="flex items-center justify-between cursor-pointer
                               px-5 py-4 text-base font-semibold text-gray-900
                               min-h-[48px] select-none list-none
                               [&::-webkit-details-marker]:hidden"
                  >
                    <span className="pr-4">{faq.q}</span>
                    <ChevronRight
                      size={18}
                      className="text-gray-400 transition-transform duration-200
                                 group-open:rotate-90 shrink-0"
                    />
                  </summary>
                  <div className="px-5 pb-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Alternative Tools */}
          <div className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Try Our Other Tools
            </h2>
            <p className="text-sm text-gray-500 mb-5">
              While Word to PDF is being built, check out these available tools:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {alternativeTools.map((tool) => (
                <Link
                  key={tool.path}
                  href={tool.path}
                  className="group flex items-center gap-4 bg-white border border-gray-200
                             rounded-xl px-5 py-4 hover:shadow-md hover:border-blue-200
                             transition-all min-h-[64px]"
                >
                  <div
                    className={`${tool.bg} ${tool.color} w-12 h-12 rounded-xl
                                flex items-center justify-center shrink-0`}
                  >
                    <FileText size={22} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 text-base group-hover:text-blue-600 transition-colors">
                      {tool.name}
                    </h3>
                    <p className="text-sm text-gray-500 truncate">
                      {tool.desc}
                    </p>
                  </div>
                  <ArrowRight
                    size={18}
                    className="text-gray-400 group-hover:text-blue-500 shrink-0 transition-colors"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="bg-gray-900 rounded-2xl p-6 sm:p-8 text-center">
            <h3 className="text-lg font-bold text-white mb-2">
              Want to be notified when this tool launches?
            </h3>
            <p className="text-sm text-gray-400 mb-5">
              Drop us a message and we will let you know!
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-blue-600
                         hover:bg-blue-500 text-white font-bold text-base px-8 py-4
                         rounded-xl min-h-[48px] transition-all active:scale-[0.97]
                         touch-manipulation"
            >
              Contact Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </ToolLayout>
    </>
  );
}