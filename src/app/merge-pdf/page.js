// src/app/merge-pdf/page.js
import ToolLayout from "@/components/ToolLayout";
import MergePdfClient from "@/components/MergePdfClient";
import FaqAccordion from "@/components/FaqAccordion";
import {
  ShieldCheck,
  Zap,
  Smartphone,
  GripVertical,
  FilePlus2,
  Download,
  Files,
  BookOpen,
  Briefcase,
  GraduationCap,
  Receipt,
  UploadCloud,
  Settings2,
} from "lucide-react";

export const viewport = {
  themeColor: "#7AAACE", // light indigo
};

const features = [
  {
    icon: ShieldCheck,
    title: "100% Private",
    desc: "Files are deleted immediately after merging. Never stored on our servers.",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: Zap,
    title: "Instant Merge",
    desc: "Combine multiple PDFs in seconds. No waiting, no queues.",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: GripVertical,
    title: "Drag to Reorder",
    desc: "Rearrange your PDFs in any order before merging with simple drag and drop.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Files,
    title: "Unlimited Files",
    desc: "Merge as many PDFs as you need into a single, organized document.",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: Smartphone,
    title: "Works on Mobile",
    desc: "Fully optimized for phones and tablets. No app or software needed.",
    color: "text-pink-600",
    bg: "bg-pink-50",
  },
  {
    icon: ShieldCheck,
    title: "Free Forever",
    desc: "No sign-up, no watermarks, no limits. Completely free to use.",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
];

const faqs = [
  {
    q: "How many PDFs can I merge at once?",
    a: "You can merge as many PDFs as you need. There's no hard limit on the number of files — just upload them all and click Merge.",
  },
  {
    q: "Will the merged PDF keep the original quality?",
    a: "Yes. ModifyPDF merges PDFs without re-encoding content, so text, images, and formatting are fully preserved at original quality.",
  },
  {
    q: "Can I change the order of files before merging?",
    a: "Absolutely. After uploading, drag the PDF cards to reorder them. The final merged PDF will follow your custom order.",
  },
  {
    q: "Is there a file size limit per PDF?",
    a: "Each PDF can be up to 100MB. For most documents this is more than sufficient.",
  },
  {
    q: "Are my files safe when I upload them?",
    a: "Yes. Files are processed on secure servers and deleted immediately after merging. We never store, read, or share your documents.",
  },
];

const useCases = [
  {
    icon: BookOpen,
    label: "Reports",
    desc: "Combine chapters into one document",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Briefcase,
    label: "Contracts",
    desc: "Merge agreements and annexures",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: GraduationCap,
    label: "Assignments",
    desc: "Join multiple assignment PDFs",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: Receipt,
    label: "Invoices",
    desc: "Bundle invoices into one file",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
];

export default function MergePDF() {
  return (
    <>
      <ToolLayout
        title="Merge PDF"
        description="Combine multiple PDF files into one document. Drag to reorder before merging."
      >
        <MergePdfClient />
      </ToolLayout>

      {/* ── SEO Content Section ── */}
      <article className="max-w-5xl mx-auto mt-12 sm:mt-16 px-4">
        {/* How it works */}
        <section className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">
            How to Merge PDF Files
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                step: "1",
                title: "Upload PDFs",
                desc: "Drag & drop your PDF files or tap to browse. Add as many files as you need.",
                icon: UploadCloud,
                color: "text-blue-600",
                bg: "bg-blue-50",
              },
              {
                step: "2",
                title: "Reorder Files",
                desc: "Drag the PDF cards to arrange them in your preferred order before merging.",
                icon: GripVertical,
                color: "text-purple-600",
                bg: "bg-purple-50",
              },
              {
                step: "3",
                title: "Download Merged PDF",
                desc: "Click Merge and instantly download all your PDFs combined into one file.",
                icon: Download,
                color: "text-green-600",
                bg: "bg-green-50",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6 text-center hover:shadow-md transition-shadow"
              >
                <div
                  className={`w-14 h-14 mx-auto ${item.bg} ${item.color} rounded-full flex items-center justify-center mb-4`}
                >
                  <item.icon size={28} />
                </div>
                <div
                  className={`inline-flex items-center gap-1.5 ${item.bg} ${item.color} text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wide`}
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
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mb-12 sm:mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Why Use ModifyPDF to Merge PDFs?
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              The simplest and most reliable free PDF merger online.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-gray-200 rounded-2xl p-5 flex gap-4 items-start hover:shadow-sm transition-shadow"
                >
                  <div
                    className={`${item.bg} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center shrink-0`}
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
                </div>
              );
            })}
          </div>
        </section>

        {/* Use cases */}
        <section className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">
            Popular Use Cases
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {useCases.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="bg-white border border-gray-200 rounded-2xl p-5 text-center hover:shadow-sm transition-shadow"
                >
                  <div
                    className={`${item.bg} ${item.color} w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-3`}
                  >
                    <Icon size={26} />
                  </div>
                  <p className="font-bold text-gray-900 text-sm sm:text-base mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm text-gray-500 hidden sm:block">
                    {item.desc}
                  </p>
                </div>
              );
            })}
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
