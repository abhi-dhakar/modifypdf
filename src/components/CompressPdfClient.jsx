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
                    className={`
                      flex items-center gap-1.5
                      px-3 py-1.5 rounded-lg
                      text-xs font-bold whitespace-nowrap
                      transition-all min-h-[34px]
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C857]
                      ${
                        mode === key
                          ? "bg-[#F5C857]/20 text-[#B8941F]"
                          : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                      }
                    `}
                  >
                    <Icon size={13} aria-hidden="true" />
                    {label}
                  </button>
                ))}

                {/* File size badge */}
                <span className="hidden sm:inline-flex text-[10px] font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded-md whitespace-nowrap">
                  {formatSize(file.size)}
                </span>
              </div>

              {/* Right: actions */}
              <div className="flex items-center gap-2 shrink-0">
                {/* Compress button */}
                <button
                  onClick={handleCompress}
                  disabled={isLoading || !canCompress}
                  className={`
                    flex items-center gap-1.5
                    px-3 py-1.5 sm:px-4 sm:py-2 min-h-[34px] rounded-lg
                    font-bold text-xs sm:text-sm
                    transition-all shadow-sm
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C857]
                    ${
                      !canCompress
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : isLoading
                          ? "bg-[#F5C857]/50 text-black/50 cursor-wait"
                          : "bg-[#F5C857] text-black hover:bg-[#E5B847] active:scale-[0.98]"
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
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C857]
            ${
              isDragActive
                ? "border-[#F5C857] bg-[#F5C857]/10"
                : "border-gray-300 bg-gray-50 hover:border-gray-400 hover:bg-gray-100"
            }
          `}
        >
          <input
            {...getInputProps()}
            aria-label="Upload PDF file to compress"
          />

          <div
            className="w-16 h-16 bg-white border border-gray-200 text-[#F5C857] rounded-2xl flex items-center justify-center mb-5 shadow-sm"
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
              bg-[#F5C857] text-black px-8 py-3 rounded-xl text-sm sm:text-base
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
          {/* Preset mode */}
          {mode === "preset" && (
            <div>
              <p className="text-sm font-bold text-gray-700 mb-3">
                Choose compression level
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.key}
                    onClick={() => setLevel(preset.key)}
                    className={`
                      p-4 rounded-xl border-2 text-center transition-all
                      touch-manipulation min-h-[90px]
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C857]
                      ${
                        level === preset.key
                          ? "border-[#F5C857] bg-[#F5C857]/10 shadow-inner"
                          : "border-gray-200 bg-white hover:border-gray-300 shadow-sm"
                      }
                    `}
                  >
                    <span className="text-2xl block mb-2">{preset.icon}</span>
                    <p className="font-bold text-gray-900 text-sm mb-1">
                      {preset.label}
                    </p>
                    <p className="text-[10px] font-bold text-gray-600 bg-gray-100 inline-block px-2 py-0.5 rounded-full">
                      {preset.reduction}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Target mode */}
          {mode === "target" && (
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
              <p className="text-sm font-bold text-gray-700 mb-4">
                Set your target file size
              </p>

              <div className="flex gap-3 items-end">
                <div className="flex-1">
                  <label
                    htmlFor="target-size"
                    className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1"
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
                    className="
                      w-full border border-gray-300 rounded-xl px-4 py-3 min-h-[48px]
                      text-base font-bold text-gray-900
                      focus:outline-none focus:ring-2 focus:ring-[#F5C857] focus:border-[#F5C857]
                    "
                  />
                </div>
                <div className="w-[100px] shrink-0">
                  <label
                    htmlFor="target-unit"
                    className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1"
                  >
                    Unit
                  </label>
                  <select
                    id="target-unit"
                    value={targetUnit}
                    onChange={(e) => setTargetUnit(e.target.value)}
                    className="
                      w-full border border-gray-300 rounded-xl px-4 py-3 min-h-[48px]
                      text-base font-bold text-gray-900 bg-white
                      focus:outline-none focus:ring-2 focus:ring-[#F5C857] focus:border-[#F5C857]
                    "
                  >
                    <option value="MB">MB</option>
                    <option value="KB">KB</option>
                  </select>
                </div>
              </div>

              {/* Size comparison bar */}
              {isTargetValid && (
                <div className="mt-5">
                  <div className="flex justify-between text-xs font-bold text-gray-500 mb-2">
                    <span>Original: {formatSize(file.size)}</span>
                    <span className="text-[#B8941F]">
                      Target: {formatSize(targetBytes)}
                    </span>
                  </div>
                  <div className="relative w-full bg-gray-200 rounded-full h-5 overflow-hidden shadow-inner">
                    <div className="absolute inset-0 bg-red-200 rounded-full opacity-40" />
                    <div
                      className="absolute inset-y-0 left-0 bg-[#F5C857] rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max(5, (targetBytes / file.size) * 100)}%`,
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-[10px] font-bold text-black">
                        {reductionPercent}% reduction
                      </span>
                    </div>
                  </div>

                  {/* Quick targets */}
                  <div className="mt-4">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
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
                            className="
                                px-3 py-1.5 min-h-[36px] bg-gray-50 hover:bg-[#F5C857]/20
                                rounded-lg text-xs font-bold text-gray-700
                                transition-colors border border-gray-200 hover:border-[#F5C857]
                                touch-manipulation
                              "
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {reductionPercent > 80 && (
                    <div className="mt-4 bg-orange-50 border border-orange-200 rounded-xl p-3">
                      <p className="text-xs font-medium text-orange-800">
                        ⚠️ Compressing by more than 80% may reduce quality
                        significantly.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {mode === "target" && targetSize && !isTargetValid && (
                <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-3">
                  <p className="text-xs font-medium text-red-700">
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
