// src/app/add-watermark/page.js
"use client";

import { useState, useEffect, useRef } from "react";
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
} from "lucide-react";
import { PDFDocument, rgb, degrees, StandardFonts } from "pdf-lib";
import dynamic from "next/dynamic";

const WatermarkPdfViewer = dynamic(
  () => import("@/components/WatermarkPdfViewer"),
  { ssr: false },
);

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

const fontOptions = [
  { label: "Helvetica Bold", value: StandardFonts.HelveticaBold },
  { label: "Helvetica Regular", value: StandardFonts.Helvetica },
  { label: "Times Roman Bold", value: StandardFonts.TimesRomanBold },
  { label: "Times Roman", value: StandardFonts.TimesRoman },
  { label: "Courier Bold", value: StandardFonts.CourierBold },
  { label: "Courier Regular", value: StandardFonts.Courier },
];

const gridPositions = [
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

/* ━━ Main Page ━━ */
export default function AddWatermarkPage() {
  const [step, setStep] = useState(1);
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState(null);

  // Preview States
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isUpdatingPreview, setIsUpdatingPreview] = useState(false);
  const [numPages, setNumPages] = useState(null);

  // Settings State
  const [settings, setSettings] = useState({
    text: "CONFIDENTIAL",
    fontFamily: StandardFonts.HelveticaBold,
    color: "#000000",
    opacity: 0.3,
    rotation: 45,
    fontSize: 60,
    position: "center",
  });

  const updateSetting = (key, val) =>
    setSettings((s) => ({ ...s, [key]: val }));
  const timeoutRef = useRef(null);
  const previewUrlRef = useRef(null);

  // 1. File Upload
  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected && selected.type === "application/pdf") {
      setFile(selected);
      setNumPages(null);
      setStep(2);
    } else {
      alert("Please select a valid PDF file.");
    }
  };

  // 2. Start Over
  const startOver = () => {
    setFile(null);
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    setPreviewUrl(null);
    previewUrlRef.current = null;
    setNumPages(null);
    setStep(1);
    setProgress(0);
  };

  // 3. Generate PDF
  const generatePdf = async () => {
    if (!file) return null;
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const font = await pdfDoc.embedFont(settings.fontFamily);
      const { r, g, b } = hexToRgb(settings.color);
      const sizeNum = Number(settings.fontSize);
      const pos = settings.position;

      pdfDoc.getPages().forEach((page) => {
        const { width, height } = page.getSize();
        const tw = font.widthOfTextAtSize(settings.text, sizeNum);
        const th = font.heightAtSize(sizeNum);
        const m = 40;

        let x = pos.includes("left")
          ? m
          : pos.includes("right")
            ? width - tw - m
            : width / 2 - tw / 2;
        let y = pos.includes("bottom")
          ? m
          : pos.includes("top")
            ? height - th - m
            : height / 2 - th / 2;

        page.drawText(settings.text, {
          x,
          y,
          size: sizeNum,
          font,
          color: rgb(r, g, b),
          opacity: Number(settings.opacity),
          rotate: degrees(Number(settings.rotation)),
        });
      });

      const bytes = await pdfDoc.save();
      const blob = new Blob([bytes], { type: "application/pdf" });
      return URL.createObjectURL(blob);
    } catch (err) {
      console.error("PDF generation failed:", err);
      return null;
    }
  };

  // 4. Live Preview Debouncer
  useEffect(() => {
    if (!file || step !== 2) return;
    setIsUpdatingPreview(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(async () => {
      const url = await generatePdf();
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = url;
      setPreviewUrl(url);
      setIsUpdatingPreview(false);
    }, 400);

    return () => clearTimeout(timeoutRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [file, settings, step]);

  // 5. Final Processing Flow
  const handleApply = () => {
    setStep(3);
    setProgress(0);
    const iv = setInterval(() => {
      setProgress((p) => {
        if (p >= 95) {
          clearInterval(iv);
          return 95;
        }
        return p + 2;
      });
    }, 120);
    setTimeout(() => {
      clearInterval(iv);
      setProgress(100);
      setTimeout(() => setStep(4), 400);
    }, 6500);
  };

  // 6. Download
  const handleDownload = () => {
    if (!previewUrl) return;
    const a = document.createElement("a");
    a.href = previewUrl;
    a.download = `watermarked_${file.name}`;
    a.click();
  };

  return (
    <div className="max-w-6xl mx-auto pb-10">
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .react-pdf__Page__canvas {
          max-width: 100% !important;
          height: auto !important;
          border-radius: 8px;
        }
      `,
        }}
      />

      {/* ━━ STEP 1: Upload + Content ━━ */}
      {step === 1 && (
        <>
          <div className="mb-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">
              Add Watermark to PDF
            </h1>
            <p className="text-gray-500 text-sm sm:text-base max-w-2xl">
              Stamp text onto your PDF documents permanently. Files are
              processed securely in your browser and never leave your device.
            </p>
          </div>

          {/* Upload Box */}
          <div className="bg-white border border-gray-200 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-sm mb-10">
            <div className="relative border-2 border-dashed border-gray-300 rounded-xl sm:rounded-2xl bg-gray-50/50 hover:bg-gray-50 transition-colors flex flex-col items-center justify-center py-14 sm:py-16 px-4 text-center group">
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />

              <div className="w-16 h-16 bg-white border border-gray-200 text-cyan-600 rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-105 transition-transform duration-300">
                <UploadCloud size={30} strokeWidth={2} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1.5">
                Upload PDF File
              </h3>
              <p className="text-sm text-gray-500 mb-5">
                Drag and drop your file here, or click to browse
              </p>
              <button className="bg-gray-900 text-white px-7 py-2.5 rounded-xl text-sm font-semibold shadow-md pointer-events-none">
                Select PDF File
              </button>
            </div>
          </div>

          {/* ━━ SEO Content Below Upload ━━ */}
          <article className="max-w-4xl mx-auto">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
              How to Add a Watermark to a PDF
            </h2>
            <ol className="list-decimal pl-5 space-y-2 mb-8 text-sm sm:text-base text-gray-600 leading-relaxed">
              <li>
                <strong>Upload your PDF</strong> — Click the upload area or drag
                and drop your file into the box above.
              </li>
              <li>
                <strong>Customize your watermark</strong> — Type your text, pick
                a font, choose a color, and set the position and opacity using
                our live editor.
              </li>
              <li>
                <strong>Preview in real-time</strong> — See exactly how your
                watermark will look on every page before downloading.
              </li>
              <li>
                <strong>Download instantly</strong> — Click Apply and get your
                stamped PDF in seconds.
              </li>
            </ol>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              {[
                {
                  icon: Shield,
                  title: "100% Private",
                  desc: "Your files never leave your device. Everything is processed in your browser — nothing is uploaded to any server.",
                  color: "text-emerald-600",
                  bg: "bg-emerald-50",
                },
                {
                  icon: Zap,
                  title: "Lightning Fast",
                  desc: "No uploads, no waiting. Watermarking happens instantly using your browser's built-in power.",
                  color: "text-amber-600",
                  bg: "bg-amber-50",
                },
                {
                  icon: Smartphone,
                  title: "Works on Mobile",
                  desc: "Fully optimized for phones and tablets. Watermark a contract from your iPhone or Android device.",
                  color: "text-blue-600",
                  bg: "bg-blue-50",
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-sm transition-shadow"
                >
                  <div
                    className={`${f.bg} ${f.color} w-10 h-10 rounded-lg flex items-center justify-center mb-3`}
                  >
                    <f.icon size={20} strokeWidth={2} />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">
                    {f.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
              Why Add a Watermark to Your PDF?
            </h2>
            <div className="space-y-4 mb-8">
              {[
                {
                  title: "Protect Your Copyright",
                  text: "Stamp your name or company logo across every page to prevent unauthorized copying and distribution of your documents.",
                },
                {
                  title: "Label Document Status",
                  text: "Clearly mark files as DRAFT, CONFIDENTIAL, FINAL, or SAMPLE so there is no confusion about the version or status of a document.",
                },
                {
                  title: "Strengthen Your Brand",
                  text: "Add your brand name to reports, proposals, and whitepapers. Every page carries your identity when it's shared with clients or partners.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-gray-200 rounded-xl p-5"
                >
                  <h3 className="font-semibold text-gray-900 text-sm sm:text-base mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3 mb-8">
              {[
                {
                  q: "Is this watermark tool really free?",
                  a: "Yes, completely free. No hidden costs, no sign-ups, no limits on the number of files you can process.",
                },
                {
                  q: "Can I change the color of the watermark?",
                  a: "Absolutely. You can pick any color using the color picker to match your brand or document style.",
                },
                {
                  q: "Does adding a watermark affect PDF quality?",
                  a: "No. Watermarking only draws text on top of the existing pages. The original content quality remains unchanged.",
                },
                {
                  q: "Is my document secure?",
                  a: "100%. Your PDF is processed entirely inside your browser. We never upload, store, or see your files.",
                },
                {
                  q: "Can I use this on my phone?",
                  a: "Yes. Our tool is fully responsive and works perfectly on iPhones, Android phones, tablets, and desktops.",
                },
              ].map((item) => (
                <div
                  key={item.q}
                  className="bg-white border border-gray-200 rounded-xl p-5"
                >
                  <h3 className="font-semibold text-gray-900 text-sm mb-1.5">
                    {item.q}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </>
      )}

      {/* ━━ STEP 2: Editor ━━ */}
      {step === 2 && (
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Left: PDF Scroll Viewer */}
          <div className="flex-1 w-full bg-gray-100 rounded-2xl border border-gray-200 overflow-hidden flex flex-col shadow-inner h-[500px] lg:h-[calc(100vh-100px)]">
            <div className="bg-white border-b border-gray-200 px-5 py-3.5 flex items-center justify-between shrink-0 shadow-sm z-10">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-8 h-8 bg-cyan-50 text-cyan-600 rounded-lg flex items-center justify-center shrink-0">
                  <FileIcon size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 truncate max-w-[200px] sm:max-w-[400px]">
                    {file?.name}
                  </h3>
                  <p className="text-[11px] text-gray-500 font-medium">
                    Live Preview
                  </p>
                </div>
              </div>
              <button
                onClick={startOver}
                className="flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-red-600 bg-gray-50 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors"
              >
                <X size={14} /> Close
              </button>
            </div>

            <div className="relative flex-1 overflow-y-auto p-4 sm:p-8 custom-scrollbar bg-[#f3f4f6]">
              {isUpdatingPreview && (
                <div className="sticky top-4 mx-auto w-fit bg-gray-900/90 backdrop-blur-md text-white px-4 py-2 rounded-full shadow-xl flex items-center gap-2 text-xs font-medium z-20 animate-pulse">
                  <Loader2 size={14} className="animate-spin text-cyan-400" />
                  Generating preview...
                </div>
              )}

              {previewUrl ? (
                <WatermarkPdfViewer
                  previewUrl={previewUrl}
                  numPages={numPages}
                  setNumPages={setNumPages}
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <Loader2 size={32} className="animate-spin text-gray-300" />
                </div>
              )}
            </div>
          </div>

          {/* Right: Sticky Settings Sidebar */}
          <div className="w-full lg:w-[360px] shrink-0 sticky top-6">
            <div className="bg-white border border-gray-200 rounded-2xl flex flex-col shadow-sm max-h-[calc(100vh-100px)]">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2 shrink-0">
                <Settings2 size={18} className="text-cyan-600" />
                <h2 className="font-bold text-gray-900 text-[15px]">
                  Watermark Settings
                </h2>
              </div>

              <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6">
                <div className="flex bg-gray-100/80 p-1 rounded-xl">
                  <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold bg-white shadow-sm text-gray-900">
                    <Type size={16} /> Text
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold text-gray-400 cursor-not-allowed">
                    <ImageIcon size={16} /> Image
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                      Text Content
                    </label>
                    <input
                      type="text"
                      value={settings.text}
                      onChange={(e) => updateSetting("text", e.target.value)}
                      className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm font-medium focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                      Typography
                    </label>
                    <select
                      value={settings.fontFamily}
                      onChange={(e) =>
                        updateSetting("fontFamily", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm font-medium focus:ring-2 focus:ring-cyan-500 outline-none bg-white cursor-pointer"
                    >
                      {fontOptions.map((f) => (
                        <option key={f.value} value={f.value}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <hr className="border-gray-100" />

                <div>
                  <label className="flex items-center gap-1.5 text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-3">
                    <LayoutGrid size={14} /> Position
                  </label>
                  <div className="grid grid-cols-3 gap-2 bg-gray-50 p-3 rounded-2xl border border-gray-200 aspect-square w-full max-w-[200px] mx-auto">
                    {gridPositions.map((pos) => (
                      <button
                        key={pos}
                        onClick={() => updateSetting("position", pos)}
                        className={`w-full h-full rounded-xl border-2 transition-all duration-200 ${
                          settings.position === pos
                            ? "border-cyan-500 bg-cyan-100 shadow-inner"
                            : "border-gray-200 bg-white hover:border-gray-300 shadow-sm"
                        }`}
                        aria-label={pos}
                      />
                    ))}
                  </div>
                </div>

                <hr className="border-gray-100" />

                <div className="space-y-6">
                  {[
                    {
                      key: "fontSize",
                      label: "Size",
                      val: `${settings.fontSize}px`,
                      min: 12,
                      max: 150,
                      step: 1,
                    },
                    {
                      key: "opacity",
                      label: "Opacity",
                      val: `${Math.round(settings.opacity * 100)}%`,
                      min: 0.05,
                      max: 1,
                      step: 0.05,
                    },
                    {
                      key: "rotation",
                      label: "Rotation",
                      val: `${settings.rotation}°`,
                      min: -90,
                      max: 90,
                      step: 1,
                    },
                  ].map((s) => (
                    <div key={s.key}>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                          {s.label}
                        </label>
                        <span className="text-[11px] text-gray-700 font-bold bg-gray-100 px-2.5 py-1 rounded-md">
                          {s.val}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={s.min}
                        max={s.max}
                        step={s.step}
                        value={settings[s.key]}
                        onChange={(e) =>
                          updateSetting(s.key, Number(e.target.value))
                        }
                        className="w-full accent-cyan-600 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                  ))}

                  <div className="flex items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-200">
                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      Color Code
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-700 uppercase">
                        {settings.color}
                      </span>
                      <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-gray-300 shadow-sm cursor-pointer hover:scale-105 transition-transform">
                        <input
                          type="color"
                          value={settings.color}
                          onChange={(e) =>
                            updateSetting("color", e.target.value)
                          }
                          className="absolute -top-2 -left-2 w-16 h-16 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-gray-100 bg-gray-50 shrink-0 rounded-b-2xl">
                <button
                  onClick={handleApply}
                  disabled={isUpdatingPreview || !previewUrl}
                  className="w-full flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-700 disabled:bg-cyan-300 text-white font-bold text-base px-4 py-4 rounded-xl transition-all shadow-[0_4px_14px_0_rgba(8,145,178,0.39)] active:scale-[0.98]"
                >
                  <Wand2 size={20} /> Apply Watermark
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ━━ STEP 3: Processing ━━ */}
      {step === 3 && (
        <div className="flex flex-col lg:flex-row gap-6 max-w-5xl mx-auto mt-8">
          <div className="flex-1 bg-white border border-gray-200 rounded-3xl p-10 sm:p-16 text-center shadow-sm">
            <Loader2 className="animate-spin w-16 h-16 text-cyan-600 mx-auto mb-6" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Applying Watermark...
            </h2>
            <p className="text-gray-500 text-base mb-10">
              Stamping your text permanently onto all pages.
            </p>
            <div className="w-full max-w-md mx-auto bg-gray-100 rounded-full h-3 mb-3 overflow-hidden">
              <div
                className="bg-cyan-600 h-3 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-sm font-bold text-cyan-600">{progress}%</span>
          </div>
          <div className="w-full lg:w-[320px] shrink-0">
            <div className="bg-gray-50 border border-gray-200 rounded-3xl overflow-hidden h-full">
              <div className="bg-white border-b border-gray-200 px-5 py-3">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  Sponsored
                </span>
              </div>
              <div className="flex items-center justify-center h-full min-h-[250px] p-6">
                <div className="text-center">
                  <p className="text-gray-400 text-sm font-medium mb-2">
                    Your Ad Here
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ━━ STEP 4: Success ━━ */}
      {step === 4 && (
        <div className="bg-white border border-gray-200 rounded-3xl p-10 sm:p-16 text-center shadow-sm max-w-3xl mx-auto mt-10">
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
            <Check size={48} strokeWidth={3} />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
            Task Complete!
          </h2>
          <p className="text-gray-500 text-lg mb-10">
            Your watermarked PDF is ready to download.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleDownload}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-lg px-8 py-4 rounded-xl transition-all shadow-[0_4px_14px_0_rgba(8,145,178,0.39)] active:scale-[0.98]"
            >
              <Download size={22} /> Download Final PDF
            </button>
            <button
              onClick={startOver}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white border-2 border-gray-200 text-gray-700 hover:bg-gray-50 font-bold text-lg px-8 py-4 rounded-xl transition-all active:scale-[0.98]"
            >
              <ArrowLeft size={20} /> Start Over
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
