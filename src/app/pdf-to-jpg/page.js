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
      <Loader2 size={28} className="animate-spin text-nb-ink-soft/65" />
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
            className={`fixed right-0 z-40 bg-nb-cream/95 backdrop-blur border-b-[3px] border-nb-ink shadow-nb-sm flex items-center px-3 sm:px-5 transition-[left] duration-300 ease-in-out top-[56px] left-0 md:top-0 ${isCollapsed ? "md:left-[70px]" : "md:left-[180px]"}`}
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
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-all min-h-[34px] focus-visible:outline-none ${ convertMode === key ? "bg-nb-lemon-soft text-nb-coral-deep" : "text-nb-ink-soft/75 hover:bg-nb-cream-deep hover:text-nb-ink-soft" }`}
                  >
                    <Icon size={13} aria-hidden="true" />
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                ))}

                {convertMode === "selected" && selectedPages.length > 0 && (
                  <span className="text-[10px] font-bold text-nb-coral-deep bg-nb-lemon px-2 py-1">
                    {selectedPages.length} selected
                  </span>
                )}
              </div>

              {/* Right: settings + convert + close */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className={`flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] text-xs font-bold transition-all focus-visible:outline-none ${ showSettings ? "bg-nb-cream-deep text-nb-ink border-2 border-nb-ink" : "border-2 border-nb-ink text-nb-ink-soft hover:bg-nb-cream-deep" }`}
                  aria-expanded={showSettings}
                  aria-haspopup="true"
                >
                  <Settings2 size={13} aria-hidden="true" />
                  <span className="hidden sm:inline">Settings</span>
                  <span className="hidden md:inline text-[10px] text-nb-ink-soft/65 ml-0.5">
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
                  className={`nb-btn nb-btn-sm ${!canConvert ? "cursor-not-allowed border-dashed bg-nb-paper text-nb-ink/40 shadow-none" : isLoading ? "cursor-wait bg-nb-lemon-soft" : "bg-nb-lemon hover:bg-nb-ink hover:text-nb-cream"}`}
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
                  className="text-nb-ink-soft/65 hover:text-nb-coral-deep transition-colors min-h-[34px] px-1 focus-visible:outline-none"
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
                  className="fixed inset-0 bg-nb-ink/60 backdrop-blur z-[9998]"
                  onClick={() => setShowSettings(false)}
                  aria-hidden="true"
                />
                <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-none">
                  <div className="w-full max-w-[340px] pointer-events-auto bg-nb-paper border-2 border-nb-ink shadow-nb-lg p-5">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-sm font-bold text-nb-ink">
                        Output Settings
                      </p>
                      <button
                        onClick={() => setShowSettings(false)}
                        className="text-nb-ink-soft/65 hover:text-nb-ink-soft p-1"
                        aria-label="Close"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <p className="text-[10px] font-bold text-nb-ink-soft/65 uppercase tracking-wider mb-2">
                          Format
                        </p>
                        <div className="flex gap-2">
                          {["jpg", "png"].map((f) => (
                            <button
                              key={f}
                              onClick={() => setFormat(f)}
                              className={`flex-1 py-2.5 text-sm font-bold border-2 transition-all min-h-[44px] ${format === f ? "border-nb-ink bg-nb-lemon text-nb-coral-deep" : "border-nb-ink text-nb-ink-soft hover:border-nb-ink"}`}
                            >
                              {f.toUpperCase()}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <p className="text-[10px] font-bold text-nb-ink-soft/65 uppercase tracking-wider">
                            Quality
                          </p>
                          <span className="text-[10px] font-bold text-nb-ink-soft bg-nb-cream-deep px-2 py-0.5">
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
                          className="w-full accent-primary h-1.5 bg-nb-cream-deep appearance-none cursor-pointer disabled:opacity-40"
                        />
                        <div className="flex justify-between text-[10px] font-bold text-nb-ink-soft/65 mt-1">
                          <span>Small</span>
                          <span>Best</span>
                        </div>
                        {format === "png" && (
                          <p className="text-[10px] text-nb-ink-soft/65 mt-1">
                            PNG is always lossless
                          </p>
                        )}
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <p className="text-[10px] font-bold text-nb-ink-soft/65 uppercase tracking-wider">
                            Resolution
                          </p>
                          <span className="text-[10px] font-bold text-nb-ink-soft bg-nb-cream-deep px-2 py-0.5">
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
                          className="w-full accent-primary h-1.5 bg-nb-cream-deep appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between text-[10px] font-bold text-nb-ink-soft/65 mt-1">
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
                className={`hidden md:block fixed z-50 top-[52px] transition-[right] duration-300 right-15 lg:right-19`}
              >
                <div className="w-[360px] bg-nb-paper border-2 border-nb-ink shadow-nb-lg p-5">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-bold text-nb-ink">
                      Output Settings
                    </p>
                    <button
                      onClick={() => setShowSettings(false)}
                      className="text-nb-ink-soft hover:text-nb-ink p-1"
                      aria-label="Close"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] font-bold text-nb-ink-soft/65 uppercase tracking-wider mb-2">
                        Format
                      </p>
                      <div className="flex gap-2">
                        {["jpg", "png"].map((f) => (
                          <button
                            key={f}
                            onClick={() => setFormat(f)}
                            className={`flex-1 py-2 text-sm font-bold border-2 transition-all min-h-[40px] ${format === f ? "border-nb-ink bg-nb-ink/10 text-nb-ink" : "border-nb-ink text-nb-ink-soft hover:border-nb-ink"}`}
                          >
                            {f.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-[10px] font-bold text-nb-ink-soft/65 uppercase tracking-wider">
                          Quality
                        </p>
                        <span className="text-[10px] font-bold text-nb-ink-soft bg-nb-cream-deep px-2 py-0.5">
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
                        className="w-full accent-gray-700 h-1.5 bg-nb-cream-deep appearance-none cursor-pointer disabled:opacity-40"
                      />
                      <div className="flex justify-between text-[10px] font-bold text-nb-ink-soft/65 mt-1">
                        <span>Small Size</span>
                        <span>Best Quality</span>
                      </div>
                      {format === "png" && (
                        <p className="text-[10px] text-nb-ink-soft/65 mt-1">
                          PNG is always lossless
                        </p>
                      )}
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-[10px] font-bold text-nb-ink-soft/65 uppercase tracking-wider">
                          Resolution
                        </p>
                        <span className="text-[10px] font-bold text-nb-ink-soft bg-nb-cream-deep px-2 py-0.5">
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
                        className="w-full accent-gray-700 h-1.5 bg-nb-cream-deep appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] font-bold text-nb-ink-soft/65 mt-1">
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
              className={`border-[3px] border-dashed cursor-pointer p-10 sm:p-16 lg:p-20 text-center flex flex-col items-center justify-center transition-colors duration-200 min-h-[280px] focus-visible:outline-none ${ isDragActive ? "border-nb-ink bg-nb-mint/40" : "border-nb-ink bg-nb-cream hover:-translate-y-0.5 hover:bg-nb-cream-deep hover:shadow-nb" }`}
            >
              <input
                {...getInputProps()}
                aria-label="Upload PDF to convert to images"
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

          {hasFile && (
            <div className="space-y-4">
              <div className="bg-nb-sky/30 border-2 border-nb-ink px-4 py-3">
                <p className="text-sm text-nb-ink font-medium">
                  {convertMode === "all"
                    ? "All pages will be converted to images and bundled in a ZIP download."
                    : "Click pages below to select which ones to convert to images."}
                </p>
              </div>

              {convertMode === "selected" && (
                <div className="bg-nb-paper border-2 border-nb-ink shadow-nb-sm p-4 sm:p-5">
                  <PageSelector
                    file={file}
                    mode="extract"
                    selectedPages={selectedPages}
                    setSelectedPages={setSelectedPages}
                  />
                </div>
              )}

              {convertMode === "all" && (
                <div className="bg-nb-paper border-2 border-nb-ink shadow-nb-sm p-8 text-center">
                  <div
                    className="w-16 h-16 bg-nb-mint/40 text-nb-coral-deep flex items-center justify-center mx-auto mb-4"
                    aria-hidden="true"
                  >
                    <ImageDown size={28} />
                  </div>
                  <h3 className="font-bold text-nb-ink text-lg mb-2">
                    Convert All Pages
                  </h3>
                  <p className="text-nb-ink-soft/75 text-sm max-w-md mx-auto mb-2">
                    Every page in{" "}
                    <strong className="text-nb-ink-soft">{file.name}</strong> will
                    be converted to {format.toUpperCase()} at{" "}
                    {SCALE_LABELS[scale]}.
                  </p>
                  <p className="text-xs text-nb-ink-soft/65">
                    Click <strong>Convert All</strong> in the toolbar above to
                    start.
                  </p>
                </div>
              )}

              {convertMode === "selected" && selectedPages.length > 0 && (
                <div className="flex items-center justify-between bg-nb-mint/40 border-2 border-nb-ink px-4 py-3 md:hidden">
                  <p className="text-sm font-medium text-nb-ink">
                    {selectedPages.length} page
                    {selectedPages.length !== 1 ? "s" : ""} selected
                  </p>
                  <button
                    onClick={() => setSelectedPages([])}
                    className="text-xs font-bold text-nb-ink hover:text-nb-ink"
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
