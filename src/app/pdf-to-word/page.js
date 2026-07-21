"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ToolLayout from "@/components/ToolLayout";
import FaqAccordion from "@/components/FaqAccordion";
import { setStoredFiles, setPdfToWordSettings } from "@/lib/fileStore";
import { useSidebar } from "@/components/SidebarContext";
import {
  UploadCloud,
  Shield,
  Zap,
  Smartphone,
  FileText,
  Loader2,
  X,
  AlertCircle,
  FilePlus2,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const MODES = [
  {
    key: "text",
    label: "Plain Text",
    icon: "📝",
    desc: "Extract text only",
    detail: "Best for copying content. Fast processing.",
  },
  {
    key: "formatted",
    label: "Formatted",
    icon: "📄",
    desc: "Keep headings & styles",
    detail: "Best for structured documents.",
  },
  {
    key: "image",
    label: "Image + Text",
    icon: "🖼️",
    desc: "Full page as images",
    detail: "Best for complex layouts.",
  },
];

const FEATURES = [
  {
    icon: Shield,
    title: "100% Private",
    desc: "Your files never leave your device. Processing happens locally in your browser — zero server uploads.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Zap,
    title: "Instant Conversion",
    desc: "No queues, no waiting. Experience lightning-fast PDF to Word conversion powered by client-side tech.",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: Smartphone,
    title: "Works on Mobile",
    desc: "Convert PDFs to Word on your iPhone, Android, or tablet without needing any app installation.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
];

const FAQS = [
  {
    q: "Is this PDF to Word converter really free?",
    a: "Yes! Our PDF to Word converter is 100% free with no hidden charges, no signup required, and no file limits.",
  },
  {
    q: "Is my PDF file secure?",
    a: "Absolutely. Your files are processed locally in your browser. We don't upload or store your documents on any server.",
  },
  {
    q: "Can I convert scanned PDFs to Word?",
    a: "Yes. Use the 'Image + Text' mode for best results with scanned or image-based PDF documents.",
  },
  {
    q: "What's the maximum file size allowed?",
    a: "You can convert PDF files up to 50 MB in size. Local processing means speed depends on your device hardware.",
  },
  {
    q: "Will the formatting be preserved?",
    a: "Yes, our 'Formatted' mode preserves headings, fonts, bold/italic text, and layout structure where possible.",
  },
];

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function PdfToWordPage() {
  const [file, setFile] = useState(null);
  const [mode, setMode] = useState("formatted");
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState(null);

  const router = useRouter();
  const { isCollapsed } = useSidebar();

  const hasFile = Boolean(file);

  // ---------------------------------------------------------------------------
  // Dropzone
  // ---------------------------------------------------------------------------
  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    setError(null);
    if (rejectedFiles.length > 0) {
      setError("Only PDF files up to 50 MB are accepted.");
      return;
    }
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    multiple: false,
    maxSize: 50 * 1024 * 1024,
    noClick: true,
    noKeyboard: true,
  });

  // ---------------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------------
  const removeFile = useCallback(() => {
    setFile(null);
    setError(null);
  }, []);

  const handleConvert = useCallback(() => {
    if (!file) {
      setError("Please upload a PDF file first.");
      return;
    }
    setError(null);
    setIsConverting(true);
    setStoredFiles([file]);
    setPdfToWordSettings({ mode });
    router.push("/pdf-to-word/processing");
  }, [file, mode, router]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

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
              top-[60px] left-0
              md:top-0
              ${isCollapsed ? "md:left-[80px]" : "md:left-[220px]"}
            `}
          >
            <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 py-2">
              {/* Left: file info + mode indicator */}
              <div className="flex items-center gap-2 min-w-0">
                <div
                  className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <FileText size={12} className="text-blue-600" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-gray-700 truncate">
                  {file.name}
                </span>
                <span className="hidden sm:inline text-[10px] font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
                  {MODES.find((m) => m.key === mode)?.label}
                </span>
              </div>

              {/* Right: convert + close */}
              <div className="flex items-center gap-2 shrink-0">
                {/* Convert button */}
                <button
                  onClick={handleConvert}
                  disabled={isConverting}
                  className={`
                    flex items-center gap-1.5
                    px-3 py-1.5 sm:px-4 sm:py-2 min-h-[34px] rounded-lg
                    font-bold text-xs sm:text-sm text-white
                    transition-all shadow-sm
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400
                    ${
                      isConverting
                        ? "bg-blue-300 cursor-wait"
                        : "bg-blue-600 hover:bg-blue-700 active:scale-[0.98]"
                    }
                  `}
                >
                  {isConverting ? (
                    <Loader2
                      size={13}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <FileText size={13} aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {isConverting ? "Converting…" : "Convert to Word"}
                  </span>
                  <span className="sm:hidden">
                    {isConverting ? "Wait…" : "Convert"}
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
                  aria-label="Remove file"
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

      <ToolLayout
        title="PDF to Word"
        description="Convert your PDF documents to editable Word files (.docx) instantly."
        hideHeader={hasFile}
        noCard={hasFile}
      >
        <div className="w-full text-left">
          {/* Error */}
          {error && (
            <div
              role="alert"
              className="mb-4 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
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

          {/* ── EMPTY STATE ──────────────────────────────────────────── */}
          {!hasFile && (
            <div
              {...getRootProps()}
              className={`
                border-2 border-dashed rounded-2xl cursor-pointer
                p-10 sm:p-16 lg:p-20
                text-center flex flex-col items-center justify-center
                transition-colors duration-200 min-h-[280px]
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
                ${
                  isDragActive
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-300 bg-gray-50 hover:border-gray-400 hover:bg-gray-100"
                }
              `}
            >
              <input
                {...getInputProps()}
                aria-label="Upload PDF to convert to Word"
              />

              <div
                className="w-16 h-16 bg-white border border-gray-200 text-blue-600 rounded-2xl flex items-center justify-center mb-5 shadow-sm"
                aria-hidden="true"
              >
                <UploadCloud size={30} strokeWidth={1.5} />
              </div>

              <p className="font-bold text-lg sm:text-xl text-gray-900 mb-2">
                {isDragActive ? "Drop your PDF here" : "Drag & drop PDF here"}
              </p>
              <p className="text-gray-500 text-sm sm:text-base mb-2">
                or click the button below to browse
              </p>
              <p className="text-xs text-gray-400 mb-8">
                Maximum file size: 50 MB
              </p>

              <button
                type="button"
                onClick={open}
                className="
                  bg-blue-600 hover:bg-blue-700 text-white
                  px-8 py-3 rounded-xl text-sm sm:text-base
                  font-bold shadow-md min-h-[48px]
                  flex items-center gap-2 transition-colors
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2
                "
              >
                <FilePlus2 size={20} aria-hidden="true" />
                Select PDF File
              </button>
            </div>
          )}

          {/* ── ACTIVE STATE ─────────────────────────────────────────── */}
          {hasFile && (
            <div className="space-y-5 max-w-2xl mx-auto">
              {/* Mode hint */}
              <div className="bg-blue-50/50 border border-blue-100 rounded-xl px-4 py-3">
                <p className="text-sm text-blue-700 font-medium">
                  Choose a conversion mode below, then click{" "}
                  <strong>Convert to Word</strong> in the toolbar above.
                </p>
              </div>

              {/* Mode selector */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm">
                <h2 className="text-base font-bold text-gray-900 mb-4">
                  Choose Conversion Mode
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {MODES.map((m) => (
                    <button
                      key={m.key}
                      onClick={() => setMode(m.key)}
                      className={`
                        p-4 rounded-xl border-2 text-left transition-all duration-200
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400
                        ${
                          mode === m.key
                            ? "border-blue-500 bg-blue-50 shadow-sm"
                            : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                        }
                      `}
                      aria-pressed={mode === m.key}
                    >
                      <span className="text-2xl mb-2 block" aria-hidden="true">
                        {m.icon}
                      </span>
                      <p className="font-bold text-gray-900 text-sm">
                        {m.label}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                        {m.desc}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 mt-4 flex gap-3">
                  <span className="text-base shrink-0" aria-hidden="true">
                    ℹ️
                  </span>
                  <p className="text-sm text-amber-900 leading-relaxed">
                    <strong>Pro Tip:</strong> For scanned PDFs, use "Image +
                    Text" mode. Formatted mode is best for standard text PDFs.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </ToolLayout>

      {/* SEO Content */}
      <div className="max-w-5xl mx-auto mt-12 sm:mt-16 px-4">
        <section
          aria-labelledby="how-pdftoword-heading"
          className="mb-12 sm:mb-16"
        >
          <h2
            id="how-pdftoword-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center"
          >
            How to Convert PDF to Word
          </h2>
          <ol className="list-decimal pl-5 space-y-3 mb-10 text-base text-gray-600 leading-relaxed max-w-3xl mx-auto">
            <li>
              <strong>Upload your PDF</strong> — Drag and drop your file into
              the tool or click to browse.
            </li>
            <li>
              <strong>Pick a mode</strong> — Choose plain text, formatted
              content, or image-preserved layout.
            </li>
            <li>
              <strong>Convert instantly</strong> — Your file is processed in
              your browser for maximum security.
            </li>
            <li>
              <strong>Download .docx</strong> — Save your newly created Word
              document to your device.
            </li>
          </ol>

          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-5 list-none">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <li
                  key={f.title}
                  className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow"
                >
                  <div
                    className={`${f.bg} ${f.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-5 shadow-sm`}
                    aria-hidden="true"
                  >
                    <Icon size={28} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-3">
                    {f.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {f.desc}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="faq-pdftoword-heading" className="mb-12">
          <h2
            id="faq-pdftoword-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center"
          >
            Frequently Asked Questions
          </h2>
          <FaqAccordion faqs={FAQS} />
        </section>

        {/* CTA */}
        <section className="mb-12 text-center border-t border-gray-200 pt-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4">
            Ready to Convert?
          </h2>
          <p className="text-gray-500 mb-8 max-w-lg mx-auto">
            Join thousands of users who convert PDFs to Word documents securely
            every day.
          </p>
          <button
            onClick={scrollToTop}
            className="
              inline-flex items-center gap-2
              px-10 py-4 bg-blue-600 text-white font-bold
              rounded-xl hover:bg-blue-700 transition-all
              shadow-[0_4px_14px_0_rgba(37,99,235,0.39)]
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400
            "
          >
            Start Converting Now — It&apos;s Free
          </button>
        </section>
      </div>
    </>
  );
}
