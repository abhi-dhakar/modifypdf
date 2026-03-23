// src/app/pdf-to-jpg/page.js
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ToolLayout from "@/components/ToolLayout";
import dynamic from "next/dynamic";

const PageSelector = dynamic(() => import("@/components/PageSelector"), {
  ssr: false,
});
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
} from "lucide-react";

export const metadata = {
  title: "PDF to JPG Converter Online Free - ModifyPDF",
  description:
    "Convert PDF to JPG images instantly. Free, fast, secure, and no watermark.",
  alternates: {
    canonical: "/pdf-to-jpg",
  },
};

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
      color: "text-yellow-600",
      bg: "bg-yellow-50",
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
      a: "144 DPI (2x) is recommended for most uses. Choose 288 DPI (4x) for printing or presentations where sharpness is critical.",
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
    {
      q: "Can I convert a PDF to JPG on my phone?",
      a: "Yes! ModifyPDF is fully optimized for mobile browsers on iOS and Android. No app download required.",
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
      color: "text-yellow-600",
      bg: "bg-yellow-50",
    },
  ];

  return (
    <>
      <ToolLayout
        title="PDF to JPG"
        description="Convert PDF pages to high-quality JPG or PNG images."
      >
        {/* Upload area */}
        {!file ? (
          <div
            {...getRootProps()}
            className={`
              border-2 border-dashed rounded-xl cursor-pointer
              p-8 sm:p-12 lg:p-16 text-center
              transition-colors duration-200
              ${
                isDragActive
                  ? "border-blue-500 bg-blue-50"
                  : "border-blue-400 bg-gray-100 hover:bg-gray-50"
              }
            `}
          >
            <input {...getInputProps()} />
            <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">📄</div>
            <p className="font-medium text-sm sm:text-base">
              Drag & drop a PDF file here
            </p>
            <p className="text-gray-500 mt-2 text-xs sm:text-sm">
              or tap to select file
            </p>
            <p className="sm:hidden text-xs text-blue-500 mt-3 font-medium">
              Tap anywhere to browse
            </p>
          </div>
        ) : (
          <div className="bg-white border rounded-lg p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-medium text-sm sm:text-base truncate">
                {file.name}
              </p>
              <p className="text-xs sm:text-sm text-gray-400">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <button
              onClick={removeFile}
              className="text-red-500 hover:text-red-700 text-sm underline shrink-0 touch-manipulation"
            >
              Remove
            </button>
          </div>
        )}

        {file && (
          <>
            {/* Settings */}
            <div className="mt-6 bg-white border rounded-lg p-4 sm:p-5">
              <p className="text-sm font-medium text-gray-700 mb-4">Settings</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                {/* Format */}
                <div>
                  <label className="text-xs text-gray-500 block mb-2">
                    Format
                  </label>
                  <div className="flex gap-2">
                    {["jpg", "png"].map((f) => (
                      <button
                        key={f}
                        onClick={() => setFormat(f)}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium border-2 transition-all touch-manipulation
                          ${
                            format === f
                              ? "border-blue-500 bg-blue-50 text-blue-700"
                              : "border-gray-200 hover:border-gray-400 text-gray-600"
                          }`}
                      >
                        {f.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quality */}
                <div>
                  <label className="text-xs text-gray-500 block mb-2">
                    Quality: {quality}% — {getQualityLabel(quality)}
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={quality}
                    onChange={(e) => setQuality(Number(e.target.value))}
                    className="w-full"
                    disabled={format === "png"}
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                    <span>Small file</span>
                    <span>Best quality</span>
                  </div>
                  {format === "png" && (
                    <p className="text-[10px] text-gray-400 mt-1">
                      PNG is always lossless
                    </p>
                  )}
                </div>

                {/* Resolution */}
                <div>
                  <label className="text-xs text-gray-500 block mb-2">
                    Resolution: {scaleLabels[scale]}
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="4"
                    step="1"
                    value={scale}
                    onChange={(e) => setScale(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                    <span>72 DPI</span>
                    <span>288 DPI</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Convert mode */}
            <div className="mt-6 bg-white border rounded-lg p-4">
              <p className="text-sm font-medium text-gray-700 mb-3">
                Pages to Convert
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => handleModeChange("all")}
                  className={`flex-1 p-3 rounded-lg border-2 text-sm font-medium transition-all text-left touch-manipulation
                    ${
                      convertMode === "all"
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-gray-200 hover:border-gray-400 text-gray-600"
                    }`}
                >
                  🖼️ All Pages
                  <span className="block text-xs font-normal mt-1 text-gray-400">
                    Convert every page to an image
                  </span>
                </button>
                <button
                  onClick={() => handleModeChange("selected")}
                  className={`flex-1 p-3 rounded-lg border-2 text-sm font-medium transition-all text-left touch-manipulation
                    ${
                      convertMode === "selected"
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-gray-200 hover:border-gray-400 text-gray-600"
                    }`}
                >
                  ✅ Selected Pages
                  <span className="block text-xs font-normal mt-1 text-gray-400">
                    Pick which pages to convert
                  </span>
                </button>
              </div>
            </div>

            {/* Page selector */}
            {convertMode === "selected" && (
              <PageSelector
                file={file}
                mode="extract"
                selectedPages={selectedPages}
                setSelectedPages={setSelectedPages}
              />
            )}

            {/* Convert button */}
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                onClick={handleConvert}
                disabled={
                  convertMode === "selected" && selectedPages.length === 0
                }
                className={`px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium transition-colors
                  text-sm sm:text-base touch-manipulation
                  ${
                    convertMode === "all" || selectedPages.length > 0
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-blue-600 text-white opacity-40 cursor-not-allowed"
                  }`}
              >
                {convertMode === "all"
                  ? `Convert All Pages to ${format.toUpperCase()}`
                  : `Convert ${selectedPages.length} Page${selectedPages.length !== 1 ? "s" : ""} to ${format.toUpperCase()}`}
              </button>
              <button
                onClick={removeFile}
                className="text-gray-500 hover:text-red-500 text-sm underline transition-colors touch-manipulation"
              >
                Start over
              </button>
            </div>
          </>
        )}
      </ToolLayout>

      {/* ── SEO Content Section ── */}
      <div className="max-w-5xl mx-auto mt-12 sm:mt-16 px-1">
        {/* How it works */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 text-center">
            How to Convert PDF to JPG
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                step: "1",
                title: "Upload Your PDF",
                desc: "Drag & drop your PDF or tap to browse. Works with any PDF — scanned, text, or image-based.",
                color: "text-blue-600",
                bg: "bg-blue-50",
                svg: (
                  <svg
                    viewBox="0 0 80 60"
                    className="w-16 h-12 mx-auto mb-3 opacity-90"
                  >
                    <rect
                      x="18"
                      y="6"
                      width="34"
                      height="44"
                      rx="4"
                      fill="#dbeafe"
                      stroke="#93c5fd"
                      strokeWidth="2"
                    />
                    <rect
                      x="24"
                      y="6"
                      width="34"
                      height="44"
                      rx="4"
                      fill="#bfdbfe"
                      stroke="#60a5fa"
                      strokeWidth="2"
                    />
                    <line
                      x1="30"
                      y1="20"
                      x2="52"
                      y2="20"
                      stroke="#93c5fd"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="30"
                      y1="26"
                      x2="52"
                      y2="26"
                      stroke="#93c5fd"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="30"
                      y1="32"
                      x2="44"
                      y2="32"
                      stroke="#93c5fd"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <circle cx="58" cy="46" r="10" fill="#3b82f6" />
                    <line
                      x1="58"
                      y1="41"
                      x2="58"
                      y2="46"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="54"
                      y1="44"
                      x2="58"
                      y2="48"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="62"
                      y1="44"
                      x2="58"
                      y2="48"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
              },
              {
                step: "2",
                title: "Choose Settings",
                desc: "Pick JPG or PNG format, set your preferred quality and resolution up to 288 DPI.",
                color: "text-purple-600",
                bg: "bg-purple-50",
                svg: (
                  <svg
                    viewBox="0 0 80 60"
                    className="w-16 h-12 mx-auto mb-3 opacity-90"
                  >
                    <rect
                      x="8"
                      y="14"
                      width="64"
                      height="8"
                      rx="4"
                      fill="#ede9fe"
                      stroke="#a78bfa"
                      strokeWidth="1.5"
                    />
                    <circle cx="30" cy="18" r="6" fill="#8b5cf6" />
                    <rect
                      x="8"
                      y="30"
                      width="64"
                      height="8"
                      rx="4"
                      fill="#ede9fe"
                      stroke="#a78bfa"
                      strokeWidth="1.5"
                    />
                    <circle cx="52" cy="34" r="6" fill="#8b5cf6" />
                    <rect
                      x="8"
                      y="46"
                      width="64"
                      height="8"
                      rx="4"
                      fill="#ede9fe"
                      stroke="#a78bfa"
                      strokeWidth="1.5"
                    />
                    <circle cx="20" cy="50" r="6" fill="#8b5cf6" />
                  </svg>
                ),
              },
              {
                step: "3",
                title: "Download Images",
                desc: "Each PDF page becomes a separate image file, downloaded instantly as a ZIP archive.",
                color: "text-green-600",
                bg: "bg-green-50",
                svg: (
                  <svg
                    viewBox="0 0 80 60"
                    className="w-16 h-12 mx-auto mb-3 opacity-90"
                  >
                    <rect
                      x="6"
                      y="8"
                      width="22"
                      height="18"
                      rx="3"
                      fill="#bbf7d0"
                      stroke="#4ade80"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="32"
                      y="8"
                      width="22"
                      height="18"
                      rx="3"
                      fill="#86efac"
                      stroke="#22c55e"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="6"
                      y="32"
                      width="22"
                      height="18"
                      rx="3"
                      fill="#86efac"
                      stroke="#22c55e"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="32"
                      y="32"
                      width="22"
                      height="18"
                      rx="3"
                      fill="#4ade80"
                      stroke="#16a34a"
                      strokeWidth="1.5"
                    />
                    {/* Mountain image icons */}
                    <path
                      d="M10 22 L16 14 L22 22"
                      fill="#4ade80"
                      stroke="none"
                    />
                    <path
                      d="M36 22 L42 14 L48 22"
                      fill="#22c55e"
                      stroke="none"
                    />
                    {/* ZIP arrow */}
                    <rect
                      x="58"
                      y="20"
                      width="16"
                      height="20"
                      rx="3"
                      fill="#16a34a"
                      stroke="#15803d"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="66"
                      y1="26"
                      x2="66"
                      y2="32"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M62 30 L66 34 L70 30"
                      stroke="white"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ),
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white border rounded-xl p-5 text-center"
              >
                {item.svg}
                <div
                  className={`inline-flex items-center gap-1.5 ${item.bg} ${item.color} text-xs font-bold px-3 py-1 rounded-full mb-3`}
                >
                  Step {item.step}
                </div>
                <h3 className="font-semibold text-gray-800 text-sm sm:text-base mb-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 text-center">
            Why Use ModifyPDF for PDF to JPG?
          </h2>
          <p className="text-gray-500 text-sm text-center mb-6">
            High-quality image extraction with full control over output
            settings.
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

        {/* JPG vs PNG comparison */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 text-center">
            JPG vs PNG — Which Should You Choose?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                format: "JPG",
                emoji: "🖼️",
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
                emoji: "🎨",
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
                className={`bg-white border-2 ${item.border} rounded-xl p-5`}
              >
                <div
                  className={`inline-flex items-center gap-2 ${item.bg} ${item.color} px-3 py-1.5 rounded-full text-sm font-bold mb-4`}
                >
                  <span>{item.emoji}</span> {item.format}
                </div>
                <div className="mb-3">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Pros
                  </p>
                  <ul className="flex flex-col gap-1">
                    {item.pros.map((p) => (
                      <li
                        key={p}
                        className="flex items-start gap-2 text-xs sm:text-sm text-gray-700"
                      >
                        <span className="text-green-500 mt-0.5">✓</span> {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mb-3">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Cons
                  </p>
                  <ul className="flex flex-col gap-1">
                    {item.cons.map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-2 text-xs sm:text-sm text-gray-700"
                      >
                        <span className="text-red-400 mt-0.5">✗</span> {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`${item.bg} rounded-lg px-3 py-2`}>
                  <p className="text-xs text-gray-500">
                    <span className={`font-semibold ${item.color}`}>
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
                  className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-4 text-left touch-manipulation"
                >
                  <div className="flex items-center gap-3">
                    <ImageDown size={15} className="text-blue-500 shrink-0" />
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
