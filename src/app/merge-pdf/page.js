// src/app/merge-pdf/page.js
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import FileUploader from "@/components/FileUploader";
import SortableFileList from "@/components/SortableFileList";
import { setStoredFiles } from "@/lib/fileStore";
import {
  ShieldCheck,
  Zap,
  Smartphone,
  GripVertical,
  FilePlus2,
  ArrowDownToLine,
  Files,
  ChevronDown,
  BookOpen,
  Briefcase,
  GraduationCap,
  Receipt,
} from "lucide-react";

export const metadata = {
  title: "Merge PDF Files Online Free - ModifyPDF",
  description:
    "Combine multiple PDF files into one document quickly and securely.",
  alternates: {
    canonical: "/merge-pdf",
  },
};

export default function MergePDF() {
  const [files, setFiles] = useState([]);
  const [openFaq, setOpenFaq] = useState(null);
  const router = useRouter();

  const handleMerge = () => {
    if (files.length < 2) {
      alert("Upload at least 2 PDFs");
      return;
    }
    setStoredFiles(files);
    router.push("/merge-pdf/processing");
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
      color: "text-yellow-600",
      bg: "bg-yellow-50",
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
      q: "Can I change the order of pages before merging?",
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
    {
      q: "Can I merge PDFs on my phone?",
      a: "Yes! ModifyPDF is fully optimized for mobile browsers on iOS and Android. No app download required.",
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
      color: "text-yellow-600",
      bg: "bg-yellow-50",
    },
  ];

  return (
    <>
      <ToolLayout
        title="Merge PDF"
        description="Combine multiple PDF files into one document. Drag to reorder before merging."
      >
        {/* Upload area */}
        <FileUploader
          accept={{ "application/pdf": [] }}
          files={files}
          setFiles={setFiles}
        />

        {/* Sortable file list */}
        <SortableFileList files={files} setFiles={setFiles} />

        {/* Merge button */}
        {files.length > 1 && (
          <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              onClick={handleMerge}
              className="bg-blue-600 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg
                         hover:bg-blue-700 font-medium transition-colors touch-manipulation
                         text-sm sm:text-base"
            >
              Merge {files.length} PDFs
            </button>
            <button
              onClick={() => setFiles([])}
              className="text-gray-500 hover:text-red-500 text-sm underline transition-colors touch-manipulation"
            >
              Clear all
            </button>
          </div>
        )}
      </ToolLayout>

      {/* ── SEO Content Section ── */}
      <div className="max-w-5xl mx-auto mt-12 sm:mt-16 px-1">
        {/* How it works */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 text-center">
            How to Merge PDF Files
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                icon: FilePlus2,
                step: "1",
                title: "Upload PDFs",
                desc: "Drag & drop your PDF files or tap to browse. Add as many files as you need.",
                color: "text-blue-600",
                bg: "bg-blue-50",
                svg: (
                  <svg
                    viewBox="0 0 80 60"
                    className="w-16 h-12 mx-auto mb-3 opacity-90"
                  >
                    <rect
                      x="8"
                      y="10"
                      width="28"
                      height="36"
                      rx="3"
                      fill="#dbeafe"
                      stroke="#93c5fd"
                      strokeWidth="2"
                    />
                    <rect
                      x="22"
                      y="16"
                      width="28"
                      height="36"
                      rx="3"
                      fill="#bfdbfe"
                      stroke="#60a5fa"
                      strokeWidth="2"
                    />
                    <rect
                      x="36"
                      y="22"
                      width="28"
                      height="36"
                      rx="3"
                      fill="#93c5fd"
                      stroke="#3b82f6"
                      strokeWidth="2"
                    />
                    <line
                      x1="50"
                      y1="33"
                      x2="50"
                      y2="45"
                      stroke="#1d4ed8"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="44"
                      y1="39"
                      x2="50"
                      y2="33"
                      stroke="#1d4ed8"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="56"
                      y1="39"
                      x2="50"
                      y2="33"
                      stroke="#1d4ed8"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
              {
                icon: GripVertical,
                step: "2",
                title: "Reorder Pages",
                desc: "Drag the PDF cards to arrange them in your preferred order before merging.",
                color: "text-purple-600",
                bg: "bg-purple-50",
                svg: (
                  <svg
                    viewBox="0 0 80 60"
                    className="w-16 h-12 mx-auto mb-3 opacity-90"
                  >
                    <rect
                      x="5"
                      y="8"
                      width="22"
                      height="18"
                      rx="3"
                      fill="#ede9fe"
                      stroke="#a78bfa"
                      strokeWidth="2"
                    />
                    <rect
                      x="5"
                      y="34"
                      width="22"
                      height="18"
                      rx="3"
                      fill="#ddd6fe"
                      stroke="#8b5cf6"
                      strokeWidth="2"
                    />
                    <rect
                      x="53"
                      y="8"
                      width="22"
                      height="18"
                      rx="3"
                      fill="#ddd6fe"
                      stroke="#8b5cf6"
                      strokeWidth="2"
                    />
                    <rect
                      x="53"
                      y="34"
                      width="22"
                      height="18"
                      rx="3"
                      fill="#ede9fe"
                      stroke="#a78bfa"
                      strokeWidth="2"
                    />
                    {/* Swap arrows */}
                    <path
                      d="M32 20 C40 20 40 14 48 14"
                      stroke="#8b5cf6"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <path
                      d="M32 40 C40 40 40 46 48 46"
                      stroke="#8b5cf6"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <path
                      d="M45 11 L48 14 L45 17"
                      stroke="#8b5cf6"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M45 43 L48 46 L45 49"
                      stroke="#8b5cf6"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ),
              },
              {
                icon: ArrowDownToLine,
                step: "3",
                title: "Download Merged PDF",
                desc: "Click Merge and instantly download all your PDFs combined into one file.",
                color: "text-green-600",
                bg: "bg-green-50",
                svg: (
                  <svg
                    viewBox="0 0 80 60"
                    className="w-16 h-12 mx-auto mb-3 opacity-90"
                  >
                    {/* Multiple PDFs going into one */}
                    <rect
                      x="4"
                      y="6"
                      width="16"
                      height="20"
                      rx="2"
                      fill="#bbf7d0"
                      stroke="#4ade80"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="4"
                      y="34"
                      width="16"
                      height="20"
                      rx="2"
                      fill="#bbf7d0"
                      stroke="#4ade80"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="22"
                      y="20"
                      width="16"
                      height="20"
                      rx="2"
                      fill="#86efac"
                      stroke="#22c55e"
                      strokeWidth="1.5"
                    />
                    {/* Arrow pointing right */}
                    <path
                      d="M40 30 L52 30"
                      stroke="#16a34a"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M48 25 L53 30 L48 35"
                      stroke="#16a34a"
                      strokeWidth="2.5"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Final merged PDF */}
                    <rect
                      x="55"
                      y="10"
                      width="20"
                      height="40"
                      rx="3"
                      fill="#4ade80"
                      stroke="#16a34a"
                      strokeWidth="2"
                    />
                    <line
                      x1="60"
                      y1="22"
                      x2="70"
                      y2="22"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="60"
                      y1="27"
                      x2="70"
                      y2="27"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="60"
                      y1="32"
                      x2="66"
                      y2="32"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-white border rounded-xl p-5 text-center"
                >
                  {item.svg}
                  <div
                    className={`inline-flex items-center gap-1.5 ${item.bg} ${item.color} text-xs font-bold px-3 py-1 rounded-full mb-3`}
                  >
                    <Icon size={12} />
                    Step {item.step}
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm sm:text-base mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Features */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 text-center">
            Why Use ModifyPDF to Merge PDFs?
          </h2>
          <p className="text-gray-500 text-sm text-center mb-6">
            The simplest and most reliable free PDF merger online.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border rounded-xl p-4 flex gap-3 items-start hover:shadow-sm transition-shadow"
                >
                  <div
                    className={`${item.bg} ${item.color} p-2.5 rounded-lg shrink-0`}
                  >
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm sm:text-base mb-0.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Use cases */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 text-center">
            Popular Use Cases
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {useCases.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="bg-white border rounded-xl p-4 text-center hover:shadow-sm transition-shadow"
                >
                  <div
                    className={`${item.bg} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3`}
                  >
                    <Icon size={22} />
                  </div>
                  <p className="font-semibold text-gray-800 text-xs sm:text-sm">
                    {item.label}
                  </p>
                  <p className="text-xs text-gray-400 mt-1 hidden sm:block">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <div className="flex flex-col gap-3">
            {faqs.map((item, i) => (
              <div
                key={i}
                className="bg-white border rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-3
                             px-4 sm:px-5 py-4 text-left touch-manipulation"
                >
                  <div className="flex items-center gap-3">
                    <Files size={15} className="text-blue-500 shrink-0" />
                    <span className="font-medium text-sm sm:text-base text-gray-800">
                      {item.q}
                    </span>
                  </div>
                  <ChevronDown
                    size={18}
                    className={`text-gray-400 shrink-0 transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-4 sm:px-5 pb-4 animate-fadeIn">
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed pl-7">
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Footer note */}
        <p className="text-xs text-gray-400 text-center pb-8">
          ModifyPDF — Free online PDF tools. No sign-up required.
        </p>
      </div>
    </>
  );
}
