"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ToolLayout from "@/components/ToolLayout";
import SortableImageList from "@/components/SortableImageList";
import FaqAccordion from "@/components/FaqAccordion";
import { setStoredFiles, setJpgToPdfSettings } from "@/lib/fileStore";
import { useSidebar } from "@/components/SidebarContext";
import {
  ShieldCheck,
  Zap,
  Smartphone,
  ImagePlus,
  SlidersHorizontal,
  Download,
  Layers,
  RotateCw,
  Maximize2,
  Image as ImageIcon,
  Settings2,
  FilePlus2,
  AlertCircle,
  Loader2,
  X,
  FileImage,
  ChevronDown,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Upload Images",
    desc: "Drag & drop your JPG or PNG files, or tap to browse. Add as many as you need.",
    icon: ImagePlus,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    step: "2",
    title: "Reorder & Adjust",
    desc: "Drag to reorder pages, rotate images, and choose your page size and margin.",
    icon: SlidersHorizontal,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    step: "3",
    title: "Download PDF",
    desc: "Click convert and instantly download your images merged into a single PDF.",
    icon: Download,
    color: "text-green-600",
    bg: "bg-green-50",
  },
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "100% Private",
    desc: "Files deleted immediately after conversion. Never stored.",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    desc: "Convert dozens of images to PDF in just seconds.",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: Layers,
    title: "Multi-Image PDF",
    desc: "Combine unlimited images into a single, organized PDF.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: RotateCw,
    title: "Rotate & Reorder",
    desc: "Drag to reorder pages and rotate images before converting.",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: Maximize2,
    title: "Custom Page Size",
    desc: "A4, Letter, fit-to-image and more. Full control over layout.",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    desc: "Works perfectly on phones and tablets. No app needed.",
    color: "text-pink-600",
    bg: "bg-pink-50",
  },
];

const FAQS = [
  {
    q: "What image formats are supported?",
    a: "ModifyPDF supports JPG, JPEG, and PNG formats. You can mix different formats in a single conversion.",
  },
  {
    q: "Can I convert multiple images to one PDF?",
    a: "Yes! Upload as many images as you need. Each image becomes one page in the PDF. You can drag to reorder them before converting.",
  },
  {
    q: "Will my image quality be reduced?",
    a: "No. Images are embedded in the PDF at their original resolution. Quality is fully preserved.",
  },
  {
    q: "Is there a limit on how many images I can convert?",
    a: "You can convert up to 50 images at once. For larger batches, simply run multiple conversions.",
  },
  {
    q: "Can I rotate images before converting?",
    a: "Yes! Each image card has a rotate button. You can rotate individual images 90° at a time before converting.",
  },
  {
    q: "Is my data safe?",
    a: "Absolutely. Files are processed securely and deleted immediately after conversion. We never store or share your images.",
  },
];

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function JpgToPDFPage() {
  const [files, setFiles] = useState([]);
  const [rotations, setRotations] = useState({});
  const [pageSize, setPageSize] = useState("fit");
  const [orientation, setOrientation] = useState("auto");
  const [margin, setMargin] = useState(0);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const router = useRouter();
  const { isCollapsed } = useSidebar();
  const settingsRef = useRef(null);

  const hasFiles = files.length > 0;

  // Close settings dropdown on outside click
  useEffect(() => {
    if (!showSettings) return;
    const handleClick = (e) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target)) {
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
      setError("Only JPG and PNG files are accepted.");
      return;
    }
    if (acceptedFiles.length > 0) {
      setFiles((prev) => [...prev, ...acceptedFiles]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: { "image/jpeg": [".jpg", ".jpeg"], "image/png": [".png"] },
    multiple: true,
    noClick: true,
    noKeyboard: true,
  });

  // ---------------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------------
  const handleClear = useCallback(() => {
    setFiles([]);
    setRotations({});
    setError(null);
    setShowSettings(false);
  }, []);

  const handleConvert = useCallback(() => {
    if (files.length === 0) {
      setError("Upload at least one image.");
      return;
    }
    setError(null);
    setIsLoading(true);
    setStoredFiles(files);
    setJpgToPdfSettings({ pageSize, orientation, margin, rotations });
    router.push("/jpg-to-pdf/processing");
  }, [files, pageSize, orientation, margin, rotations, router]);

  // Settings summary for badge
  const settingsSummary = (() => {
    const parts = [];
    if (pageSize !== "fit") parts.push(pageSize.toUpperCase());
    if (margin > 0) parts.push(`${margin}px`);
    if (orientation !== "auto") parts.push(orientation);
    return parts.length > 0 ? parts.join(" · ") : null;
  })();

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
    <>
      {/* ── FIXED TOP NAVBAR ─────────────────────────────────────────── */}
      {hasFiles && (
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
            {/* Left: file count + add more */}
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#4A70A9] text-white text-[10px] font-black shrink-0"
                aria-hidden="true"
              >
                {files.length}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-gray-700 truncate">
                <span className="hidden sm:inline">
                  {files.length} image{files.length !== 1 ? "s" : ""}
                </span>
                <span className="sm:hidden">{files.length} img</span>
              </span>

              <button
                type="button"
                onClick={open}
                className="
                  flex items-center gap-1
                  px-2.5 py-1.5 min-h-[34px] rounded-lg
                  border border-gray-300 bg-white
                  text-xs font-bold text-gray-700
                  hover:bg-gray-50 hover:border-gray-400
                  transition-colors ml-1
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A70A9]
                "
              >
                <FilePlus2 size={13} aria-hidden="true" />
                <span className="hidden sm:inline">Add</span>
              </button>
            </div>

            {/* Right: settings + convert + close */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Settings dropdown trigger */}
              <div className="relative" ref={settingsRef}>
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className={`
                    flex items-center gap-1
                    px-2.5 py-1.5 min-h-[34px] rounded-lg
                    text-xs font-bold transition-all
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A70A9]
                    ${
                      showSettings
                        ? "bg-[#4A70A9]/10 text-[#4A70A9] border border-[#4A70A9]/30"
                        : "border border-gray-300 text-gray-600 hover:bg-gray-50"
                    }
                  `}
                  aria-expanded={showSettings}
                  aria-haspopup="true"
                >
                  <Settings2 size={13} aria-hidden="true" />
                  <span className="hidden sm:inline">Settings</span>
                  {settingsSummary && (
                    <span className="hidden md:inline text-[10px] text-gray-400 ml-1">
                      ({settingsSummary})
                    </span>
                  )}
                  <ChevronDown
                    size={11}
                    className={`transition-transform duration-200 ${showSettings ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>

                {/* Settings dropdown panel */}
                {showSettings && (
                  <div
                    className="
                      absolute right-0 top-full mt-2 z-50
                      w-[320px] sm:w-[380px]
                      bg-white border border-gray-200 rounded-2xl
                      shadow-2xl p-4 sm:p-5
                      animate-in fade-in slide-in-from-top-2 duration-200
                    "
                  >
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-sm font-bold text-gray-900">
                        Document Settings
                      </p>
                      <button
                        onClick={() => setShowSettings(false)}
                        className="text-gray-400 hover:text-gray-600 p-1"
                        aria-label="Close settings"
                      >
                        <X size={14} />
                      </button>
                    </div>

                    <div className="space-y-4">
                      {/* Page size */}
                      <div>
                        <label
                          htmlFor="dd-page-size"
                          className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1"
                        >
                          Page Size
                        </label>
                        <select
                          id="dd-page-size"
                          value={pageSize}
                          onChange={(e) => setPageSize(e.target.value)}
                          className="w-full border border-gray-200 rounded-xl px-3 h-10 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#4A70A9] bg-white"
                        >
                          <optgroup label="Auto">
                            <option value="fit">Fit to Image</option>
                          </optgroup>
                          <optgroup label="A Series">
                            <option value="a3">A3 — 297 × 420 mm</option>
                            <option value="a4">A4 — 210 × 297 mm</option>
                            <option value="a5">A5 — 148 × 210 mm</option>
                          </optgroup>
                          <optgroup label="B Series">
                            <option value="b4">B4 — 250 × 353 mm</option>
                            <option value="b5">B5 — 176 × 250 mm</option>
                          </optgroup>
                          <optgroup label="US Sizes">
                            <option value="letter">Letter — 8.5 × 11 in</option>
                            <option value="legal">Legal — 8.5 × 14 in</option>
                            <option value="tabloid">
                              Tabloid — 11 × 17 in
                            </option>
                          </optgroup>
                        </select>
                      </div>

                      {/* Orientation */}
                      <div>
                        <label
                          htmlFor="dd-orientation"
                          className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1"
                        >
                          Orientation
                        </label>
                        <select
                          id="dd-orientation"
                          value={orientation}
                          onChange={(e) => setOrientation(e.target.value)}
                          disabled={pageSize === "fit"}
                          className="w-full border border-gray-200 rounded-xl px-3 h-10 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#4A70A9] bg-white disabled:bg-gray-100 disabled:text-gray-400"
                        >
                          <option value="auto">Auto (based on image)</option>
                          <option value="portrait">Portrait ↕</option>
                          <option value="landscape">Landscape ↔</option>
                        </select>
                      </div>

                      {/* Margin */}
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label
                            htmlFor="dd-margin"
                            className="text-[10px] font-bold text-gray-400 uppercase tracking-wider"
                          >
                            Margin
                          </label>
                          <span className="text-[10px] font-bold text-gray-600 bg-gray-100 px-2 py-0.5 rounded">
                            {margin}px
                          </span>
                        </div>
                        <input
                          id="dd-margin"
                          type="range"
                          min="0"
                          max="50"
                          value={margin}
                          onChange={(e) => setMargin(Number(e.target.value))}
                          className="w-full accent-[#4A70A9] h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between text-[10px] font-bold text-gray-400 mt-1">
                          <span>None</span>
                          <span>Large</span>
                        </div>
                      </div>

                      {pageSize !== "fit" && (
                        <div className="bg-blue-50 border border-blue-100 rounded-lg p-2.5 flex items-start gap-2">
                          <Maximize2
                            size={12}
                            className="text-[#4A70A9] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <p className="text-[11px] font-medium text-[#4A70A9]">
                            Images will be centered and scaled to fit the
                            selected page size.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Convert button */}
              <button
                onClick={handleConvert}
                disabled={isLoading || files.length === 0}
                className={`
                  flex items-center gap-1.5
                  px-3 py-1.5 sm:px-4 sm:py-2 min-h-[34px] rounded-lg
                  font-bold text-xs sm:text-sm text-white
                  transition-all shadow-sm
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A70A9]
                  ${
                    isLoading
                      ? "bg-[#4A70A9]/50 cursor-wait"
                      : "bg-[#4A70A9] hover:bg-[#3a5a80] active:scale-[0.98]"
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
                  <FileImage size={13} aria-hidden="true" />
                )}
                <span className="hidden sm:inline">
                  {isLoading ? "Preparing…" : `Convert ${files.length} to PDF`}
                </span>
                <span className="sm:hidden">
                  {isLoading ? "Wait…" : "Convert"}
                </span>
              </button>

              {/* Close */}
              <button
                onClick={handleClear}
                className="
                  text-gray-400 hover:text-red-500
                  transition-colors min-h-[34px] px-1
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 rounded
                "
                aria-label="Clear all images"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Hidden input for Add More */}
          <input {...getInputProps()} aria-label="Add more images" />
        </div>
      )}

      {/* Spacer */}
      {hasFiles && <div className="h-[50px]" aria-hidden="true" />}

      <ToolLayout
        title="JPG to PDF"
        description="Convert JPG and PNG images into a PDF document instantly."
        hideHeader={hasFiles}
        noCard={hasFiles}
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
                className="text-red-400 hover:text-red-600 font-bold text-lg leading-none"
                aria-label="Dismiss"
              >
                ×
              </button>
            </div>
          )}

          {/* ── EMPTY STATE ──────────────────────────────────────────── */}
          {!hasFiles && (
            <div
              {...getRootProps()}
              className={`
                border-2 border-dashed rounded-2xl cursor-pointer
                p-10 sm:p-16 lg:p-20
                text-center flex flex-col items-center justify-center
                transition-colors duration-200 min-h-[280px]
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A70A9]
                ${
                  isDragActive
                    ? "border-[#4A70A9] bg-blue-50"
                    : "border-gray-300 bg-gray-50 hover:border-gray-400 hover:bg-gray-100"
                }
              `}
            >
              <input {...getInputProps()} aria-label="Upload images" />
              <div
                className="w-16 h-16 bg-white border border-gray-200 text-[#4A70A9] rounded-2xl flex items-center justify-center mb-5 shadow-sm"
                aria-hidden="true"
              >
                <ImageIcon size={30} strokeWidth={1.5} />
              </div>
              <p className="font-bold text-lg sm:text-xl text-gray-900 mb-2">
                {isDragActive
                  ? "Drop your images here"
                  : "Drag & drop images here"}
              </p>
              <p className="text-gray-500 text-sm sm:text-base mb-8">
                Supports JPG, JPEG, and PNG
              </p>
              <button
                type="button"
                onClick={open}
                className="bg-[#4A70A9] hover:bg-[#3a5a80] text-white px-8 py-3 rounded-xl text-sm sm:text-base font-bold shadow-md min-h-[48px] flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A70A9] focus-visible:ring-offset-2"
              >
                <FilePlus2 size={20} aria-hidden="true" /> Select Images
              </button>
            </div>
          )}

          {/* ── ACTIVE STATE ─────────────────────────────────────────── */}
          {hasFiles && (
            <SortableImageList
              files={files}
              setFiles={setFiles}
              rotations={rotations}
              setRotations={setRotations}
            />
          )}
        </div>
      </ToolLayout>

      {/* SEO Content */}
      <div className="max-w-5xl mx-auto mt-12 sm:mt-16 px-4">
        <section
          aria-labelledby="how-jpgtopdf-heading"
          className="mb-12 sm:mb-16"
        >
          <h2
            id="how-jpgtopdf-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center"
          >
            How to Convert JPG to PDF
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
                </li>
              );
            })}
          </ol>
        </section>

        <section
          aria-labelledby="features-jpgtopdf-heading"
          className="mb-12 sm:mb-16"
        >
          <div className="text-center mb-8">
            <h2
              id="features-jpgtopdf-heading"
              className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3"
            >
              Why Use ModifyPDF?
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              The fastest and most flexible free JPG to PDF converter online.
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

        <section aria-labelledby="faq-jpgtopdf-heading" className="mb-12">
          <h2
            id="faq-jpgtopdf-heading"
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
