"use client";

import { useRouter } from "next/navigation";
import { useState, useCallback } from "react";
import SortableFileList from "@/components/SortableFileList";
import { setStoredFiles } from "@/lib/fileStore";
import { useDropzone } from "react-dropzone";
import { useSidebar } from "@/components/SidebarContext";
import {
  Combine,
  Loader2,
  UploadCloud,
  FilePlus2,
  AlertCircle,
} from "lucide-react";

export default function MergePdfClient({ onFilesChange }) {
  const [files, setFiles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();
  const { isCollapsed } = useSidebar();

  // ---------------------------------------------------------------------------
  // File state — notify parent of changes
  // ---------------------------------------------------------------------------
  const updateFiles = useCallback(
    (newFiles) => {
      setFiles(newFiles);
      onFilesChange?.(newFiles.length > 0);
    },
    [onFilesChange],
  );

  // ---------------------------------------------------------------------------
  // Dropzone
  // ---------------------------------------------------------------------------
  const onDrop = useCallback(
    (acceptedFiles, rejectedFiles) => {
      setError(null);

      if (rejectedFiles.length > 0) {
        setError(
          `${rejectedFiles.length} file${rejectedFiles.length > 1 ? "s were" : " was"} skipped — only PDF files are accepted.`,
        );
      }

      if (acceptedFiles.length > 0) {
        updateFiles([...files, ...acceptedFiles]);
      }
    },
    [files, updateFiles],
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    multiple: true,
    noClick: true,
    noKeyboard: true,
  });

  // ---------------------------------------------------------------------------
  // Merge
  // ---------------------------------------------------------------------------
  const handleMerge = useCallback(() => {
    if (files.length < 2) {
      setError("Please add at least 2 PDF files to merge.");
      return;
    }
    setError(null);
    setIsLoading(true);
    setStoredFiles(files);
    router.push("/merge-pdf/processing");
  }, [files, router]);

  // ---------------------------------------------------------------------------
  // Clear
  // ---------------------------------------------------------------------------
  const handleClear = useCallback(() => {
    updateFiles([]);
    setError(null);
  }, [updateFiles]);

  // ---------------------------------------------------------------------------
  // Derived
  // ---------------------------------------------------------------------------
  const fileCount = files.length;
  const hasFiles = fileCount > 0;
  const canMerge = fileCount >= 2;

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
    <div className="w-full text-left">
      {/* ── FIXED TOP ACTION BAR ─────────────────────────────────────────
          Positioned:
            Mobile:  top: 60px (below the mobile navbar), left: 0
            Desktop: top: 0,   left: sidebar width (220px or 80px collapsed)

          This ensures it never overlaps the sidebar or mobile navbar.
      ───────────────────────────────────────────────────────────────────── */}
      {hasFiles && (
        <>
          {/* Hidden file input for "Add More" */}
          <input {...getInputProps()} aria-label="Add more PDF files" />

          <div
            className={`
              fixed right-0 z-40
              bg-white/95 backdrop-blur-md
              border-b border-gray-200 shadow-sm
              h-[52px]
              flex items-center
              px-4 sm:px-6
              transition-[left] duration-300 ease-in-out

              top-[60px] left-0

              md:top-0
              ${isCollapsed ? "md:left-[80px]" : "md:left-[220px]"}
            `}
          >
            <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-3">
              {/* Left: file count */}
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="
                    inline-flex items-center justify-center
                    w-6 h-6 sm:w-7 sm:h-7 rounded-full
                    bg-blue-600 text-white text-[10px] sm:text-xs font-black
                    shrink-0
                  "
                  aria-hidden="true"
                >
                  {fileCount}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-gray-700 truncate">
                  <span className="hidden sm:inline">
                    {fileCount} PDF{fileCount !== 1 ? "s" : ""} selected
                  </span>
                  <span className="sm:hidden">
                    {fileCount} PDF{fileCount !== 1 ? "s" : ""}
                  </span>
                </span>
              </div>

              {/* Right: actions */}
              <div className="flex items-center gap-2 shrink-0">
                {/* Add More */}
                <button
                  type="button"
                  onClick={open}
                  className="
                    flex items-center gap-1.5
                    px-3 py-1.5 sm:px-4 sm:py-2 min-h-[36px] rounded-lg
                    border border-gray-300 bg-white
                    text-xs sm:text-sm font-bold text-gray-700
                    hover:bg-gray-50 hover:border-gray-400
                    transition-colors
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400
                  "
                >
                  <FilePlus2 size={14} aria-hidden="true" />
                  <span className="hidden sm:inline">Add More</span>
                  <span className="sm:hidden">Add</span>
                </button>

                {/* Merge */}
                <button
                  onClick={handleMerge}
                  disabled={isLoading || !canMerge}
                  className={`
                    flex items-center gap-1.5
                    px-3 py-1.5 sm:px-5 sm:py-2 min-h-[36px] rounded-lg
                    font-bold text-xs sm:text-sm text-white
                    transition-all shadow-sm
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400
                    ${
                      !canMerge
                        ? "bg-gray-300 cursor-not-allowed"
                        : isLoading
                          ? "bg-blue-300 cursor-wait"
                          : "bg-blue-600 hover:bg-blue-700 active:scale-[0.98]"
                    }
                  `}
                  title={!canMerge ? "Add at least 2 PDFs" : undefined}
                >
                  {isLoading ? (
                    <Loader2
                      size={14}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Combine size={14} aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {isLoading
                      ? "Preparing…"
                      : `Merge ${fileCount} PDF${fileCount !== 1 ? "s" : ""}`}
                  </span>
                  <span className="sm:hidden">
                    {isLoading ? "Wait…" : `Merge ${fileCount}`}
                  </span>
                </button>

                {/* Clear */}
                <button
                  onClick={handleClear}
                  className="
                    text-xs text-gray-400 hover:text-red-500
                    font-medium transition-colors px-1 min-h-[36px]
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 rounded
                    hidden sm:block
                  "
                  aria-label="Clear all files"
                >
                  Clear
                </button>

                {/* Mobile clear — icon only */}
                <button
                  onClick={handleClear}
                  className="
                    sm:hidden text-gray-400 hover:text-red-500
                    transition-colors min-h-[36px] px-1
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 rounded
                  "
                  aria-label="Clear all files"
                >
                  <span className="text-xs font-medium">✕</span>
                </button>
              </div>
            </div>
          </div>

          {/*
            Spacer — pushes page content below the fixed bar.
            Mobile: 52px (bar) — but the page already has pt-[60px] for
            the mobile navbar, so we add the bar height on top.
            Desktop: 52px bar at top-0.
          */}
          <div className="h-[52px]" aria-hidden="true" />
        </>
      )}

      {/* ── Error banner ─────────────────────────────────────────────────── */}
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

      {/* ── EMPTY STATE ──────────────────────────────────────────────────── */}
      {!hasFiles && (
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-2xl
            p-10 sm:p-16 lg:p-20
            text-center flex flex-col items-center justify-center
            transition-colors duration-200 min-h-[280px]
            cursor-pointer
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
            ${
              isDragActive
                ? "border-blue-500 bg-blue-50"
                : "border-gray-300 bg-gray-50 hover:border-gray-400 hover:bg-gray-100"
            }
          `}
        >
          <input {...getInputProps()} aria-label="Upload PDF files to merge" />

          <div
            className="w-16 h-16 bg-white border border-gray-200 text-[#7AAACE] rounded-2xl flex items-center justify-center mb-5 shadow-sm"
            aria-hidden="true"
          >
            <UploadCloud size={30} strokeWidth={1.5} />
          </div>

          <p className="font-bold text-lg sm:text-xl text-gray-900 mb-2">
            {isDragActive
              ? "Drop your PDF files here"
              : "Drag & drop PDF files here"}
          </p>
          <p className="text-gray-500 text-sm sm:text-base mb-8">
            or click the button below to browse your files
          </p>

          <button
            type="button"
            onClick={open}
            className="
              bg-[#7AAACE] hover:bg-[#6899bd] text-white
              px-8 py-3 rounded-xl text-sm sm:text-base
              font-bold shadow-md min-h-[48px]
              flex items-center gap-2 transition-colors
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7AAACE] focus-visible:ring-offset-2
            "
          >
            <FilePlus2 size={20} aria-hidden="true" />
            Select PDF Files
          </button>
        </div>
      )}

      {/* ── ACTIVE STATE ─────────────────────────────────────────────────── */}
      {hasFiles && <SortableFileList files={files} setFiles={updateFiles} />}

      {/* Screen reader announcements */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {hasFiles
          ? `${fileCount} PDF file${fileCount !== 1 ? "s" : ""} added.${canMerge ? " Ready to merge." : " Add one more to merge."}`
          : "No files selected."}
      </div>
    </div>
  );
}
