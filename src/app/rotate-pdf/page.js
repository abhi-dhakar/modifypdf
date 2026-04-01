// src/app/rotate-pdf/page.js
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ToolLayout from "@/components/ToolLayout";
import { setStoredFiles, setRotateSettings } from "@/lib/fileStore";
import dynamic from "next/dynamic";


const RotatePageSelector = dynamic(
  () => import("@/components/RotatePageSelector"),
  { ssr: false },
);

import {
  ShieldCheck,
  Zap,
  Smartphone,
  RotateCw,
  MousePointerClick,
  Download,
  ChevronDown,
  FileText,
  Scan,
  Printer,
  Layout,
  UploadCloud,
  File as FileIcon,
} from "lucide-react";

export default function RotatePDF() {
  const [file, setFile] = useState(null);
  const [rotations, setRotations] = useState({});
  const [openFaq, setOpenFaq] = useState(null);
  const router = useRouter();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setFile(acceptedFiles[0]);
        setRotations({});
      }
    },
    accept: { "application/pdf": [".pdf"] },
    multiple: false,
  });

  const handleRotate = () => {
    if (!file) {
      alert("Upload a PDF first");
      return;
    }
    if (Object.keys(rotations).length === 0) {
      alert("Please rotate at least one page");
      return;
    }
    setStoredFiles([file]);
    setRotateSettings({ rotations });
    router.push("/rotate-pdf/processing");
  };

  const removeFile = () => {
    setFile(null);
    setRotations({});
  };

  const rotatedCount = Object.keys(rotations).length;

  const features = [
    {
      icon: RotateCw,
      title: "Per-Page Control",
      desc: "Rotate individual pages independently — no need to rotate the whole document.",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: MousePointerClick,
      title: "Visual Page Preview",
      desc: "See a live thumbnail of each page as you rotate. What you see is what you get.",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      icon: ShieldCheck,
      title: "100% Private",
      desc: "Files are deleted immediately after processing. Never stored or shared.",
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      icon: Zap,
      title: "Instant Processing",
      desc: "Rotations are applied in seconds regardless of document length.",
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      icon: Smartphone,
      title: "Mobile Friendly",
      desc: "Fully optimized for phones and tablets. No app or software required.",
      color: "text-pink-600",
      bg: "bg-pink-50",
    },
    {
      icon: Download,
      title: "Free Download",
      desc: "No watermarks, no sign-up, no limits. Download your rotated PDF instantly.",
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
  ];

  const faqs = [
    {
      q: "Can I rotate only specific pages?",
      a: "Yes! Use the left and right buttons on each page card to rotate individual pages. You can rotate some pages 90°, others 180°, and leave the rest untouched.",
    },
    {
      q: "What rotation angles are supported?",
      a: "You can rotate pages by 90°, 180°, or 270° in either direction. The rotation buttons cycle through these values — just click until you reach the angle you want.",
    },
    {
      q: "Will rotating a PDF reduce its quality?",
      a: "No. Rotation is a metadata operation — the actual content of the PDF is not re-encoded or compressed in any way. Quality is fully preserved.",
    },
    {
      q: "Can I rotate all pages at once?",
      a: "Yes! Use the 'All Left' or 'All Right' buttons at the top to apply the same rotation to every page simultaneously.",
    },
    {
      q: "Is there a page limit for rotation?",
      a: "No limit. You can rotate any number of pages in PDFs up to 100MB in size.",
    },
  ];

  const useCases = [
    {
      icon: Scan,
      label: "Scanned Docs",
      desc: "Fix upside-down scanned documents",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: FileText,
      label: "Contracts",
      desc: "Correct page orientation in contracts",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      icon: Printer,
      label: "Print Ready",
      desc: "Prepare pages for correct printing",
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      icon: Layout,
      label: "Presentations",
      desc: "Fix slide orientation before sharing",
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
  ];

  return (
    <>
      <ToolLayout
        title="Rotate PDF"
        description="Rotate individual pages or all pages of your PDF instantly."
      >
        <div className="w-full text-left">
          {/* Upload area */}
          {!file ? (
            <div
              {...getRootProps()}
              className={`
                border-2 border-dashed rounded-2xl cursor-pointer
                p-10 sm:p-16 lg:p-20 text-center flex flex-col items-center justify-center
                transition-colors duration-200 min-h-[250px]
                ${
                  isDragActive
                    ? "border-[#53629E] bg-orange-50"
                    : "border-gray-300 bg-gray-50 hover:bg-gray-100"
                }
              `}
            >
              <input {...getInputProps()} aria-label="Upload PDF File" />
              <div className="w-16 h-16 bg-white border border-gray-200 text-[#53629E] rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-105 transition-transform duration-300">
                <UploadCloud size={30} strokeWidth={2} />
              </div>
              <p className="font-bold text-lg sm:text-xl text-gray-900 mb-2">
                Drag & drop a PDF file here
              </p>
              <p className="text-gray-500 text-sm sm:text-base">
                or click to browse
              </p>
              <button className="mt-6 bg-[#53629E] text-white px-8 py-3 rounded-xl text-sm sm:text-base font-bold shadow-md pointer-events-none min-h-[48px]">
                Select PDF File
              </button>
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 bg-red-50 text-red-500 rounded-xl flex items-center justify-center shrink-0">
                    <FileIcon size={24} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-gray-900 text-base truncate">
                      {file.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                {/* ✅ FIXED: Touch Target min-h-[44px] */}
                <button
                  onClick={removeFile}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50 px-4 py-2 rounded-xl text-sm font-bold transition-colors touch-manipulation min-h-[44px]"
                >
                  Remove
                </button>
              </div>
            </div>
          )}

          {file && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-6">
              <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-5 sm:p-6">
                <RotatePageSelector
                  file={file}
                  rotations={rotations}
                  setRotations={setRotations}
                />
              </div>

              <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
                {/* ✅ FIXED: Big touch target min-h-[54px] */}
                <button
                  onClick={handleRotate}
                  disabled={rotatedCount === 0}
                  className={`w-full sm:w-auto px-8 py-4 min-h-[54px] rounded-xl font-bold text-base transition-all touch-manipulation shadow-md flex items-center justify-center gap-2
                    ${
                      rotatedCount > 0
                        ? "bg-[#53629E] text-white hover:bg-[#3a4a7d] active:scale-[0.98]"
                        : "bg-gray-300 text-white cursor-not-allowed shadow-none"
                    }`}
                >
                  <RotateCw size={18} />
                  Apply Rotation ({rotatedCount} page
                  {rotatedCount !== 1 ? "s" : ""})
                </button>
                <button
                  onClick={removeFile}
                  className="text-gray-500 hover:text-red-600 font-bold text-sm underline transition-colors touch-manipulation min-h-[48px] px-4"
                >
                  Start over
                </button>
              </div>
            </div>
          )}
        </div>
      </ToolLayout>

      {/* ━━ SEO Content Section ━━ */}
      <article className="max-w-5xl mx-auto mt-12 sm:mt-16 px-4">
        {/* How it works */}
        <section className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">
            How to Rotate a PDF
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                step: "1",
                title: "Upload Your PDF",
                desc: "Drag & drop your PDF or tap to browse. All pages load as visual thumbnails.",
                icon: UploadCloud,
                color: "text-blue-600",
                bg: "bg-blue-50",
              },
              {
                step: "2",
                title: "Rotate Pages",
                desc: "Click Left or Right on individual pages, or use 'All Left / All Right' for the whole document.",
                icon: RotateCw,
                color: "text-purple-600",
                bg: "bg-purple-50",
              },
              {
                step: "3",
                title: "Download PDF",
                desc: "Click Apply Rotation and download your corrected PDF instantly — no quality loss.",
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
              Why Use ModifyPDF to Rotate PDFs?
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Precise page-by-page rotation with a live visual preview.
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

        {/* Rotation angles visual */}
        <section className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">
            Supported Rotation Angles
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              {
                angle: 0,
                label: "0°",
                desc: "Original",
                color: "text-gray-600",
                bg: "bg-gray-50",
                border: "border-gray-200",
              },
              {
                angle: 90,
                label: "90°",
                desc: "Quarter turn right",
                color: "text-blue-600",
                bg: "bg-blue-50",
                border: "border-blue-200",
              },
              {
                angle: 180,
                label: "180°",
                desc: "Upside down",
                color: "text-purple-600",
                bg: "bg-purple-50",
                border: "border-purple-200",
              },
              {
                angle: 270,
                label: "270°",
                desc: "Quarter turn left",
                color: "text-green-600",
                bg: "bg-green-50",
                border: "border-green-200",
              },
            ].map((item) => (
              <div
                key={item.angle}
                className={`bg-white border-2 ${item.border} shadow-sm rounded-2xl p-5 text-center`}
              >
                <div
                  className={`w-14 h-20 mx-auto mb-4 ${item.bg} border-2 ${item.border} rounded-xl flex items-center justify-center transition-transform duration-500`}
                  style={{ transform: `rotate(${item.angle}deg)` }}
                >
                  <div className="flex flex-col gap-1.5 w-8">
                    <div
                      className={`h-1.5 rounded-full ${item.color.replace("text", "bg")}`}
                    />
                    <div
                      className={`h-1.5 rounded-full ${item.color.replace("text", "bg")} w-5`}
                    />
                    <div
                      className={`h-1.5 rounded-full ${item.color.replace("text", "bg")}`}
                    />
                  </div>
                </div>
                <p className={`font-bold text-xl ${item.color}`}>
                  {item.label}
                </p>
                <p className="text-sm font-medium text-gray-500 mt-1">
                  {item.desc}
                </p>
              </div>
            ))}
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
          <div className="flex flex-col gap-3 max-w-3xl mx-auto">
            {faqs.map((item, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left touch-manipulation min-h-[54px]"
                  aria-expanded={openFaq === i}
                >
                  <div className="flex items-center gap-3">
                    <RotateCw size={20} className="text-blue-500 shrink-0" />
                    <span className="font-bold text-base text-gray-900">
                      {item.q}
                    </span>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`text-gray-400 shrink-0 transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 pt-1 animate-in fade-in duration-200">
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed pl-8">
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Footer note */}
        <p className="text-sm text-gray-500 font-medium text-center pb-8 border-t border-gray-200 pt-8">
          ModifyPDF — Free online PDF tools. No sign-up required.
        </p>
      </article>
    </>
  );
}
