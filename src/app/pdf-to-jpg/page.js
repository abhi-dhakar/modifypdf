// src/app/pdf-to-jpg/page.js
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ToolLayout from "@/components/ToolLayout";
import dynamic from "next/dynamic";
import { setStoredFiles, setPdfToJpgSettings } from "@/lib/fileStore";
import {
  ShieldCheck,
  Zap,
  Smartphone,
  ImageDown,
  SlidersHorizontal,
  FileSearch,
  ChevronDown,
  Presentation,
  BookImage,
  ScanLine,
  Monitor,
  UploadCloud,
  File as FileIcon,
  Settings2,
  Image as ImageIcon,
  CheckSquare,
  Download,
} from "lucide-react";


const PageSelector = dynamic(() => import("@/components/PageSelector"), {
  ssr: false,
});

export default function PdfToJPG() {
  const [file, setFile] = useState(null);
  const [selectedPages, setSelectedPages] = useState([]);
  const [convertMode, setConvertMode] = useState("all");
  const [format, setFormat] = useState("jpg");
  const [quality, setQuality] = useState(92);
  const [scale, setScale] = useState(2);
  const [openFaq, setOpenFaq] = useState(null);
  const router = useRouter();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setFile(acceptedFiles[0]);
        setSelectedPages([]);
      }
    },
    accept: { "application/pdf": [] },
    multiple: false,
  });

  const handleConvert = () => {
    if (!file) {
      alert("Upload a PDF first");
      return;
    }
    if (convertMode === "selected" && selectedPages.length === 0) {
      alert("Select at least one page");
      return;
    }
    setStoredFiles([file]);
    setPdfToJpgSettings({
      format,
      quality: quality / 100,
      scale,
      selectedPages: convertMode === "selected" ? selectedPages : [],
    });
    router.push("/pdf-to-jpg/processing");
  };

  const handleModeChange = (newMode) => {
    setConvertMode(newMode);
    setSelectedPages([]);
  };

  const removeFile = () => {
    setFile(null);
    setSelectedPages([]);
  };

  const getQualityLabel = (val) => {
    if (val <= 30) return "Low";
    if (val <= 60) return "Medium";
    if (val <= 80) return "Good";
    if (val <= 95) return "High";
    return "Maximum";
  };

  const scaleLabels = {
    1: "72 DPI — Small",
    2: "144 DPI — Medium",
    3: "216 DPI — Large",
    4: "288 DPI — HD",
  };

  const features = [
    {
      icon: ShieldCheck,
      title: "100% Private",
      desc: "Files deleted immediately. Never stored or shared.",
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      icon: Zap,
      title: "Fast Conversion",
      desc: "Convert entire PDF documents to images in seconds.",
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      icon: SlidersHorizontal,
      title: "Quality Control",
      desc: "Choose resolution from 72 DPI up to 288 DPI HD output.",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: FileSearch,
      title: "Select Pages",
      desc: "Convert all pages or hand-pick specific pages to extract.",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      icon: ImageDown,
      title: "JPG & PNG Output",
      desc: "Choose between compressed JPG or lossless PNG format.",
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      icon: Smartphone,
      title: "Mobile Optimized",
      desc: "Works perfectly on phones and tablets. No app needed.",
      color: "text-pink-600",
      bg: "bg-pink-50",
    },
  ];

  const faqs = [
    {
      q: "What is the output image quality?",
      a: "You can control quality from 10% to 100%. For JPG, higher quality means larger files but sharper images. PNG is always lossless — perfect quality regardless of settings.",
    },
    {
      q: "What resolution should I choose?",
      a: "144 DPI (Medium) is recommended for most uses. Choose 288 DPI (HD) for printing or presentations where sharpness is critical.",
    },
    {
      q: "Can I convert only specific pages?",
      a: "Yes! Switch to 'Selected Pages' mode and click the pages you want. Only those pages will be converted to images.",
    },
    {
      q: "What's the difference between JPG and PNG?",
      a: "JPG is smaller in file size and great for sharing. PNG is lossless with perfect quality, ideal for documents with text or diagrams.",
    },
    {
      q: "Will the converted images have watermarks?",
      a: "Never. ModifyPDF is completely free with no watermarks, no sign-up, and no limits on conversions.",
    },
  ];

  const useCases = [
    {
      icon: Presentation,
      label: "Presentations",
      desc: "Use PDF slides as images in PowerPoint",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: BookImage,
      label: "Thumbnails",
      desc: "Create preview images from PDF pages",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      icon: ScanLine,
      label: "Archiving",
      desc: "Convert scanned PDFs to image format",
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      icon: Monitor,
      label: "Web Use",
      desc: "Embed PDF content directly on websites",
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
  ];

  return (
    <>
      <ToolLayout
        title="PDF to JPG"
        description="Convert PDF pages to high-quality JPG or PNG images instantly."
      >
        {/* Upload area */}
        <div className="w-full text-left">
          {!file ? (
            <div
              {...getRootProps()}
              className={`
                border-2 border-dashed rounded-2xl cursor-pointer
                p-10 sm:p-16 lg:p-20 text-center flex flex-col items-center justify-center
                transition-colors duration-200 min-h-[250px]
                ${
                  isDragActive
                    ? "border-[#87BAC3] bg-blue-50"
                    : "border-gray-300 bg-gray-50 hover:bg-gray-100"
                }
              `}
            >
              <input {...getInputProps()} aria-label="Upload PDF File" />
              <div className="w-16 h-16 bg-white border border-gray-200 text-[#87BAC3] rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-105 transition-transform duration-300">
                <UploadCloud size={30} strokeWidth={2} />
              </div>
              <p className="font-bold text-lg sm:text-xl text-gray-900 mb-2">
                Drag & drop a PDF file here
              </p>
              <p className="text-gray-500 text-sm sm:text-base">
                or click to browse
              </p>
              <button className="mt-6 bg-[#87BAC3] text-black px-8 py-3 rounded-xl text-sm sm:text-base font-bold shadow-md pointer-events-none min-h-[48px]">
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
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Settings */}
              <div className="mt-6 bg-white border border-gray-200 shadow-sm rounded-2xl p-5 sm:p-6 text-left">
                <div className="flex items-center gap-2 mb-5">
                  <Settings2 size={20} className="text-[#87BAC3]" />
                  <p className="text-base font-bold text-gray-900">
                    Output Settings
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* Format */}
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-3">
                      Format
                    </label>
                    <div className="flex gap-2">
                      {["jpg", "png"].map((f) => (
                        <button
                          key={f}
                          onClick={() => setFormat(f)}
                          // ✅ FIXED: Min height for touch targets
                          className={`flex-1 py-3 rounded-xl text-sm font-bold border-2 transition-all touch-manipulation min-h-[48px]
                            ${
                              format === f
                                ? "border-[#87BAC3] bg-blue-50 text-black shadow-inner"
                                : "border-gray-200 hover:border-gray-300 text-gray-700"
                            }`}
                        >
                          {f.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quality */}
                  <div>
                    <label className="flex justify-between items-center text-xs font-bold text-gray-500 uppercase tracking-wider block mb-3">
                      <span>Quality</span>
                      <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-md">
                        {quality}% ({getQualityLabel(quality)})
                      </span>
                    </label>
                    <div className="py-1">
                      <input
                        type="range"
                        min="10"
                        max="100"
                        value={quality}
                        onChange={(e) => setQuality(Number(e.target.value))}
                        className="w-full accent-[#87BAC3] h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer disabled:opacity-50"
                        disabled={format === "png"}
                      />
                      <div className="flex justify-between text-[11px] font-bold text-gray-400 mt-2 uppercase">
                        <span>Small Size</span>
                        <span>Best Quality</span>
                      </div>
                      {format === "png" && (
                        <p className="text-xs font-semibold text-gray-500 mt-1">
                          *PNG is always lossless
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Resolution */}
                  <div>
                    <label className="flex justify-between items-center text-xs font-bold text-gray-500 uppercase tracking-wider block mb-3">
                      <span>Resolution</span>
                      <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-md">
                        {scaleLabels[scale].split("—")[0]}
                      </span>
                    </label>
                    <div className="py-1">
                      <input
                        type="range"
                        min="1"
                        max="4"
                        step="1"
                        value={scale}
                        onChange={(e) => setScale(Number(e.target.value))}
                        className="w-full accent-[#87BAC3] h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-[11px] font-bold text-gray-400 mt-2 uppercase">
                        <span>Low (72 DPI)</span>
                        <span>HD (288 DPI)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Convert mode */}
              <div className="mt-6 bg-white border border-gray-200 shadow-sm rounded-2xl p-5 sm:p-6 text-left">
                <p className="text-base font-bold text-gray-900 mb-4">
                  Pages to Convert
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  {/* ✅ FIXED: Touch targets min-h-[60px] */}
                  <button
                    onClick={() => handleModeChange("all")}
                    className={`flex-1 p-4 rounded-xl border-2 text-left transition-all touch-manipulation min-h-[60px]
                      ${
                        convertMode === "all"
                          ? "border-[#87BAC3] bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                  >
                    <div className="flex items-center gap-2 font-bold text-base mb-1 text-gray-900">
                      <ImageIcon
                        size={18}
                        className={
                          convertMode === "all"
                            ? "text-[#87BAC3]"
                            : "text-gray-500"
                        }
                      />
                      All Pages
                    </div>
                    <span className="block text-sm text-gray-500">
                      Convert every page to an image
                    </span>
                  </button>
                  <button
                    onClick={() => handleModeChange("selected")}
                    className={`flex-1 p-4 rounded-xl border-2 text-left transition-all touch-manipulation min-h-[60px]
                      ${
                        convertMode === "selected"
                          ? "border-[#87BAC3] bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                  >
                    <div className="flex items-center gap-2 font-bold text-base mb-1 text-gray-900">
                      <CheckSquare
                        size={18}
                        className={
                          convertMode === "selected"
                            ? "text-[#87BAC3]"
                            : "text-gray-500"
                        }
                      />
                      Selected Pages
                    </div>
                    <span className="block text-sm text-gray-500">
                      Pick exactly which pages to extract
                    </span>
                  </button>
                </div>
              </div>

              {/* Page selector */}
              {convertMode === "selected" && (
                <div className="mt-6 bg-white border border-gray-200 shadow-sm rounded-2xl p-5">
                  <PageSelector
                    file={file}
                    mode="extract"
                    selectedPages={selectedPages}
                    setSelectedPages={setSelectedPages}
                  />
                </div>
              )}

              {/* Convert button */}
              <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
                {/* ✅ FIXED: Big touch target min-h-[54px] */}
                <button
                  onClick={handleConvert}
                  disabled={
                    convertMode === "selected" && selectedPages.length === 0
                  }
                  className={`w-full sm:w-auto px-8 py-4 min-h-[54px] rounded-xl font-bold text-base transition-all touch-manipulation shadow-md
                    ${
                      convertMode === "all" || selectedPages.length > 0
                        ? "bg-[#87BAC3] text-black hover:bg-[#6a9aa8] active:scale-[0.98]"
                        : "bg-blue-300 text-white cursor-not-allowed shadow-none"
                    }`}
                >
                  {convertMode === "all"
                    ? `Convert All to ${format.toUpperCase()}`
                    : `Convert ${selectedPages.length} Page${selectedPages.length !== 1 ? "s" : ""} to ${format.toUpperCase()}`}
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
            How to Convert PDF to JPG
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                step: "1",
                title: "Upload Your PDF",
                desc: "Drag & drop your PDF or tap to browse. Works with any PDF document.",
                icon: UploadCloud,
                color: "text-blue-600",
                bg: "bg-blue-50",
              },
              {
                step: "2",
                title: "Choose Settings",
                desc: "Pick JPG or PNG format, set your preferred quality and resolution up to 288 DPI.",
                icon: Settings2,
                color: "text-purple-600",
                bg: "bg-purple-50",
              },
              {
                step: "3",
                title: "Download Images",
                desc: "Pages are converted to images instantly and downloaded as a ZIP file.",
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
              Why Use ModifyPDF to Convert?
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              High-quality image extraction with full control over output
              settings.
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

        {/* JPG vs PNG comparison */}
        <section className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">
            JPG vs PNG — Which Should You Choose?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {[
              {
                format: "JPG",
                icon: ImageIcon,
                color: "text-blue-600",
                bg: "bg-blue-50",
                border: "border-blue-200",
                pros: [
                  "Smaller file size",
                  "Great for photos",
                  "Widely supported",
                  "Easy to share via email",
                ],
                cons: ["Lossy compression", "Not ideal for text-heavy pages"],
                bestFor: "Photos, scanned pages, sharing online",
              },
              {
                format: "PNG",
                icon: ImageDown,
                color: "text-purple-600",
                bg: "bg-purple-50",
                border: "border-purple-200",
                pros: [
                  "Lossless — perfect quality",
                  "Crisp text and diagrams",
                  "Transparent background support",
                  "Ideal for printing",
                ],
                cons: ["Larger file size", "Takes more storage space"],
                bestFor: "Documents with text, diagrams, presentations",
              },
            ].map((item) => (
              <div
                key={item.format}
                className={`bg-white border-2 ${item.border} rounded-2xl p-6 shadow-sm`}
              >
                <div
                  className={`inline-flex items-center gap-2 ${item.bg} ${item.color} px-4 py-2 rounded-xl text-base font-bold mb-5`}
                >
                  <item.icon size={20} /> {item.format} Format
                </div>
                <div className="mb-4">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                    Pros
                  </p>
                  <ul className="flex flex-col gap-2">
                    {item.pros.map((p) => (
                      <li
                        key={p}
                        className="flex items-start gap-2 text-sm sm:text-base text-gray-700 font-medium"
                      >
                        <span className="text-green-500 font-bold mt-0.5">
                          ✓
                        </span>{" "}
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mb-5">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                    Cons
                  </p>
                  <ul className="flex flex-col gap-2">
                    {item.cons.map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-2 text-sm sm:text-base text-gray-700 font-medium"
                      >
                        <span className="text-red-400 font-bold mt-0.5">✗</span>{" "}
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  className={`${item.bg} rounded-xl px-4 py-3 border ${item.border}`}
                >
                  <p className="text-sm text-gray-700">
                    <span className={`font-bold ${item.color}`}>
                      Best for:{" "}
                    </span>
                    {item.bestFor}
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
          <div className="flex flex-col gap-3 max-w-3xl mx-auto">
            {faqs.map((item, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  // ✅ FIXED: Min height 54px for touch targets
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left touch-manipulation min-h-[54px]"
                  aria-expanded={openFaq === i}
                >
                  <div className="flex items-center gap-3">
                    <ImageDown size={20} className="text-blue-500 shrink-0" />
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
