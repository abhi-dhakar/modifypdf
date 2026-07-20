"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import { setStoredFiles, setSplitSettings } from "@/lib/fileStore";
import { useSidebar } from "@/components/SidebarContext";
import dynamic from "next/dynamic";
import {
  UploadCloud,
  FileStack,
  Scissors,
  FileText,
  AlertCircle,
  Loader2,
  X,
  Eraser,
} from "lucide-react";

const PageSelector = dynamic(() => import("@/components/PageSelector"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center py-20">
      <Loader2 size={28} className="animate-spin text-gray-400" />
    </div>
  ),
});

// ---------------------------------------------------------------------------
// Mode config
// ---------------------------------------------------------------------------
const SPLIT_MODES = [
  {
    key: "extract",
    icon: FileText,
    label: "Extract",
    desc: "Pick specific pages",
  },
  {
    key: "split-all",
    icon: FileStack,
    label: "Split All",
    desc: "Each page → a PDF",
  },
  {
    key: "ranges",
    icon: Scissors,
    label: "Ranges",
    desc: "Custom page ranges",
  },
];

// ---------------------------------------------------------------------------
// SplitPdfClient
// ---------------------------------------------------------------------------
export default function SplitPdfClient({ onFilesChange }) {
  const [file, setFile] = useState(null);
  const [selectedPages, setSelectedPages] = useState([]);
  const [splitMode, setSplitMode] = useState("extract");
  const [ranges, setRanges] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const { isCollapsed } = useSidebar();

  const hasFile = Boolean(file);

  // ---------------------------------------------------------------------------
  // Dropzone
  // ---------------------------------------------------------------------------
  const onDrop = useCallback(
    (acceptedFiles, rejectedFiles) => {
      setError(null);
      if (rejectedFiles.length > 0) {
        setError("Only PDF files are accepted.");
        return;
      }
      if (acceptedFiles.length > 0) {
        setFile(acceptedFiles[0]);
        setSelectedPages([]);
        setRanges([]);
        onFilesChange?.(true);
      }
    },
    [onFilesChange],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    multiple: false,
  });

  // ---------------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------------
  const handleModeChange = useCallback((newMode) => {
    setSplitMode(newMode);
    setSelectedPages([]);
    setRanges([]);
    setError(null);
  }, []);

  const removeFile = useCallback(() => {
    setFile(null);
    setSelectedPages([]);
    setRanges([]);
    setError(null);
    onFilesChange?.(false);
  }, [onFilesChange]);

  const clearSelection = useCallback(() => {
    setSelectedPages([]);
    setRanges([]);
  }, []);

  const handleSplit = useCallback(() => {
    if (!file) {
      setError("Upload a PDF first.");
      return;
    }
    if (splitMode === "extract" && selectedPages.length === 0) {
      setError("Select at least one page to extract.");
      return;
    }
    if (splitMode === "ranges" && ranges.length === 0) {
      setError("Add at least one range.");
      return;
    }

    setError(null);
    setIsLoading(true);

    const rangeStrings = ranges.map((r) => `${r.start + 1}-${r.end + 1}`);
    setStoredFiles([file]);
    setSplitSettings({ mode: splitMode, selectedPages, ranges: rangeStrings });
    router.push("/split-pdf/processing");
  }, [file, splitMode, selectedPages, ranges, router]);

  // ---------------------------------------------------------------------------
  // Derived
  // ---------------------------------------------------------------------------
  const canSplit =
    (splitMode === "extract" && selectedPages.length > 0) ||
    splitMode === "split-all" ||
    (splitMode === "ranges" && ranges.length > 0);

  const hasSelection =
    (splitMode === "extract" && selectedPages.length > 0) ||
    (splitMode === "ranges" && ranges.length > 0);

  const splitButtonLabel = (() => {
    if (isLoading) return "Preparing…";
    if (splitMode === "extract")
      return `Extract ${selectedPages.length} Page${selectedPages.length !== 1 ? "s" : ""}`;
    if (splitMode === "split-all") return "Split All Pages";
    return `Split ${ranges.length} Range${ranges.length !== 1 ? "s" : ""}`;
  })();

  const SplitIcon =
    splitMode === "extract"
      ? FileText
      : splitMode === "split-all"
        ? FileStack
        : Scissors;

  const selectionCount =
    splitMode === "extract"
      ? selectedPages.length
      : splitMode === "ranges"
        ? ranges.length
        : 0;

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
    <div className="w-full text-left">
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
              {/* Left: mode tabs */}
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                {SPLIT_MODES.map(({ key, icon: Icon, label }) => (
                  <button
                    key={key}
                    onClick={() => handleModeChange(key)}
                    className={`
                      flex items-center gap-1.5
                      px-3 py-1.5 rounded-lg
                      text-xs font-bold whitespace-nowrap
                      transition-all min-h-[34px]
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400
                      ${
                        splitMode === key
                          ? "bg-blue-100 text-blue-700"
                          : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                      }
                    `}
                  >
                    <Icon size={13} aria-hidden="true" />
                    {label}
                  </button>
                ))}
              </div>

              {/* Right: actions */}
              <div className="flex items-center gap-2 shrink-0">
                {/* Selection count — desktop only */}
                {selectionCount > 0 && (
                  <span className="hidden md:inline-flex items-center text-xs font-medium text-gray-500">
                    {selectionCount}{" "}
                    {splitMode === "extract" ? "page" : "range"}
                    {selectionCount !== 1 ? "s" : ""}
                  </span>
                )}

                {/* Clear selection — desktop only, visible when there's a selection */}
                {hasSelection && (
                  <button
                    onClick={clearSelection}
                    className="
                      hidden md:flex items-center gap-1
                      px-2.5 py-1.5 min-h-[34px] rounded-lg
                      text-xs font-bold text-gray-500
                      hover:bg-red-50 hover:text-red-600
                      transition-colors
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400
                    "
                    aria-label="Clear selection"
                  >
                    <Eraser size={13} aria-hidden="true" />
                    Clear
                  </button>
                )}

                {/* Split button */}
                <button
                  onClick={handleSplit}
                  disabled={isLoading || !canSplit}
                  className={`
                    flex items-center gap-1.5
                    px-3 py-1.5 sm:px-4 sm:py-2 min-h-[34px] rounded-lg
                    font-bold text-xs sm:text-sm text-white
                    transition-all shadow-sm
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400
                    ${
                      !canSplit
                        ? "bg-gray-300 cursor-not-allowed"
                        : isLoading
                          ? "bg-blue-300 cursor-wait"
                          : "bg-blue-600 hover:bg-blue-700 active:scale-[0.98]"
                    }
                  `}
                  title={
                    !canSplit ? "Select pages or set ranges first" : undefined
                  }
                >
                  {isLoading ? (
                    <Loader2
                      size={13}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <SplitIcon size={13} aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">{splitButtonLabel}</span>
                  <span className="sm:hidden">
                    {isLoading ? "Wait…" : "Split"}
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

      {/* ── Error ────────────────────────────────────────────────────── */}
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
            aria-label="Dismiss error"
          >
            ×
          </button>
        </div>
      )}

      {/* ── EMPTY STATE ──────────────────────────────────────────────── */}
      {!hasFile && (
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-2xl cursor-pointer
            p-10 sm:p-16 lg:p-20
            text-center flex flex-col items-center justify-center
            transition-colors duration-200 min-h-[280px]
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
            ${
              isDragActive
                ? "border-blue-500 bg-blue-50"
                : "border-gray-300 bg-gray-50 hover:border-gray-400 hover:bg-gray-100"
            }
          `}
        >
          <input {...getInputProps()} aria-label="Upload PDF file to split" />

          <div
            className="w-16 h-16 bg-white border border-gray-200 text-[#088395] rounded-2xl flex items-center justify-center mb-5 shadow-sm"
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
              bg-[#088395] text-white px-8 py-3 rounded-xl text-sm sm:text-base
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

      {/* ── ACTIVE STATE ─────────────────────────────────────────────── */}
      {hasFile && (
        <div className="space-y-4">
          {/* Mode hint */}
          <div className="bg-blue-50/50 border border-blue-100 rounded-xl px-4 py-3">
            <p className="text-sm text-blue-700 font-medium">
              {splitMode === "extract" &&
                "Click pages below to select them. Selected pages will be combined into one PDF."}
              {splitMode === "split-all" &&
                "Every page will become its own separate PDF, bundled in a ZIP download."}
              {splitMode === "ranges" &&
                "Click a start page, then an end page to define a range. Each range becomes a separate PDF."}
            </p>
          </div>

          {/* Page selector — extract & ranges */}
          {splitMode !== "split-all" ? (
            <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-4 sm:p-5">
              {splitMode === "extract" && (
                <PageSelector
                  file={file}
                  mode="extract"
                  selectedPages={selectedPages}
                  setSelectedPages={setSelectedPages}
                />
              )}
              {splitMode === "ranges" && (
                <PageSelector
                  file={file}
                  mode="ranges"
                  ranges={ranges}
                  setRanges={setRanges}
                />
              )}
            </div>
          ) : (
            <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FileStack size={28} aria-hidden="true" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">
                Split All Pages
              </h3>
              <p className="text-gray-500 text-sm max-w-md mx-auto mb-4">
                Every page in{" "}
                <strong className="text-gray-700">{file.name}</strong> will be
                saved as a separate PDF, bundled in a single ZIP download.
              </p>
              <p className="text-xs text-gray-400">
                Click <strong>Split All Pages</strong> in the toolbar above to
                proceed.
              </p>
            </div>
          )}

          {/* Selection summary — mobile (desktop shows in navbar) */}
          {splitMode === "extract" && selectedPages.length > 0 && (
            <div className="flex items-center justify-between bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 md:hidden">
              <p className="text-sm font-medium text-blue-700">
                {selectedPages.length} page
                {selectedPages.length !== 1 ? "s" : ""} selected
              </p>
              <button
                onClick={() => setSelectedPages([])}
                className="text-xs font-bold text-blue-500 hover:text-blue-700 transition-colors"
              >
                Clear
              </button>
            </div>
          )}

          {splitMode === "ranges" && ranges.length > 0 && (
            <div className="flex items-center justify-between bg-green-50 border border-green-100 rounded-xl px-4 py-3 md:hidden">
              <p className="text-sm font-medium text-green-700">
                {ranges.length} range{ranges.length !== 1 ? "s" : ""} defined
              </p>
              <button
                onClick={() => setRanges([])}
                className="text-xs font-bold text-green-500 hover:text-green-700 transition-colors"
              >
                Clear
              </button>
            </div>
          )}
        </div>
      )}

      {/* Screen reader */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {hasFile
          ? `PDF uploaded: ${file.name}. Mode: ${splitMode}.${
              splitMode === "extract"
                ? ` ${selectedPages.length} pages selected.`
                : splitMode === "ranges"
                  ? ` ${ranges.length} ranges defined.`
                  : " Ready to split all pages."
            }`
          : "No file uploaded."}
      </div>
    </div>
  );
}
