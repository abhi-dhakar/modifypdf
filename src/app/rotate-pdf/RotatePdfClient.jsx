"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ToolLayout from "@/components/ToolLayout";
import FaqAccordion from "@/components/FaqAccordion";
import dynamic from "next/dynamic";
import { setStoredFiles, setRotateSettings } from "@/lib/fileStore";
import { useSidebar } from "@/components/SidebarContext";
import {
  ShieldCheck,
  Zap,
  Smartphone,
  RotateCw,
  MousePointerClick,
  Download,
  FileText,
  Scan,
  Printer,
  Layout,
  UploadCloud,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";

const RotatePageSelector = dynamic(
  () => import("@/components/RotatePageSelector"),
  { ssr: false },
);

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const HOW_IT_WORKS = [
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
];

const FEATURES = [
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

const USE_CASES = [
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

const ROTATION_ANGLES = [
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
];

const FAQS = [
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
    a: "No limit. You can rotate any number of pages in PDFs up to 100 MB in size.",
  },
];

// ---------------------------------------------------------------------------
// RotatePdfPage
// ---------------------------------------------------------------------------
export default function RotatePdfPage() {
  const [file, setFile] = useState(null);
  const [rotations, setRotations] = useState({});
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const { isCollapsed } = useSidebar();

  const hasFile = Boolean(file);
  const rotatedCount = Object.keys(rotations).length;
  const canApply = rotatedCount > 0;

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
      setRotations({});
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
  const removeFile = useCallback(() => {
    setFile(null);
    setRotations({});
    setError(null);
  }, []);

  const handleRotate = useCallback(() => {
    if (!file) return;
    if (rotatedCount === 0) {
      setError("Please rotate at least one page.");
      return;
    }
    setError(null);
    setIsLoading(true);
    setStoredFiles([file]);
    setRotateSettings({ rotations });
    router.push("/rotate-pdf/processing");
  }, [file, rotations, rotatedCount, router]);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
    <>
      {/* ── FIXED TOP NAVBAR ─────────────────────────────────────────── */}
      {hasFile && (
        <>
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
              {/* Left: file info */}
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#53629E] text-white text-[10px] font-black shrink-0"
                  aria-hidden="true"
                >
                  {rotatedCount}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-gray-700 truncate">
                  <span className="hidden sm:inline">
                    {rotatedCount > 0
                      ? `${rotatedCount} page${rotatedCount !== 1 ? "s" : ""} rotated`
                      : "Rotate pages below"}
                  </span>
                  <span className="sm:hidden">
                    {rotatedCount > 0
                      ? `${rotatedCount} rotated`
                      : "Rotate pages"}
                  </span>
                </span>
              </div>

              {/* Right: apply + close */}
              <div className="flex items-center gap-2 shrink-0">
                {/* Apply rotation */}
                <button
                  onClick={handleRotate}
                  disabled={isLoading || !canApply}
                  className={`
                    flex items-center gap-1.5
                    px-3 py-1.5 sm:px-4 sm:py-2 min-h-[34px] rounded-lg
                    font-bold text-xs sm:text-sm text-white
                    transition-all shadow-sm
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53629E]
                    ${
                      !canApply
                        ? "bg-gray-300 cursor-not-allowed"
                        : isLoading
                          ? "bg-[#53629E]/50 cursor-wait"
                          : "bg-[#53629E] hover:bg-[#3a4a7d] active:scale-[0.98]"
                    }
                  `}
                  title={
                    !canApply ? "Rotate at least one page first" : undefined
                  }
                >
                  {isLoading ? (
                    <Loader2
                      size={13}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <RotateCw size={13} aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {isLoading
                      ? "Preparing…"
                      : canApply
                        ? `Apply ${rotatedCount} Rotation${rotatedCount !== 1 ? "s" : ""}`
                        : "Apply Rotation"}
                  </span>
                  <span className="sm:hidden">
                    {isLoading ? "Wait…" : "Apply"}
                  </span>
                </button>

                {/* Close */}
                <button
                  onClick={removeFile}
                  className="
                    text-gray-400 hover:text-red-500
                    transition-colors min-h-[34px] px-1.5
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 rounded
                  "
                  aria-label="Remove file and start over"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Spacer */}
          <div className="h-[50px]" aria-hidden="true" />
        </>
      )}

      <ToolLayout
        title="Rotate PDF"
        description="Rotate individual pages or all pages of your PDF instantly."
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
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53629E]
                ${
                  isDragActive
                    ? "border-[#53629E] bg-indigo-50"
                    : "border-gray-300 bg-gray-50 hover:border-gray-400 hover:bg-gray-100"
                }
              `}
            >
              <input
                {...getInputProps()}
                aria-label="Upload PDF file to rotate"
              />

              <div
                className="w-16 h-16 bg-white border border-gray-200 text-[#53629E] rounded-2xl flex items-center justify-center mb-5 shadow-sm"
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
                  bg-[#53629E] text-white px-8 py-3 rounded-xl text-sm sm:text-base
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
              {/* Hint */}
              <div className="bg-indigo-50/50 border border-indigo-100 rounded-xl px-4 py-3">
                <p className="text-sm text-indigo-700 font-medium">
                  Use the rotate buttons on each page, or use{" "}
                  <strong>All Left / All Right</strong> to rotate every page at
                  once.
                </p>
              </div>

              {/* Page selector */}
              <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-4 sm:p-5">
                <RotatePageSelector
                  file={file}
                  rotations={rotations}
                  setRotations={setRotations}
                />
              </div>
            </div>
          )}
        </div>
      </ToolLayout>

      {/* SEO Content */}
      <div className="max-w-5xl mx-auto mt-12 sm:mt-16 px-4">
        <section
          aria-labelledby="how-rotate-heading"
          className="mb-12 sm:mb-16"
        >
          <h2
            id="how-rotate-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center"
          >
            How to Rotate a PDF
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
          aria-labelledby="features-rotate-heading"
          className="mb-12 sm:mb-16"
        >
          <div className="text-center mb-8">
            <h2
              id="features-rotate-heading"
              className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3"
            >
              Why Use ModifyPDF to Rotate PDFs?
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Precise page-by-page rotation with a live visual preview.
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

        <section aria-labelledby="angles-heading" className="mb-12 sm:mb-16">
          <h2
            id="angles-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center"
          >
            Supported Rotation Angles
          </h2>
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto list-none">
            {ROTATION_ANGLES.map((item) => (
              <li
                key={item.angle}
                className={`bg-white border-2 ${item.border} shadow-sm rounded-2xl p-5 text-center`}
              >
                <div
                  className={`w-14 h-20 mx-auto mb-4 ${item.bg} border-2 ${item.border} rounded-xl flex items-center justify-center`}
                  style={{ transform: `rotate(${item.angle}deg)` }}
                  aria-hidden="true"
                >
                  <div className="flex flex-col gap-1.5 w-8">
                    <div
                      className={`h-1.5 rounded-full bg-current ${item.color}`}
                    />
                    <div
                      className={`h-1.5 rounded-full bg-current ${item.color} w-5`}
                    />
                    <div
                      className={`h-1.5 rounded-full bg-current ${item.color}`}
                    />
                  </div>
                </div>
                <p className={`font-bold text-xl ${item.color}`}>
                  {item.label}
                </p>
                <p className="text-sm font-medium text-gray-500 mt-1">
                  {item.desc}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="usecases-rotate-heading"
          className="mb-12 sm:mb-16"
        >
          <h2
            id="usecases-rotate-heading"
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

        <section aria-labelledby="faq-rotate-heading" className="mb-12">
          <h2
            id="faq-rotate-heading"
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
