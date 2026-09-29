"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ToolLayout from "@/components/ToolLayout";
import SortableImageList from "@/components/SortableImageList";
import JpgToPdfSeoContent from "@/components/seo/JpgToPdfSeoContent";
import { setStoredFiles, setJpgToPdfSettings } from "@/lib/fileStore";
import { useSidebar } from "@/components/SidebarContext";
import {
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
          className={`fixed right-0 z-40 bg-nb-cream/95 backdrop-blur border-b-[3px] border-nb-ink flex items-center px-3 sm:px-5 transition-[left] duration-300 ease-in-out top-[56px] left-0 md:top-0 ${isCollapsed ? "md:left-[70px]" : "md:left-[180px]"}`}
        >
          <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 py-2">
            {/* Left: file count + add more */}
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xs sm:text-sm font-semibold text-nb-ink-soft truncate">
                <span className="hidden sm:inline">
                  {files.length} image{files.length !== 1 ? "s" : ""}
                </span>
                <span className="sm:hidden">{files.length} img</span>
              </span>

              <button
                type="button"
                onClick={open}
                className="ml-1 flex min-h-[34px] items-center gap-1 border-2 border-nb-ink bg-nb-paper px-2.5 py-1.5 text-xs font-bold text-nb-ink shadow-nb-xs transition-all hover:-translate-y-0.5 hover:bg-nb-lemon focus-visible:outline-none"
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
                  className={`flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] text-xs font-bold transition-all focus-visible:outline-none ${ showSettings ? "border-2 border-nb-ink bg-nb-lemon text-nb-ink shadow-nb-xs" : "border-2 border-nb-ink text-nb-ink-soft hover:bg-nb-lemon-soft" }`}
                  aria-expanded={showSettings}
                  aria-haspopup="true"
                >
                  <Settings2 size={13} aria-hidden="true" />
                  <span className="hidden sm:inline">Settings</span>
                  {settingsSummary && (
                    <span className="hidden md:inline text-[10px] text-nb-ink-soft/65 ml-1">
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
                    className="absolute right-0 top-full mt-2 z-50 w-[320px] sm:w-[380px] bg-nb-paper border-2 border-nb-ink shadow-nb-lg p-4 sm:p-5 animate-fadeIn"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-sm font-bold text-nb-ink">
                        Document Settings
                      </p>
                      <button
                        onClick={() => setShowSettings(false)}
                        className="text-nb-ink-soft/65 hover:text-nb-ink-soft p-1"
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
                          className="text-[10px] font-bold text-nb-ink-soft/65 uppercase tracking-wider block mb-1"
                        >
                          Page Size
                        </label>
                        <select
                          id="dd-page-size"
                          value={pageSize}
                          onChange={(e) => setPageSize(e.target.value)}
                          className="w-full border-2 border-nb-ink px-3 h-10 text-sm font-medium text-nb-ink focus:outline-none bg-nb-paper"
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
                          className="text-[10px] font-bold text-nb-ink-soft/65 uppercase tracking-wider block mb-1"
                        >
                          Orientation
                        </label>
                        <select
                          id="dd-orientation"
                          value={orientation}
                          onChange={(e) => setOrientation(e.target.value)}
                          disabled={pageSize === "fit"}
                          className="w-full border-2 border-nb-ink px-3 h-10 text-sm font-medium text-nb-ink focus:outline-none bg-nb-paper disabled:bg-nb-cream-deep disabled:text-nb-ink-soft/65"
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
                            className="text-[10px] font-bold text-nb-ink-soft/65 uppercase tracking-wider"
                          >
                            Margin
                          </label>
                          <span className="text-[10px] font-bold text-nb-ink-soft bg-nb-cream-deep px-2 py-0.5">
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
                          className="w-full accent-[#4A70A9] h-1.5 bg-nb-cream-deep appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between text-[10px] font-bold text-nb-ink-soft/65 mt-1">
                          <span>None</span>
                          <span>Large</span>
                        </div>
                      </div>

                      {pageSize !== "fit" && (
                        <div className="flex items-start gap-2 border-2 border-nb-ink bg-nb-sky/40 p-2.5">
                          <Maximize2
                            size={12}
                            className="text-nb-ink shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <p className="text-[11px] font-medium text-nb-ink-soft">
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
                className={`nb-btn nb-btn-sm ${isLoading || files.length === 0 ? "cursor-not-allowed border-dashed bg-nb-paper text-nb-ink/40 shadow-none" : "bg-nb-lemon hover:bg-nb-ink hover:text-nb-cream"}`}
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
                className="text-nb-ink-soft/65 hover:text-nb-coral-deep transition-colors min-h-[34px] px-1 focus-visible:outline-none"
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
              className="mb-4 flex items-center gap-3 border-2 border-nb-ink bg-nb-coral px-4 py-3 text-sm text-nb-cream"
            >
              <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
              <span className="flex-1">{error}</span>
              <button
                onClick={() => setError(null)}
                className="text-nb-coral-deep hover:text-nb-coral-deep font-bold text-lg leading-none"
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
              className={`border-[3px] border-dashed cursor-pointer p-10 sm:p-16 lg:p-20 text-center flex flex-col items-center justify-center transition-colors duration-200 min-h-[280px] focus-visible:outline-none ${ isDragActive ? "border-nb-ink bg-nb-coral" : "border-nb-ink bg-nb-cream hover:-translate-y-0.5 hover:bg-nb-cream-deep hover:shadow-nb" }`}
            >
              <input {...getInputProps()} aria-label="Upload images" />
              <div
                className="mb-6 flex h-16 w-16 -rotate-3 items-center justify-center border-[3px] border-nb-ink bg-nb-lemon text-nb-ink shadow-nb-sm"
                aria-hidden="true"
              >
                <ImageIcon size={30} strokeWidth={1.5} />
              </div>
              <p className="font-display text-xl tracking-tight text-nb-ink sm:text-2xl">
                {isDragActive
                  ? "Drop your images here"
                  : "Drag & drop images here"}
              </p>
              <p className="text-nb-ink-soft/75 text-sm sm:text-base mb-8">
                Supports JPG, JPEG, and PNG
              </p>
              <button
                type="button"
                onClick={open}
                className="nb-btn nb-btn-yellow nb-btn-lg pointer-events-none"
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

      {/* Full-width SEO landing content */}
      <JpgToPdfSeoContent />
    </>
  );
}
