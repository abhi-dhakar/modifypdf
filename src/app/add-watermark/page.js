"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  UploadCloud,
  File as FileIcon,
  Download,
  Loader2,
  X,
  Type,
  Image as ImageIcon,
  Check,
  ArrowLeft,
  Wand2,
  Settings2,
  LayoutGrid,
  Shield,
  Zap,
  Smartphone,
  ZoomIn,
  ZoomOut,
  Eye,
  Sliders,
} from "lucide-react";
import { PDFDocument, rgb, degrees, StandardFonts } from "pdf-lib";
import dynamic from "next/dynamic";

const WatermarkPdfViewer = dynamic(
  () => import("@/components/WatermarkPdfViewer"),
  { ssr: false },
);

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16) / 255,
        g: parseInt(result[2], 16) / 255,
        b: parseInt(result[3], 16) / 255,
      }
    : { r: 0, g: 0, b: 0 };
};

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------
const FONT_OPTIONS = [
  { label: "Helvetica Bold", value: StandardFonts.HelveticaBold },
  { label: "Helvetica", value: StandardFonts.Helvetica },
  { label: "Times Bold", value: StandardFonts.TimesRomanBold },
  { label: "Times Roman", value: StandardFonts.TimesRoman },
  { label: "Courier Bold", value: StandardFonts.CourierBold },
  { label: "Courier", value: StandardFonts.Courier },
];

const GRID_POSITIONS = [
  "top-left",
  "top-center",
  "top-right",
  "middle-left",
  "center",
  "middle-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
];

const DEFAULT_SETTINGS = {
  text: "EXAMPLE",
  fontFamily: StandardFonts.HelveticaBold,
  color: "#ff0000",
  opacity: 0.3,
  rotation: 45,
  fontSize: 60,
  position: "center",
};

const DEFAULT_ZOOM = 0.6;
const MINIMUM_PROCESSING_MS = 6000;

const FEATURES = [
  {
    icon: Shield,
    title: "100% Private",
    desc: "Files never leave your device. Everything is processed in your browser.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    desc: "No uploads, no waiting. Watermarking happens instantly.",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: Smartphone,
    title: "Works on Mobile",
    desc: "Fully optimized for phones and tablets.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
];

const WHY_WATERMARK = [
  {
    title: "Protect Your Copyright",
    text: "Stamp your name across every page to prevent unauthorized copying.",
  },
  {
    title: "Label Document Status",
    text: "Mark files as DRAFT, CONFIDENTIAL, or FINAL clearly.",
  },
  {
    title: "Strengthen Your Brand",
    text: "Add your brand name to reports, proposals, and whitepapers.",
  },
];

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
export default function AddWatermarkPage() {
  const [step, setStep] = useState(1);
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState(null);

  const [previewUrl, setPreviewUrl] = useState(null);
  const [isUpdatingPreview, setIsUpdatingPreview] = useState(false);
  const [numPages, setNumPages] = useState(null);
  const [mobileView, setMobileView] = useState("preview");
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);

  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  const updateSetting = useCallback(
    (key, val) => setSettings((s) => ({ ...s, [key]: val })),
    [],
  );

  const debounceRef = useRef(null);
  const previewUrlRef = useRef(null);
  const isMountedRef = useRef(true);
  const renderIdRef = useRef(0);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  // ---------------------------------------------------------------------------
  // PDF generation
  // ---------------------------------------------------------------------------
  const generatePdf = useCallback(async (currentFile, currentSettings) => {
    try {
      const arrayBuffer = await currentFile.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const font = await pdfDoc.embedFont(currentSettings.fontFamily);
      const { r, g, b } = hexToRgb(currentSettings.color);
      const sizeNum = Number(currentSettings.fontSize);
      const pos = currentSettings.position;

      pdfDoc.getPages().forEach((page) => {
        const { width, height } = page.getSize();
        const tw = font.widthOfTextAtSize(currentSettings.text, sizeNum);
        const th = font.heightAtSize(sizeNum);
        const m = 40;

        let cx = width / 2,
          cy = height / 2;
        if (pos.includes("left")) cx = m + tw / 2;
        if (pos.includes("right")) cx = width - m - tw / 2;
        if (pos.includes("top")) cy = height - m - th / 2;
        if (pos.includes("bottom")) cy = m + th / 2;

        const rad = (Number(currentSettings.rotation) * Math.PI) / 180;
        const x = cx - (tw / 2) * Math.cos(rad) + (th / 2) * Math.sin(rad);
        const y = cy - (tw / 2) * Math.sin(rad) - (th / 2) * Math.cos(rad);

        page.drawText(currentSettings.text, {
          x,
          y,
          size: sizeNum,
          font,
          color: rgb(r, g, b),
          opacity: Number(currentSettings.opacity),
          rotate: degrees(Number(currentSettings.rotation)),
        });
      });

      const bytes = await pdfDoc.save();
      return URL.createObjectURL(
        new Blob([bytes], { type: "application/pdf" }),
      );
    } catch (err) {
      if (process.env.NODE_ENV === "development") {
        console.warn("[Watermark] Generation failed:", err);
      }
      return null;
    }
  }, []);

  // ---------------------------------------------------------------------------
  // Live preview
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (!file || step !== 2) return;
    setIsUpdatingPreview(true);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    const renderId = ++renderIdRef.current;

    debounceRef.current = setTimeout(async () => {
      const url = await generatePdf(file, settings);
      if (renderId !== renderIdRef.current || !isMountedRef.current) {
        if (url) URL.revokeObjectURL(url);
        return;
      }
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = url;
      setPreviewUrl(url);
      setIsUpdatingPreview(false);
    }, 400);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [file, settings, step, generatePdf]);

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------
  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    setFileError(null);
    if (!selected) return;
    if (selected.type !== "application/pdf") {
      setFileError("Please select a valid PDF file.");
      return;
    }
    setFile(selected);
    setNumPages(null);
    setStep(2);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files?.[0];
    setFileError(null);
    if (!dropped) return;
    if (dropped.type !== "application/pdf") {
      setFileError("Please drop a valid PDF file.");
      return;
    }
    setFile(dropped);
    setNumPages(null);
    setStep(2);
  };

  const startOver = useCallback(() => {
    setFile(null);
    setFileError(null);
    setNumPages(null);
    setStep(1);
    setProgress(0);
    setMobileView("preview");
  }, []);

  const handleApply = useCallback(() => {
    if (!previewUrl || isUpdatingPreview) return;
    setStep(3);
    setProgress(0);

    const progressInterval = setInterval(() => {
      setProgress((p) => (p >= 90 ? p : p + 2));
    }, MINIMUM_PROCESSING_MS / 50);

    setTimeout(() => {
      clearInterval(progressInterval);
      setProgress(100);
      setTimeout(() => setStep(4), 300);
    }, MINIMUM_PROCESSING_MS);
  }, [previewUrl, isUpdatingPreview]);

  const handleDownload = useCallback(() => {
    const url = previewUrlRef.current || previewUrl;
    if (!url) return;
    const link = document.createElement("a");
    link.href = url;
    link.download = `watermarked_${file?.name ?? "document.pdf"}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [previewUrl, file]);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
    <div className="max-w-6xl mx-auto">
      {/* ── STEP 1: Upload ────────────────────────────────────────────── */}
      {step === 1 && (
        <>
          <div className="mb-6">
            <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight mb-2 sm:mb-3">
              Add Watermark to PDF
            </h1>
            <p className="text-gray-500 text-base max-w-2xl leading-relaxed">
              Stamp text onto your PDF documents permanently. Files are
              processed securely in your browser and never leave your device.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm mb-10">
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              className="relative border-2 border-dashed border-gray-300 rounded-xl sm:rounded-2xl bg-gray-50/50 hover:bg-gray-50 transition-colors flex flex-col items-center justify-center py-14 sm:py-20 px-4 text-center group"
            >
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                aria-label="Upload PDF file to add watermark"
              />
              <div
                className="w-16 h-16 bg-white border border-gray-200 text-[#7AB2B2] rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-105 transition-transform"
                aria-hidden="true"
              >
                <UploadCloud size={30} strokeWidth={2} />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                Upload PDF File
              </h2>
              <p className="text-sm sm:text-base text-gray-500 mb-6">
                Drag and drop or click to browse
              </p>
              <span
                className="bg-[#7AB2B2] text-white px-8 py-3 rounded-xl text-sm font-semibold shadow-md min-h-[48px] flex items-center pointer-events-none select-none"
                aria-hidden="true"
                tabIndex={-1}
              >
                Select PDF File
              </span>
            </div>
            {fileError && (
              <p
                role="alert"
                className="mt-3 text-sm text-red-600 font-medium text-center"
              >
                {fileError}
              </p>
            )}
          </div>

          {/* SEO Content */}
          <div className="max-w-4xl mx-auto">
            <section className="mb-10">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                How to Add a Watermark
              </h2>
              <ol className="list-decimal pl-5 space-y-2 mb-8 text-base text-gray-600 leading-relaxed">
                <li>
                  <strong>Upload your PDF</strong> — drag & drop or click to
                  browse.
                </li>
                <li>
                  <strong>Customize</strong> — type text, pick font, color,
                  position and opacity.
                </li>
                <li>
                  <strong>Preview</strong> — see the watermark live on every
                  page.
                </li>
                <li>
                  <strong>Download</strong> — get your stamped PDF in seconds.
                </li>
              </ol>
            </section>

            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 list-none">
              {FEATURES.map((f) => (
                <li
                  key={f.title}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-sm transition-shadow"
                >
                  <div
                    className={`${f.bg} ${f.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}
                    aria-hidden="true"
                  >
                    <f.icon size={24} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-base mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-gray-600">{f.desc}</p>
                </li>
              ))}
            </ul>

            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                Why Watermark Your PDF?
              </h2>
              <ul className="space-y-4 list-none">
                {WHY_WATERMARK.map((item) => (
                  <li
                    key={item.title}
                    className="bg-white border border-gray-200 rounded-xl p-5"
                  >
                    <h3 className="font-bold text-gray-900 text-base mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600">{item.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </>
      )}

      {/* ── STEP 2: Editor ───────────────────────────────────────────── */}
      {step === 2 && (
  <div className="flex flex-col lg:flex-row gap-4 items-start ">

    {/* ─── Mobile 3-tab bar — fixed below navbar ─── */}
    <div
      className="
        lg:hidden
        fixed top-[60px] left-0 right-0 z-40
        bg-white/95 backdrop-blur-md
        border-b border-gray-200 shadow-sm
        px-3 py-2 
      "
    >
      <div className="flex gap-1.5">
        {[
          { id: "preview",  label: "Preview",  icon: Eye      },
          { id: "settings", label: "Settings", icon: Sliders  },
          { id: "download", label: "Download", icon: Download },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => {
              if (id === "download") {
                handleApply();
              } else {
                setMobileView(id);
              }
            }}
            disabled={id === "download" && (isUpdatingPreview || !previewUrl)}
            className={`
              flex-1 flex items-center justify-center gap-1.5
              py-2.5 rounded-xl text-sm font-bold transition-all min-h-[40px]
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500
              ${id === "download"
                ? isUpdatingPreview || !previewUrl
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-[#7AB2B2] text-white shadow-sm active:scale-[0.97]"
                : mobileView === id
                  ? "bg-gray-100 text-gray-900 shadow-sm"
                  : "text-gray-500 active:bg-gray-50"
              }
            `}
          >
            <Icon size={15} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>
    </div>

    {/* Spacer for fixed mobile tab bar */}
    <div className="lg:hidden h-[56px] w-full shrink-0" aria-hidden="true" />

    {/* ─── Preview panel ─── */}
    <div
      className={`
        flex-1 w-full bg-gray-100 rounded-2xl border border-gray-200
        overflow-hidden flex flex-col
        h-[calc(100vh-180px)] lg:h-[calc(100vh-30px)]
        ${mobileView !== "preview" ? "hidden lg:flex" : "flex"}
      `}
    >
      
            {/* Compact header bar */}
            <div className="bg-white/95 backdrop-blur-sm border-b border-gray-200 px-3 py-2 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <FileIcon
                  size={16}
                  className="text-cyan-600 shrink-0"
                  aria-hidden="true"
                />
                <p className="text-xs font-semibold text-gray-700 truncate max-w-[140px] sm:max-w-[300px]">
                  {file?.name}
                </p>
                {numPages && (
                  <span className="text-[10px] text-gray-400 font-medium shrink-0">
                    {numPages} pg{numPages !== 1 ? "s" : ""}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {/* Zoom */}
                <div className="hidden sm:flex items-center bg-gray-100 rounded-lg p-0.5 gap-0.5">
                  <button
                    onClick={() => setZoom((z) => Math.max(0.3, z - 0.1))}
                    aria-label="Zoom out"
                    className="p-1 hover:bg-white rounded transition-colors text-gray-500"
                  >
                    <ZoomOut size={13} />
                  </button>
                  <span className="text-[10px] font-bold text-gray-500 w-8 text-center">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    onClick={() => setZoom((z) => Math.min(3, z + 0.1))}
                    aria-label="Zoom in"
                    className="p-1 hover:bg-white rounded transition-colors text-gray-500"
                  >
                    <ZoomIn size={13} />
                  </button>
                </div>

                <button
                  onClick={startOver}
                  className="flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-red-600 px-2 py-1 rounded-lg hover:bg-red-50 transition-colors min-h-[32px]"
                >
                  <X size={13} aria-hidden="true" />
                  <span className="hidden sm:inline">Close</span>
                </button>
              </div>
            </div>

            {/* Preview area */}
            <div className="relative flex-1 overflow-y-auto p-3 sm:p-6 bg-[#eaebee]">
              {isUpdatingPreview && (
                <div className="sticky top-2 mx-auto w-fit bg-gray-900/80 backdrop-blur text-white px-4 py-1.5 rounded-full shadow-lg flex items-center gap-2 text-[11px] font-medium z-20">
                  <Loader2
                    size={12}
                    className="animate-spin text-cyan-400"
                    aria-hidden="true"
                  />
                  Updating…
                </div>
              )}

              {previewUrl ? (
                <WatermarkPdfViewer
                  previewUrl={previewUrl}
                  numPages={numPages}
                  setNumPages={setNumPages}
                  zoom={zoom}
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <Loader2
                    size={30}
                    className="animate-spin text-gray-400"
                    aria-label="Loading preview"
                  />
                </div>
              )}
            </div>
          </div>

          {/* ─── Settings panel (redesigned compact) ─── */}
          <div
            className={`
              w-full lg:w-[320px] shrink-0
              ${mobileView !== "settings" ? "hidden lg:block" : "block"}
            `}
          >
            <div className="bg-white border border-gray-200 rounded-2xl flex flex-col shadow-sm lg:sticky lg:top-0 lg:h-[calc(100vh-30px)]">
              {/* Scrollable settings */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* Text + Font — grouped compact */}
                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="wm-text"
                      className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 block"
                    >
                      Watermark Text
                    </label>
                    <input
                      id="wm-text"
                      type="text"
                      value={settings.text}
                      onChange={(e) => updateSetting("text", e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-3 h-10 text-sm font-medium focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                      placeholder="Enter watermark text"
                    />
                  </div>

                  <div className="flex gap-2">
                    <div className="flex-1">
                      <label
                        htmlFor="wm-font"
                        className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 block"
                      >
                        Font
                      </label>
                      <select
                        id="wm-font"
                        value={settings.fontFamily}
                        onChange={(e) =>
                          updateSetting("fontFamily", e.target.value)
                        }
                        className="w-full border border-gray-200 rounded-lg px-2 h-10 text-sm font-medium focus:ring-2 focus:ring-cyan-500 outline-none bg-white"
                      >
                        {FONT_OPTIONS.map((f) => (
                          <option key={f.value} value={f.value}>
                            {f.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Color */}
                    <div>
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 block">
                        Color
                      </label>
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-gray-200 cursor-pointer hover:scale-105 transition-transform">
                        <input
                          type="color"
                          value={settings.color}
                          onChange={(e) =>
                            updateSetting("color", e.target.value)
                          }
                          className="absolute -top-2 -left-2 w-16 h-16 cursor-pointer"
                          aria-label="Watermark color"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Position grid — compact */}
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                    Position
                  </p>
                  <div
                    className="grid grid-cols-3 gap-1.5 bg-gray-50 p-2 rounded-xl border border-gray-100 max-w-[160px] mx-auto"
                    role="radiogroup"
                    aria-label="Watermark position"
                  >
                    {GRID_POSITIONS.map((pos) => (
                      <button
                        key={pos}
                        onClick={() => updateSetting("position", pos)}
                        role="radio"
                        aria-checked={settings.position === pos}
                        aria-label={pos.replace(/-/g, " ")}
                        className={`
                          aspect-square rounded-lg border-2 transition-all
                          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400
                          min-h-[32px]
                          ${
                            settings.position === pos
                              ? "border-[#7AB2B2] bg-[#7AB2B2]/20"
                              : "border-gray-200 bg-white hover:border-gray-300"
                          }
                        `}
                      />
                    ))}
                  </div>
                </div>

                {/* Sliders — compact inline */}
                <div className="space-y-3">
                  {[
                    {
                      key: "fontSize",
                      label: "Size",
                      min: 12,
                      max: 150,
                      step: 1,
                      fmt: (v) => `${v}px`,
                    },
                    {
                      key: "opacity",
                      label: "Opacity",
                      min: 0.05,
                      max: 1,
                      step: 0.05,
                      fmt: (v) => `${Math.round(v * 100)}%`,
                    },
                    {
                      key: "rotation",
                      label: "Rotation",
                      min: -90,
                      max: 90,
                      step: 1,
                      fmt: (v) => `${v}°`,
                    },
                  ].map((s) => (
                    <div key={s.key}>
                      <div className="flex justify-between items-center mb-1">
                        <label
                          htmlFor={`sl-${s.key}`}
                          className="text-[10px] font-bold text-gray-400 uppercase tracking-wider"
                        >
                          {s.label}
                        </label>
                        <span className="text-[10px] font-bold text-gray-600 bg-gray-100 px-2 py-0.5 rounded">
                          {s.fmt(settings[s.key])}
                        </span>
                      </div>
                      <input
                        id={`sl-${s.key}`}
                        type="range"
                        min={s.min}
                        max={s.max}
                        step={s.step}
                        value={settings[s.key]}
                        onChange={(e) =>
                          updateSetting(s.key, Number(e.target.value))
                        }
                        className="w-full accent-cyan-600 h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Desktop-only Apply button */}
              <div className="hidden lg:block p-3 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl">
                <button
                  onClick={handleApply}
                  disabled={isUpdatingPreview || !previewUrl}
                  className="
                    w-full flex items-center justify-center gap-2
                    bg-[#7AB2B2] hover:bg-[#689f9f]
                    disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed
                    text-white font-bold text-sm
                    px-4 py-3 min-h-[44px] rounded-xl
                    transition-all shadow-sm
                    active:scale-[0.98] touch-manipulation
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400
                  "
                >
                  <Wand2 size={16} aria-hidden="true" />
                  {isUpdatingPreview ? "Generating…" : "Apply Watermark"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── STEP 3: Processing ───────────────────────────────────────── */}
      {step === 3 && (
        <div className="w-full max-w-6xl mx-auto px-4 min-h-[calc(100vh-60px)] md:min-h-screen flex items-center justify-center py-4">
          <div className="w-full grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-4 lg:gap-6 items-stretch">
            <div className="bg-white border border-gray-200 rounded-2xl lg:rounded-3xl p-8 sm:p-12 text-center shadow-sm flex flex-col items-center justify-center">
              <Loader2
                className="animate-spin w-14 h-14 text-[#7AB2B2] mb-6"
                aria-hidden="true"
              />
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                Applying Watermark…
              </h2>
              <p className="text-gray-500 text-base mb-8" aria-live="polite">
                Stamping text onto all pages.
              </p>
              <div
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Processing progress"
                className="w-full max-w-md bg-gray-100 rounded-full h-2.5 mb-2 overflow-hidden"
              >
                <div
                  className="bg-[#7AB2B2] h-full rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-sm font-bold text-[#7AB2B2]">
                {progress}%
              </span>
            </div>

            <div
              className="border-2 border-dashed border-gray-300 bg-gray-50 rounded-2xl lg:rounded-3xl flex items-center justify-center min-h-[200px] lg:min-h-0"
              aria-hidden="true"
            >
              <p className="text-gray-400 text-sm font-bold uppercase tracking-wider">
                Advertisement
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── STEP 4: Success ──────────────────────────────────────────── */}
      {step === 4 && (
        <div className="bg-white border border-gray-200 rounded-3xl p-8 sm:p-16 text-center shadow-sm max-w-3xl mx-auto mt-10">
          <div
            className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
            aria-hidden="true"
          >
            <Check size={40} strokeWidth={3} />
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-gray-900 mb-4">
            Watermark Applied! 🎉
          </h2>
          <p className="text-gray-500 text-base sm:text-lg mb-10">
            Your watermarked PDF is ready to download.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleDownload}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#7AB2B2] hover:bg-[#689f9f] text-white font-bold text-base px-8 py-4 min-h-[54px] rounded-xl transition-all shadow-md active:scale-[0.98] touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Download size={20} aria-hidden="true" /> Download PDF
            </button>
            <button
              onClick={startOver}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white border-2 border-gray-200 text-gray-700 hover:bg-gray-50 font-bold text-base px-8 py-4 min-h-[54px] rounded-xl transition-all active:scale-[0.98] touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
            >
              <ArrowLeft size={18} aria-hidden="true" /> Start Over
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
