"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import { setStoredFiles, setCompressSettings } from "@/lib/fileStore";
import { useSidebar } from "@/components/SidebarContext";
import {
  UploadCloud,
  Zap,
  Target,
  AlertCircle,
  Loader2,
  X,
  Archive,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Presets
// ---------------------------------------------------------------------------
const PRESETS = [
  { key: "minimal", label: "Minimal", icon: "🟢", reduction: "~10-20%" },
  { key: "high", label: "Recommended", icon: "🔵", reduction: "~30-50%" },
  { key: "medium", label: "Strong", icon: "🟡", reduction: "~50-70%" },
  { key: "low", label: "Maximum", icon: "🔴", reduction: "~70-90%" },
];

const QUICK_TARGETS = [
  { label: "50%", multiplier: 0.5 },
  { label: "25%", multiplier: 0.25 },
  { label: "10%", multiplier: 0.1 },
  { label: "5 MB", bytes: 5 * 1024 * 1024 },
  { label: "2 MB", bytes: 2 * 1024 * 1024 },
  { label: "1 MB", bytes: 1 * 1024 * 1024 },
  { label: "500 KB", bytes: 500 * 1024 },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const formatSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

// ---------------------------------------------------------------------------
// CompressPdfClient
// ---------------------------------------------------------------------------
export default function CompressPdfClient({ onFilesChange }) {
  const [file, setFile] = useState(null);
  const [mode, setMode] = useState("preset");
  const [level, setLevel] = useState("medium");
  const [targetSize, setTargetSize] = useState("");
  const [targetUnit, setTargetUnit] = useState("MB");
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
        setTargetSize("");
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
  // Target size helpers
  // ---------------------------------------------------------------------------
  const getTargetBytes = useCallback(() => {
    const val = parseFloat(targetSize);
    if (isNaN(val) || val <= 0) return 0;
    return targetUnit === "KB" ? val * 1024 : val * 1024 * 1024;
  }, [targetSize, targetUnit]);

  const targetBytes = getTargetBytes();
  const isTargetValid =
    mode === "target" && targetBytes > 0 && file && targetBytes < file.size;
  const reductionPercent =
    file && isTargetValid
      ? Math.round(((file.size - targetBytes) / file.size) * 100)
      : 0;

  const canCompress = mode === "preset" || isTargetValid;

  // ---------------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------------
  const removeFile = useCallback(() => {
    setFile(null);
    setTargetSize("");
    setError(null);
    onFilesChange?.(false);
  }, [onFilesChange]);

  const handleCompress = useCallback(() => {
    if (!file) {
      setError("Upload a PDF first.");
      return;
    }
    if (mode === "target") {
      const bytes = getTargetBytes();
      if (bytes <= 0) {
        setError("Enter a valid target size.");
        return;
      }
      if (bytes >= file.size) {
        setError("Target must be smaller than the original.");
        return;
      }
    }

    setError(null);
    setIsLoading(true);

    setStoredFiles([file]);
    setCompressSettings({
      mode,
      level,
      targetSizeBytes: mode === "target" ? getTargetBytes() : null,
      originalSize: file.size,
    });
    router.push("/compress-pdf/processing");
  }, [file, mode, level, getTargetBytes, router]);

  // Navbar label
  const compressLabel = (() => {
    if (isLoading) return "Preparing…";
    if (mode === "target" && targetSize)
      return `Compress to ${targetSize} ${targetUnit}`;
    return "Compress PDF";
  })();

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
              {/* Left: mode tabs + file info */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar min-w-0">
                {/* Mode tabs */}
                {[
                  { key: "preset", icon: Zap, label: "Presets" },
                  { key: "target", icon: Target, label: "Target" },
                ].map(({ key, icon: Icon, label }) => (
                  <button
                    key={key}
                    onClick={() => {
                      setMode(key);
                      setError(null);
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-all min-h-[34px] focus-visible:outline-none ${ mode === key ? "bg-nb-lemon text-nb-ink" : "text-nb-ink-soft/75 hover:bg-nb-cream-deep hover:text-nb-ink-soft" }`}
                  >
                    <Icon size={13} aria-hidden="true" />
                    {label}
                  </button>
                ))}

                {/* File size badge */}
                <span className="hidden sm:inline-flex text-[10px] font-bold text-nb-ink-soft/65 bg-nb-cream-deep px-2 py-1 whitespace-nowrap">
                  {formatSize(file.size)}
                </span>
              </div>

              {/* Right: actions */}
              <div className="flex items-center gap-2 shrink-0">
                {/* Compress button */}
                <button
                  onClick={handleCompress}
                  disabled={isLoading || !canCompress}
                  className={`nb-btn nb-btn-sm ${!canCompress ? "cursor-not-allowed border-dashed bg-nb-paper text-nb-ink/40 shadow-none" : isLoading ? "cursor-wait bg-nb-lemon-soft" : "bg-nb-lemon hover:bg-nb-ink hover:text-nb-cream"}`}
                >
                  {isLoading ? (
                    <Loader2
                      size={13}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Archive size={13} aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">{compressLabel}</span>
                  <span className="sm:hidden">
                    {isLoading ? "Wait…" : "Compress"}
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
          <div className="h-[50px]" aria-hidden="true" />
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
          className={`border-[3px] border-dashed cursor-pointer p-10 sm:p-16 lg:p-20 text-center flex flex-col items-center justify-center transition-colors duration-200 min-h-[280px] focus-visible:outline-none ${ isDragActive ? "border-nb-ink bg-nb-lemon" : "border-nb-ink bg-nb-cream hover:-translate-y-0.5 hover:bg-nb-cream-deep hover:shadow-nb" }`}
        >
          <input
            {...getInputProps()}
            aria-label="Upload PDF file to compress"
          />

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
            className="bg-nb-lemon text-nb-ink px-8 py-3 text-sm sm:text-base font-bold shadow-nb min-h-[48px] flex items-center gap-2 pointer-events-none select-none"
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
          {/* Preset mode */}
          {mode === "preset" && (
            <div>
              <p className="text-sm font-bold text-nb-ink-soft mb-3">
                Choose compression level
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.key}
                    onClick={() => setLevel(preset.key)}
                    className={`p-4 border-1 text-center transition-all touch-manipulation min-h-[90px] focus-visible:outline-none ${ level === preset.key ? "border-nb-ink bg-nb-lemon shadow-none" : "border-nb-ink bg-nb-paper hover:border-nb-ink shadow-nb-sm" }`}
                  >
                    <span className="text-2xl block mb-2">{preset.icon}</span>
                    <p className="font-bold text-nb-ink text-sm mb-1">
                      {preset.label}
                    </p>
                    <p className="text-[10px] font-bold text-nb-ink-soft bg-nb-cream-deep inline-block px-2 py-0.5">
                      {preset.reduction}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Target mode */}
          {mode === "target" && (
            <div className="border-[3px] border-nb-ink bg-nb-paper p-5 shadow-nb">
              <p className="text-sm font-bold text-nb-ink-soft mb-4">
                Set your target file size
              </p>

              <div className="flex gap-3 items-end">
                <div className="flex-1">
                  <label
                    htmlFor="target-size"
                    className="text-[10px] font-bold text-nb-ink-soft/65 uppercase tracking-wider block mb-1"
                  >
                    Target Size
                  </label>
                  <input
                    id="target-size"
                    type="number"
                    value={targetSize}
                    onChange={(e) => setTargetSize(e.target.value)}
                    placeholder={targetUnit === "MB" ? "e.g. 2.5" : "e.g. 500"}
                    min="0"
                    step="0.1"
                    className="w-full border-2 border-nb-ink px-4 py-3 min-h-[48px] text-base font-bold text-nb-ink focus:outline-none focus:border-nb-ink"
                  />
                </div>
                <div className="w-[100px] shrink-0">
                  <label
                    htmlFor="target-unit"
                    className="text-[10px] font-bold text-nb-ink-soft/65 uppercase tracking-wider block mb-1"
                  >
                    Unit
                  </label>
                  <select
                    id="target-unit"
                    value={targetUnit}
                    onChange={(e) => setTargetUnit(e.target.value)}
                    className="w-full border-2 border-nb-ink px-4 py-3 min-h-[48px] text-base font-bold text-nb-ink bg-nb-paper focus:outline-none focus:border-nb-ink"
                  >
                    <option value="MB">MB</option>
                    <option value="KB">KB</option>
                  </select>
                </div>
              </div>

              {/* Size comparison bar */}
              {isTargetValid && (
                <div className="mt-5">
                  <div className="flex justify-between text-xs font-bold text-nb-ink-soft/75 mb-2">
                    <span>Original: {formatSize(file.size)}</span>
                    <span className="text-nb-coral-deep font-bold">
                      Target: {formatSize(targetBytes)}
                    </span>
                  </div>
                  <div className="relative w-full bg-nb-cream-deep h-5 overflow-hidden shadow-none">
                    <div className="absolute inset-0 bg-nb-coral opacity-40" />
                    <div
                      className="absolute inset-y-0 left-0 bg-nb-coral-deep transition-all duration-500"
                      style={{
                        width: `${Math.max(5, (targetBytes / file.size) * 100)}%`,
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-[10px] font-bold text-nb-ink">
                        {reductionPercent}% reduction
                      </span>
                    </div>
                  </div>

                  {/* Quick targets */}
                  <div className="mt-4">
                    <p className="text-[10px] font-bold text-nb-ink-soft/65 uppercase tracking-wider mb-2">
                      Quick targets
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_TARGETS.filter((opt) => {
                        const size = opt.bytes || file.size * opt.multiplier;
                        return size < file.size && size > 0;
                      }).map((opt) => {
                        const size = opt.bytes || file.size * opt.multiplier;
                        return (
                          <button
                            key={opt.label}
                            onClick={() => {
                              if (size >= 1024 * 1024) {
                                setTargetUnit("MB");
                                setTargetSize(
                                  (size / (1024 * 1024)).toFixed(1),
                                );
                              } else {
                                setTargetUnit("KB");
                                setTargetSize(
                                  Math.round(size / 1024).toString(),
                                );
                              }
                            }}
                            className="px-3 py-1.5 min-h-[36px] bg-nb-cream hover:bg-nb-lemon-soft text-xs font-bold text-nb-ink-soft transition-colors border-2 border-nb-ink hover:border-nb-ink touch-manipulation"
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {reductionPercent > 80 && (
                    <div className="mt-4 border-[3px] border-nb-ink bg-nb-lemon-soft p-3">
                      <p className="text-xs font-medium text-nb-ink">
                        ⚠️ Compressing by more than 80% may reduce quality
                        significantly.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {mode === "target" && targetSize && !isTargetValid && (
                <div className="mt-4 border-[3px] border-nb-ink bg-nb-coral/40 p-3">
                  <p className="text-xs font-medium text-nb-coral-deep">
                    {targetBytes >= file.size
                      ? "Target size must be smaller than the original file."
                      : "Please enter a valid size."}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Screen reader */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {hasFile
          ? `PDF uploaded: ${file.name} (${formatSize(file.size)}). Mode: ${mode}.`
          : "No file uploaded."}
      </div>
    </div>
  );
}
