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
      <Loader2 size={28} className="animate-spin text-nb-ink-soft/65" />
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
            className={`fixed right-0 z-40 bg-nb-cream/95 backdrop-blur border-b-[3px] border-nb-ink flex items-center px-3 sm:px-5 transition-[left] duration-300 ease-in-out top-[56px] left-0 md:top-0 ${isCollapsed ? "md:left-[70px]" : "md:left-[180px]"}`}
          >
            <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 py-2">
              {/* Left: mode tabs */}
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                {SPLIT_MODES.map(({ key, icon: Icon, label }) => (
                  <button
                    key={key}
                    onClick={() => handleModeChange(key)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-all min-h-[34px] focus-visible:outline-none ${ splitMode === key ? "bg-nb-coral text-nb-coral-deep" : "text-nb-ink-soft hover:bg-nb-cream-deep hover:text-nb-ink" }`}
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
                  <span className="hidden md:inline-flex items-center text-xs font-medium text-nb-ink-soft/75">
                    {selectionCount}{" "}
                    {splitMode === "extract" ? "page" : "range"}
                    {selectionCount !== 1 ? "s" : ""}
                  </span>
                )}

                {/* Clear selection — desktop only, visible when there's a selection */}
                {hasSelection && (
                  <button
                    onClick={clearSelection}
                    className="hidden md:flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] text-xs font-bold text-nb-ink-soft hover:bg-nb-coral hover:text-nb-coral-deep transition-colors focus-visible:outline-none"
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
                  className={`nb-btn nb-btn-sm ${!canSplit ? "cursor-not-allowed border-dashed bg-nb-paper text-nb-ink/40 shadow-none" : isLoading ? "cursor-wait bg-nb-lemon-soft" : "bg-nb-lemon hover:bg-nb-ink hover:text-nb-cream"}`}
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
                  className="text-nb-ink-soft/65 hover:text-nb-coral-deep transition-colors min-h-[34px] px-1.5 focus-visible:outline-none"
                  aria-label="Remove file and start over"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Spacer */}
          <div className="h-[36px]" aria-hidden="true" />
        </>
      )}

      {/* ── Error ────────────────────────────────────────────────────── */}
      {error && (
        <div
          role="alert"
          className="mb-4 flex items-center gap-3 border-2 border-nb-ink bg-nb-coral px-4 py-3 text-sm text-nb-cream"
        >
          <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
          <span className="flex-1">{error}</span>
          <button
            onClick={() => setError(null)}
            className="text-nb-coral-deep hover:text-nb-coral-deep font-bold text-lg leading-none"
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
          className={`border-[3px] border-dashed cursor-pointer p-10 sm:p-16 lg:p-20 text-center flex flex-col items-center justify-center transition-colors duration-200 min-h-[280px] focus-visible:outline-none ${ isDragActive ? "border-nb-ink bg-nb-lemon shadow-nb" : "border-nb-ink bg-nb-cream hover:-translate-y-0.5 hover:bg-nb-cream-deep hover:shadow-nb" }`}
        >
          <input {...getInputProps()} aria-label="Upload PDF file to split" />

          <div
            className="mb-6 flex h-16 w-16 -rotate-3 items-center justify-center border-[3px] border-nb-ink bg-nb-lemon text-nb-ink shadow-nb-sm"
            aria-hidden="true"
          >
            <UploadCloud size={30} strokeWidth={1.5} />
          </div>

          <p className="font-display text-xl tracking-tight text-nb-ink sm:text-2xl">
            {isDragActive
              ? "Drop your PDF here"
              : "Drag & drop a PDF file here"}
          </p>
          <p className="text-nb-ink-soft/75 text-sm sm:text-base mb-8">
            or click the button below to browse
          </p>

          <button
            type="button"
            className="bg-nb-lemon text-nb-ink hover:bg-nb-ink hover:text-nb-ink px-8 py-3 text-sm sm:text-base font-bold shadow-nb min-h-[48px] flex items-center gap-2 pointer-events-none select-none"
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
          <div className="bg-nb-sky/30 border-2 border-nb-ink px-4 py-3">
            <p className="text-sm text-nb-ink font-medium">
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
            <div className="bg-nb-paper border-2 border-nb-ink shadow-nb-sm p-4 sm:p-5">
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
            <div className="bg-nb-paper border-2 border-nb-ink shadow-nb-sm p-8 text-center">
              <div className="w-16 h-16 bg-nb-lilac/40 text-nb-ink flex items-center justify-center mx-auto mb-4">
                <FileStack size={28} aria-hidden="true" />
              </div>
              <h3 className="font-bold text-nb-ink text-lg mb-2">
                Split All Pages
              </h3>
              <p className="text-nb-ink-soft/75 text-sm max-w-md mx-auto mb-4">
                Every page in{" "}
                <strong className="text-nb-ink-soft">{file.name}</strong> will be
                saved as a separate PDF, bundled in a single ZIP download.
              </p>
              <p className="text-xs text-nb-ink-soft/65">
                Click <strong>Split All Pages</strong> in the toolbar above to
                proceed.
              </p>
            </div>
          )}

          {/* Selection summary — mobile (desktop shows in navbar) */}
          {splitMode === "extract" && selectedPages.length > 0 && (
            <div className="flex items-center justify-between bg-nb-sky/40 border-2 border-nb-ink px-4 py-3 md:hidden">
              <p className="text-sm font-medium text-nb-ink">
                {selectedPages.length} page
                {selectedPages.length !== 1 ? "s" : ""} selected
              </p>
              <button
                onClick={() => setSelectedPages([])}
                className="text-xs font-bold text-nb-ink hover:text-nb-ink transition-colors"
              >
                Clear
              </button>
            </div>
          )}

          {splitMode === "ranges" && ranges.length > 0 && (
            <div className="flex items-center justify-between bg-nb-mint/40 border-2 border-nb-ink px-4 py-3 md:hidden">
              <p className="text-sm font-medium text-nb-ink">
                {ranges.length} range{ranges.length !== 1 ? "s" : ""} defined
              </p>
              <button
                onClick={() => setRanges([])}
                className="text-xs font-bold text-nb-ink hover:text-nb-ink transition-colors"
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
