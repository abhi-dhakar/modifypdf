"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ToolLayout from "@/components/ToolLayout";
import FaqAccordion from "@/components/FaqAccordion";
import dynamic from "next/dynamic";
import { setStoredFiles, setPdfToJpgSettings } from "@/lib/fileStore";
import { useSidebar } from "@/components/SidebarContext";
import {
  ShieldCheck,
  Zap,
  Smartphone,
  ImageDown,
  SlidersHorizontal,
  FileSearch,
  Presentation,
  BookImage,
  ScanLine,
  Monitor,
  UploadCloud,
  Settings2,
  Image as ImageIcon,
  CheckSquare,
  Download,
  AlertCircle,
  Loader2,
  X,
  ChevronDown,
  FilePlus2,
} from "lucide-react";

const PageSelector = dynamic(() => import("@/components/PageSelector"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center py-16">
      <Loader2 size={28} className="animate-spin text-gray-400" />
    </div>
  ),
});

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const HOW_IT_WORKS = [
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
];

const FEATURES = [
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

const USE_CASES = [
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

const JPG_VS_PNG = [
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
];

const FAQS = [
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

const SCALE_LABELS = {
  1: "72 DPI — Small",
  2: "144 DPI — Medium",
  3: "216 DPI — Large",
  4: "288 DPI — HD",
};

const getQualityLabel = (val) => {
  if (val <= 30) return "Low";
  if (val <= 60) return "Medium";
  if (val <= 80) return "Good";
  if (val <= 95) return "High";
  return "Maximum";
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function PdfToJPGPage() {
  const [file, setFile] = useState(null);
  const [selectedPages, setSelectedPages] = useState([]);
 const [convertMode, setConvertMode] = useState("selected");
  const [format, setFormat] = useState("jpg");
  const [quality, setQuality] = useState(92);
  const [scale, setScale] = useState(2);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const router = useRouter();
  const { isCollapsed } = useSidebar();
  const settingsRef = useRef(null);

  const hasFile = Boolean(file);
  const canConvert = convertMode === "all" || selectedPages.length > 0;

 useEffect(() => {
   if (!showSettings) return;
   const handleClick = (e) => {
     // Close if click is outside the dropdown AND outside the trigger button
     if (settingsRef.current && !settingsRef.current.contains(e.target)) {
       // Check if the click target is the settings button itself
       const settingsBtn = document.querySelector('[aria-haspopup="true"]');
       if (settingsBtn && settingsBtn.contains(e.target)) return;
       setShowSettings(false);
     }
   };
   document.addEventListener("mousedown", handleClick);
   document.addEventListener("touchstart", handleClick);
   return () => {
     document.removeEventListener("mousedown", handleClick);
     document.removeEventListener("touchstart", handleClick);
   };
 }, [showSettings]);

  // ---------------------------------------------------------------------------
  // Dropzone
  // ---------------------------------------------------------------------------
  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    setError(null);
    if (rejectedFiles.length > 0) {
      setError("Only PDF files are accepted.");
      return;
    }
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      setSelectedPages([]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    multiple: false,
  });

  // ---------------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------------
  const handleModeChange = useCallback((newMode) => {
    setConvertMode(newMode);
    setSelectedPages([]);
    setError(null);
  }, []);

  const removeFile = useCallback(() => {
    setFile(null);
    setSelectedPages([]);
    setError(null);
    setShowSettings(false);
  }, []);

  const handleConvert = useCallback(() => {
    if (!file) {
      setError("Upload a PDF first.");
      return;
    }
    if (convertMode === "selected" && selectedPages.length === 0) {
      setError("Select at least one page.");
      return;
    }
    setError(null);
    setIsLoading(true);
    setStoredFiles([file]);
    setPdfToJpgSettings({
      format,
      quality: quality / 100,
      scale,
      selectedPages: convertMode === "selected" ? selectedPages : [],
    });
    router.push("/pdf-to-jpg/processing");
  }, [file, convertMode, selectedPages, format, quality, scale, router]);

  // Settings summary badge
  const settingsSummary = (() => {
    const parts = [format.toUpperCase()];
    parts.push(SCALE_LABELS[scale].split("—")[0].trim());
    if (format === "jpg") parts.push(`${quality}%`);
    return parts.join(" · ");
  })();

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
    <>
      {/* ── FIXED TOP NAVBAR ─────────────────────────────────────────── */}
      {hasFile && (
        <>
          {/* ── FIXED NAVBAR ─── */}
          <div
            className={`
        fixed right-0 z-40
        bg-white/95 backdrop-blur-md
        border-b border-gray-200 shadow-sm
        flex items-center
        px-3 sm:px-5
        transition-[left] duration-300 ease-in-out
        top-[60px] left-0
        md:top-0
        ${isCollapsed ? "md:left-[80px]" : "md:left-[220px]"}
      `}
          >
            <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 py-2">
              {/* Left: mode tabs */}
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                {[
                  { key: "selected", icon: CheckSquare, label: "Select Pages" },
                  { key: "all", icon: ImageIcon, label: "All Pages" },
                ].map(({ key, icon: Icon, label }) => (
                  <button
                    key={key}
                    onClick={() => handleModeChange(key)}
                    className={`
                flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                text-xs font-bold whitespace-nowrap transition-all min-h-[34px]
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87BAC3]
                ${
                  convertMode === key
                    ? "bg-[#87BAC3]/20 text-[#4a8a96]"
                    : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                }
              `}
                  >
                    <Icon size={13} aria-hidden="true" />
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                ))}

                {convertMode === "selected" && selectedPages.length > 0 && (
                  <span className="text-[10px] font-bold text-[#4a8a96] bg-[#87BAC3]/10 px-2 py-1 rounded-md">
                    {selectedPages.length} selected
                  </span>
                )}
              </div>

              {/* Right: settings trigger + convert + close */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {/* Settings button — just the trigger, dropdown is OUTSIDE */}
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className={`
              flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded-lg
              text-xs font-bold transition-all
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87BAC3]
              ${
                showSettings
                  ? "bg-[#87BAC3]/20 text-[#4a8a96] border border-[#87BAC3]/40"
                  : "border border-gray-300 text-gray-600 hover:bg-gray-50"
              }
            `}
                  aria-expanded={showSettings}
                  aria-haspopup="true"
                >
                  <Settings2 size={13} aria-hidden="true" />
                  <span className="hidden sm:inline">Settings</span>
                  <span className="hidden md:inline text-[10px] text-gray-400 ml-0.5">
                    ({settingsSummary})
                  </span>
                  <ChevronDown
                    size={11}
                    className={`transition-transform duration-200 ${showSettings ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>

                {/* Convert button */}
                <button
                  onClick={handleConvert}
                  disabled={isLoading || !canConvert}
                  className={`
              flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 min-h-[34px] rounded-lg
              font-bold text-xs sm:text-sm transition-all shadow-sm
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87BAC3]
              ${
                !canConvert
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : isLoading
                    ? "bg-[#87BAC3]/50 text-white cursor-wait"
                    : "bg-[#87BAC3] text-white hover:bg-[#6a9aa8] active:scale-[0.98]"
              }
            `}
                >
                  {isLoading ? (
                    <Loader2
                      size={13}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <FilePlus2 size={13} aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {isLoading
                      ? "Preparing…"
                      : convertMode === "all"
                        ? `Convert All to ${format.toUpperCase()}`
                        : `Convert ${selectedPages.length} to ${format.toUpperCase()}`}
                  </span>
                  <span className="sm:hidden">
                    {isLoading ? "Wait…" : "Convert"}
                  </span>
                </button>

                {/* Close */}
                <button
                  onClick={removeFile}
                  className="text-gray-400 hover:text-red-500 transition-colors min-h-[34px] px-1
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 rounded"
                  aria-label="Remove file"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* ── SETTINGS DROPDOWN — outside the navbar ─── */}
          {showSettings && (
            <div ref={settingsRef}>
              {/* Mobile: centered overlay */}
              <div className="md:hidden">
                <div
                  className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[9998]"
                  onClick={() => setShowSettings(false)}
                  aria-hidden="true"
                />
                <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-none">
                  <div className="w-full max-w-[340px] pointer-events-auto bg-white border border-gray-200 rounded-2xl shadow-2xl p-5">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-sm font-bold text-gray-900">
                        Output Settings
                      </p>
                      <button
                        onClick={() => setShowSettings(false)}
                        className="text-gray-400 hover:text-gray-600 p-1"
                        aria-label="Close"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                          Format
                        </p>
                        <div className="flex gap-2">
                          {["jpg", "png"].map((f) => (
                            <button
                              key={f}
                              onClick={() => setFormat(f)}
                              className={`flex-1 py-2.5 rounded-lg text-sm font-bold border-2 transition-all min-h-[44px]
                          ${format === f ? "border-[#87BAC3] bg-[#87BAC3]/10 text-[#4a8a96]" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}
                            >
                              {f.toUpperCase()}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                            Quality
                          </p>
                          <span className="text-[10px] font-bold text-gray-600 bg-gray-100 px-2 py-0.5 rounded">
                            {quality}% ({getQualityLabel(quality)})
                          </span>
                        </div>
                        <input
                          type="range"
                          min="10"
                          max="100"
                          value={quality}
                          onChange={(e) => setQuality(Number(e.target.value))}
                          disabled={format === "png"}
                          className="w-full accent-[#87BAC3] h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer disabled:opacity-40"
                        />
                        <div className="flex justify-between text-[10px] font-bold text-gray-400 mt-1">
                          <span>Small</span>
                          <span>Best</span>
                        </div>
                        {format === "png" && (
                          <p className="text-[10px] text-gray-400 mt-1">
                            PNG is always lossless
                          </p>
                        )}
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                            Resolution
                          </p>
                          <span className="text-[10px] font-bold text-gray-600 bg-gray-100 px-2 py-0.5 rounded">
                            {SCALE_LABELS[scale].split("—")[0].trim()}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="4"
                          step="1"
                          value={scale}
                          onChange={(e) => setScale(Number(e.target.value))}
                          className="w-full accent-[#87BAC3] h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between text-[10px] font-bold text-gray-400 mt-1">
                          <span>72 DPI</span>
                          <span>288 DPI</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Desktop: anchored below navbar */}
              <div
                className={`
            hidden md:block
            fixed z-50
            top-[52px]
            transition-[right] duration-300
            right-4 lg:right-8
          `}
              >
                <div className="w-[360px] bg-white border border-gray-200 rounded-2xl shadow-2xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-bold text-gray-900">
                      Output Settings
                    </p>
                    <button
                      onClick={() => setShowSettings(false)}
                      className="text-gray-400 hover:text-gray-600 p-1"
                      aria-label="Close"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                        Format
                      </p>
                      <div className="flex gap-2">
                        {["jpg", "png"].map((f) => (
                          <button
                            key={f}
                            onClick={() => setFormat(f)}
                            className={`flex-1 py-2 rounded-lg text-sm font-bold border-2 transition-all min-h-[40px]
                        ${format === f ? "border-[#87BAC3] bg-[#87BAC3]/10 text-[#4a8a96]" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}
                          >
                            {f.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                          Quality
                        </p>
                        <span className="text-[10px] font-bold text-gray-600 bg-gray-100 px-2 py-0.5 rounded">
                          {quality}% ({getQualityLabel(quality)})
                        </span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        value={quality}
                        onChange={(e) => setQuality(Number(e.target.value))}
                        disabled={format === "png"}
                        className="w-full accent-[#87BAC3] h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer disabled:opacity-40"
                      />
                      <div className="flex justify-between text-[10px] font-bold text-gray-400 mt-1">
                        <span>Small Size</span>
                        <span>Best Quality</span>
                      </div>
                      {format === "png" && (
                        <p className="text-[10px] text-gray-400 mt-1">
                          PNG is always lossless
                        </p>
                      )}
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                          Resolution
                        </p>
                        <span className="text-[10px] font-bold text-gray-600 bg-gray-100 px-2 py-0.5 rounded">
                          {SCALE_LABELS[scale].split("—")[0].trim()}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="4"
                        step="1"
                        value={scale}
                        onChange={(e) => setScale(Number(e.target.value))}
                        className="w-full accent-[#87BAC3] h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] font-bold text-gray-400 mt-1">
                        <span>72 DPI</span>
                        <span>288 DPI (HD)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Spacer */}
          <div className="h-[50px]" aria-hidden="true" />
        </>
      )}

      {/* Spacer */}
      {hasFile && <div className="h-[50px]" aria-hidden="true" />}

      <ToolLayout
        title="PDF to JPG"
        description="Convert PDF pages to high-quality JPG or PNG images instantly."
        hideHeader={hasFile}
        noCard={hasFile}
      >
        <div className="w-full text-left">
          {/* Error */}
          {error && (
            <div
              role="alert"
              className="mb-4 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
              <span className="flex-1">{error}</span>
              <button
                onClick={() => setError(null)}
                className="text-red-400 hover:text-red-600 font-bold text-lg"
                aria-label="Dismiss"
              >
                ×
              </button>
            </div>
          )}

          {/* ── EMPTY STATE ──────────────────────────────────────────── */}
          {!hasFile && (
            <div
              {...getRootProps()}
              className={`
                border-2 border-dashed rounded-2xl cursor-pointer
                p-10 sm:p-16 lg:p-20
                text-center flex flex-col items-center justify-center
                transition-colors duration-200 min-h-[280px]
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87BAC3]
                ${
                  isDragActive
                    ? "border-[#87BAC3] bg-teal-50"
                    : "border-gray-300 bg-gray-50 hover:border-gray-400 hover:bg-gray-100"
                }
              `}
            >
              <input
                {...getInputProps()}
                aria-label="Upload PDF to convert to images"
              />

              <div
                className="w-16 h-16 bg-white border border-gray-200 text-[#87BAC3] rounded-2xl flex items-center justify-center mb-5 shadow-sm"
                aria-hidden="true"
              >
                <UploadCloud size={30} strokeWidth={1.5} />
              </div>

              <p className="font-bold text-lg sm:text-xl text-gray-900 mb-2">
                {isDragActive
                  ? "Drop your PDF here"
                  : "Drag & drop a PDF file here"}
              </p>
              <p className="text-gray-500 text-sm sm:text-base mb-8">
                or click the button below to browse
              </p>

              <button
                type="button"
                className="
                  bg-[#87BAC3] text-white px-8 py-3 rounded-xl text-sm sm:text-base
                  font-bold shadow-md min-h-[48px] flex items-center gap-2
                  pointer-events-none select-none
                "
                aria-hidden="true"
                tabIndex={-1}
              >
                Select PDF File
              </button>
            </div>
          )}

          {/* ── ACTIVE STATE ─────────────────────────────────────────── */}
          {hasFile && (
            <div className="space-y-4">
              {/* Mode hint */}
              <div className="bg-teal-50/50 border border-teal-100 rounded-xl px-4 py-3">
                <p className="text-sm text-teal-700 font-medium">
                  {convertMode === "all"
                    ? "All pages will be converted to images and bundled in a ZIP download."
                    : "Click pages below to select which ones to convert to images."}
                </p>
              </div>

              {/* Page selector for selected mode */}
              {convertMode === "selected" && (
                <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-4 sm:p-5">
                  <PageSelector
                    file={file}
                    mode="extract"
                    selectedPages={selectedPages}
                    setSelectedPages={setSelectedPages}
                  />
                </div>
              )}

              {/* All pages confirmation */}
              {convertMode === "all" && (
                <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-8 text-center">
                  <div
                    className="w-16 h-16 bg-teal-50 text-[#87BAC3] rounded-2xl flex items-center justify-center mx-auto mb-4"
                    aria-hidden="true"
                  >
                    <ImageDown size={28} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">
                    Convert All Pages
                  </h3>
                  <p className="text-gray-500 text-sm max-w-md mx-auto mb-2">
                    Every page in{" "}
                    <strong className="text-gray-700">{file.name}</strong> will
                    be converted to {format.toUpperCase()} at{" "}
                    {SCALE_LABELS[scale]}.
                  </p>
                  <p className="text-xs text-gray-400">
                    Click <strong>Convert All</strong> in the toolbar above to
                    start.
                  </p>
                </div>
              )}

              {/* Selection summary — mobile only */}
              {convertMode === "selected" && selectedPages.length > 0 && (
                <div className="flex items-center justify-between bg-teal-50 border border-teal-100 rounded-xl px-4 py-3 md:hidden">
                  <p className="text-sm font-medium text-teal-700">
                    {selectedPages.length} page
                    {selectedPages.length !== 1 ? "s" : ""} selected
                  </p>
                  <button
                    onClick={() => setSelectedPages([])}
                    className="text-xs font-bold text-teal-500 hover:text-teal-700"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </ToolLayout>

      {/* SEO Content */}
      <div className="max-w-5xl mx-auto mt-12 sm:mt-16 px-4">
        <section
          aria-labelledby="how-pdftojpg-heading"
          className="mb-12 sm:mb-16"
        >
          <h2
            id="how-pdftojpg-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center"
          >
            How to Convert PDF to JPG
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-5 list-none">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.step}>
                  <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6 text-center hover:shadow-md transition-shadow h-full">
                    <div
                      className={`w-14 h-14 mx-auto ${item.bg} ${item.color} rounded-full flex items-center justify-center mb-4`}
                      aria-hidden="true"
                    >
                      <Icon size={28} />
                    </div>
                    <div
                      className={`inline-flex items-center ${item.bg} ${item.color} text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wide`}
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
          aria-labelledby="features-pdftojpg-heading"
          className="mb-12 sm:mb-16"
        >
          <div className="text-center mb-8">
            <h2
              id="features-pdftojpg-heading"
              className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3"
            >
              Why Use ModifyPDF to Convert?
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              High-quality image extraction with full control over output
              settings.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 list-none">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className="bg-white border border-gray-200 rounded-2xl p-5 flex gap-4 items-start hover:shadow-sm transition-shadow"
                >
                  <div
                    className={`${item.bg} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center shrink-0`}
                    aria-hidden="true"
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
                </li>
              );
            })}
          </ul>
        </section>

        <section
          aria-labelledby="usecases-pdftojpg-heading"
          className="mb-12 sm:mb-16"
        >
          <h2
            id="usecases-pdftojpg-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center"
          >
            Popular Use Cases
          </h2>
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4 list-none">
            {USE_CASES.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="bg-white border border-gray-200 rounded-2xl p-5 text-center hover:shadow-sm transition-shadow"
                >
                  <div
                    className={`${item.bg} ${item.color} w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-3`}
                    aria-hidden="true"
                  >
                    <Icon size={26} />
                  </div>
                  <p className="font-bold text-gray-900 text-sm sm:text-base mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm text-gray-500 hidden sm:block">
                    {item.desc}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        <section
          aria-labelledby="comparison-heading"
          className="mb-12 sm:mb-16"
        >
          <h2
            id="comparison-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center"
          >
            JPG vs PNG — Which Should You Choose?
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto list-none">
            {JPG_VS_PNG.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.format}
                  className={`bg-white border-2 ${item.border} rounded-2xl p-6 shadow-sm`}
                >
                  <div
                    className={`inline-flex items-center gap-2 ${item.bg} ${item.color} px-4 py-2 rounded-xl text-base font-bold mb-5`}
                  >
                    <Icon size={20} aria-hidden="true" /> {item.format} Format
                  </div>
                  <div className="mb-4">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                      Pros
                    </p>
                    <ul className="flex flex-col gap-2 list-none">
                      {item.pros.map((p) => (
                        <li
                          key={p}
                          className="flex items-start gap-2 text-sm text-gray-700 font-medium"
                        >
                          <span
                            className="text-green-500 font-bold mt-0.5"
                            aria-hidden="true"
                          >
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
                    <ul className="flex flex-col gap-2 list-none">
                      {item.cons.map((c) => (
                        <li
                          key={c}
                          className="flex items-start gap-2 text-sm text-gray-700 font-medium"
                        >
                          <span
                            className="text-red-400 font-bold mt-0.5"
                            aria-hidden="true"
                          >
                            ✗
                          </span>{" "}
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
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="faq-pdftojpg-heading" className="mb-12">
          <h2
            id="faq-pdftojpg-heading"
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
