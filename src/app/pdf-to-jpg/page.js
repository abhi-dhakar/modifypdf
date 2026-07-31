"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ToolLayout from "@/components/ToolLayout";
import PdfToJpgSeoContent from "@/components/seo/PdfToJpgSeoContent";
import dynamic from "next/dynamic";
import { setStoredFiles, setPdfToJpgSettings } from "@/lib/fileStore";
import { useSidebar } from "@/components/SidebarContext";
import {
  ImageDown,
  UploadCloud,
  Settings2,
  Image as ImageIcon,
  CheckSquare,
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
// Constants
// ---------------------------------------------------------------------------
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
      if (settingsRef.current && !settingsRef.current.contains(e.target)) {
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
          <div
            className={`
        fixed right-0 z-40
        bg-white/95 backdrop-blur-md
        border-b border-gray-200 shadow-sm
        flex items-center
        px-3 sm:px-5
        transition-[left] duration-300 ease-in-out
        top-[56px] left-0
        md:top-0
        ${isCollapsed ? "md:left-[70px]" : "md:left-[180px]"}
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
                flex items-center gap-1.5 px-3 py-1.5 
                text-xs font-bold whitespace-nowrap transition-all min-h-[34px]
                focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary
                ${
                  convertMode === key
                    ? "bg-primary/20 text-primary"
                    : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                }
              `}
                  >
                    <Icon size={13} aria-hidden="true" />
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                ))}

                {convertMode === "selected" && selectedPages.length > 0 && (
                  <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-1 ">
                    {selectedPages.length} selected
                  </span>
                )}
              </div>

              {/* Right: settings + convert + close */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className={`
              flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] 
              text-xs font-bold transition-all
              focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary
              ${
                showSettings
                  ? "bg-gray-200 text-black border border-gray-400"
                  : "border border-gray-300 text-gray-600 hover:bg-gray-200"
              }
            `}
                  aria-expanded={showSettings}
                  aria-haspopup="true"
                >
                  <Settings2 size={13} aria-hidden="true" />
                  <span className="hidden  sm:inline">Settings</span>
                  <span className="hidden md:inline text-[10px] text-gray-400 ml-0.5">
                    ({settingsSummary})
                  </span>
                  <ChevronDown
                    size={11}
                    className={`transition-transform duration-200 ${showSettings ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>

                <button
                  onClick={handleConvert}
                  disabled={isLoading || !canConvert}
                  className={`
              flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 min-h-[34px] 
              font-bold text-xs sm:text-sm transition-all shadow-sm
              focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary
              ${
                !canConvert
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : isLoading
                    ? "bg-primary/50 text-white cursor-wait"
                    : "bg-primary text-white hover:bg-primary-hover hover:rounded-sm active:scale-[0.98]"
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

                <button
                  onClick={removeFile}
                  className="text-gray-400 hover:text-red-500 transition-colors min-h-[34px] px-1
                       focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-400 rounded"
                  aria-label="Remove file"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Settings dropdown */}
          {showSettings && (
            <div ref={settingsRef}>
              {/* Mobile */}
              <div className="md:hidden">
                <div
                  className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[9998]"
                  onClick={() => setShowSettings(false)}
                  aria-hidden="true"
                />
                <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-none">
                  <div className="w-full max-w-[340px] pointer-events-auto bg-white border border-gray-200 rounded-sm shadow-2xl p-5">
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
                              className={`flex-1 py-2.5  text-sm font-bold border-2 transition-all min-h-[44px]
                          ${format === f ? "border-primary bg-primary/10 text-primary" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}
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
                          className="w-full accent-primary h-1.5 bg-gray-200  appearance-none cursor-pointer disabled:opacity-40"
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
                          className="w-full accent-primary h-1.5 bg-gray-200  appearance-none cursor-pointer"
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

              {/* Desktop */}
              <div
                className={`
            hidden md:block
            fixed z-50
            top-[52px]
            transition-[right] duration-300
            right-15 lg:right-19
          `}
              >
                <div className="w-[360px] bg-white border rounded-sm border-gray-200  shadow-2xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-bold text-gray-900">
                      Output Settings
                    </p>
                    <button
                      onClick={() => setShowSettings(false)}
                      className="text-gray-700 hover:text-gray-800 p-1"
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
                            className={`flex-1 py-2  text-sm font-bold border-2 transition-all min-h-[40px]
                        ${format === f ? "border-gray-600 bg-gray-400/10 text-black" : "border-gray-200 text-gray-600 hover:border-gray-400"}`}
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
                        className="w-full accent-gray-700 h-1.5 bg-gray-200  appearance-none cursor-pointer disabled:opacity-40"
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
                        className="w-full accent-gray-700 h-1.5 bg-gray-200  appearance-none cursor-pointer"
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

          <div className="h-[1px]" aria-hidden="true" />
        </>
      )}

      {hasFile && <div className="h-[50px]" aria-hidden="true" />}

      <ToolLayout
        title="PDF to JPG"
        description="Convert PDF pages to high-quality JPG or PNG images instantly."
        hideHeader={hasFile}
        noCard={hasFile}
      >
        <div className="w-full text-left">
          {error && (
            <div
              role="alert"
              className="mb-4 flex items-center gap-3  border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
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

          {!hasFile && (
            <div
              {...getRootProps()}
              className={`
                border-2 border-dashed  cursor-pointer
                p-10 sm:p-16 lg:p-20
                text-center flex flex-col items-center justify-center
                transition-colors duration-200 min-h-[280px]
                focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary
                ${
                  isDragActive
                    ? "border-primary bg-teal-50"
                    : "border-gray-300 bg-gray-50 hover:border-gray-400 hover:bg-gray-100"
                }
              `}
            >
              <input
                {...getInputProps()}
                aria-label="Upload PDF to convert to images"
              />

              <div
                className="w-16 h-16 bg-white border border-gray-200 text-primary  flex items-center justify-center mb-5 shadow-sm"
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
                  bg-primary text-white px-8 py-3  text-sm sm:text-base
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

          {hasFile && (
            <div className="space-y-4">
              <div className="bg-blue-50/50 border border-blue-100  px-4 py-3">
                <p className="text-sm text-blue-500 font-medium">
                  {convertMode === "all"
                    ? "All pages will be converted to images and bundled in a ZIP download."
                    : "Click pages below to select which ones to convert to images."}
                </p>
              </div>

              {convertMode === "selected" && (
                <div className="bg-white border border-gray-200 shadow-sm  p-4 sm:p-5">
                  <PageSelector
                    file={file}
                    mode="extract"
                    selectedPages={selectedPages}
                    setSelectedPages={setSelectedPages}
                  />
                </div>
              )}

              {convertMode === "all" && (
                <div className="bg-white border border-gray-200 shadow-sm  p-8 text-center">
                  <div
                    className="w-16 h-16 bg-teal-50 text-primary  flex items-center justify-center mx-auto mb-4"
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

              {convertMode === "selected" && selectedPages.length > 0 && (
                <div className="flex items-center justify-between bg-teal-50 border border-teal-100  px-4 py-3 md:hidden">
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

      {/* Full-width SEO landing content */}
      <PdfToJpgSeoContent />
    </>
  );
}
