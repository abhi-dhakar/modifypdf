"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ToolLayout from "@/components/ToolLayout";
import RotatePdfSeoContent from "@/components/seo/RotatePdfSeoContent";
import dynamic from "next/dynamic";
import { setStoredFiles, setRotateSettings } from "@/lib/fileStore";
import { useSidebar } from "@/components/SidebarContext";
import { RotateCw, UploadCloud, AlertCircle, Loader2, X } from "lucide-react";

const RotatePageSelector = dynamic(
  () => import("@/components/RotatePageSelector"),
  { ssr: false },
);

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
            className={`fixed right-0 z-40 bg-nb-cream/95 backdrop-blur border-b-[3px] border-nb-ink shadow-nb-sm flex items-center px-3 sm:px-5 transition-[left] duration-300 ease-in-out top-[56px] left-0 md:top-0 ${isCollapsed ? "md:left-[70px]" : "md:left-[180px]"}`}
          >
            <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 py-2">
              {/* Left: file info */}
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="inline-flex items-center justify-center w-6 h-6 bg-nb-lilac text-nb-ink text-[10px] font-black shrink-0"
                  aria-hidden="true"
                >
                  {rotatedCount}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-nb-ink-soft truncate">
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
                <button
                  onClick={handleRotate}
                  disabled={isLoading || !canApply}
                  className={`nb-btn nb-btn-sm ${!canApply ? "cursor-not-allowed border-dashed bg-nb-paper text-nb-ink/40 shadow-none" : isLoading ? "cursor-wait bg-nb-lemon-soft" : "bg-nb-lemon hover:bg-nb-ink hover:text-nb-cream"}`}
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
          {error && (
            <div
              role="alert"
              className="mb-4 flex items-center gap-3 border-2 border-nb-ink bg-nb-coral px-4 py-3 text-sm text-nb-cream"
            >
              <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
              <span className="flex-1">{error}</span>
              <button
                onClick={() => setError(null)}
                className="text-nb-coral-deep hover:text-nb-coral-deep font-bold text-lg"
                aria-label="Dismiss"
              >
                ×
              </button>
            </div>
          )}

          {!hasFile && (
            <div
              {...getRootProps()}
              className={`border-[3px] border-dashed border-nb-ink cursor-pointer p-10 sm:p-16 lg:p-20 text-center flex flex-col items-center justify-center transition-colors duration-200 min-h-[280px] focus-visible:outline-none ${ isDragActive ? "border-nb-ink bg-nb-lilac/40" : "border-nb-ink bg-nb-cream hover:-translate-y-0.5 hover:bg-nb-cream-deep hover:shadow-nb" }`}
            >
              <input
                {...getInputProps()}
                aria-label="Upload PDF file to rotate"
              />

              <div
                className="-rotate-3 mb-6 flex h-16 w-16 items-center justify-center border-[3px] border-nb-ink bg-nb-lemon text-nb-ink shadow-nb-sm"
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
                className="bg-nb-lilac text-nb-ink px-8 py-3 text-sm sm:text-base font-bold shadow-nb min-h-[48px] flex items-center gap-2 pointer-events-none select-none"
                aria-hidden="true"
                tabIndex={-1}
              >
                Select PDF File
              </button>
            </div>
          )}

          {hasFile && (
            <div className="space-y-4">
              <div className="bg-nb-lilac/25 border-2 border-nb-ink px-4 py-3">
                <p className="text-sm text-nb-ink font-medium">
                  Use the rotate buttons on each page, or use{" "}
                  <strong>All Left / All Right</strong> to rotate every page at
                  once.
                </p>
              </div>

              <div className="bg-nb-paper border-2 border-nb-ink shadow-nb-sm p-4 sm:p-5">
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

      {/* Full-width SEO landing content */}
      <RotatePdfSeoContent />
    </>
  );
}
