"use client";

import { useState } from "react";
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

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const HOW_IT_WORKS = [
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
];

const FEATURES = [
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
];

const FAQS = [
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
    a: "ModifyPDF supports PDFs up to 100 MB. For most documents this is more than enough.",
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

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function CompressPDFPage() {
  const [hasFiles, setHasFiles] = useState(false);

  return (
    <>
      <ToolLayout
        title="Compress PDF"
        description="Reduce PDF file size while maintaining maximum quality."
        hideHeader={hasFiles}
        noCard={hasFiles}
      >
        <CompressPdfClient onFilesChange={setHasFiles} />
      </ToolLayout>

      <div className="max-w-5xl mx-auto mt-12 sm:mt-16 px-4">
        <section
          aria-labelledby="how-compress-heading"
          className="mb-12 sm:mb-16"
        >
          <h2
            id="how-compress-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center"
          >
            How to Compress a PDF
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-5 list-none">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.step}>
                  <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-sm transition-shadow flex flex-col items-start h-full">
                    <div
                      className={`${item.bg} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}
                      aria-hidden="true"
                    >
                      <Icon size={24} />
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
          aria-labelledby="features-compress-heading"
          className="mb-12 sm:mb-16"
        >
          <h2
            id="features-compress-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center"
          >
            Why Use ModifyPDF to Compress PDFs?
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 list-none">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className="bg-white border border-gray-200 rounded-2xl p-5 flex gap-4 items-start hover:shadow-sm transition-shadow"
                >
                  <div
                    className="text-blue-600 bg-blue-50 w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Icon size={20} />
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

        <section aria-labelledby="faq-compress-heading" className="mb-12">
          <h2
            id="faq-compress-heading"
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
