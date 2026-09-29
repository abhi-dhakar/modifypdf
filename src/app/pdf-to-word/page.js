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
import PdfToWordSeoContent from "@/components/seo/PdfToWordSeoContent";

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
    color: "text-nb-ink",
    bg: "bg-nb-mint/40",
  },
  {
    icon: Zap,
    title: "Instant Conversion",
    desc: "No queues, no waiting. Experience lightning-fast PDF to Word conversion powered by client-side tech.",
    color: "text-nb-ink",
    bg: "bg-nb-lemon-soft",
  },
  {
    icon: Smartphone,
    title: "Works on Mobile",
    desc: "Convert PDFs to Word on your iPhone, Android, or tablet without needing any app installation.",
    color: "text-nb-ink",
    bg: "bg-nb-sky/40",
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
            className={`fixed right-0 z-40 bg-nb-cream/95 backdrop-blur border-b-[3px] border-nb-ink shadow-nb-sm flex items-center px-3 sm:px-5 transition-[left] duration-300 ease-in-out top-[56px] left-0 md:top-0 ${isCollapsed ? "md:left-[70px]" : "md:left-[180px]"}`}
          >
            <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 py-2">
              {/* Left: file info + mode indicator */}
              <div className="flex items-center gap-2 min-w-0">
                <div
                  className="w-6 h-6 bg-nb-sky/40 flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <FileText size={12} className="text-nb-ink" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-nb-ink-soft truncate">
                  {file.name}
                </span>
                <span className="hidden sm:inline text-[10px] font-bold text-nb-ink-soft/65 bg-nb-cream-deep px-2 py-0.5">
                  {MODES.find((m) => m.key === mode)?.label}
                </span>
              </div>

              {/* Right: convert + close */}
              <div className="flex items-center gap-2 shrink-0">
                {/* Convert button */}
                <button
                  onClick={handleConvert}
                  disabled={isConverting}
                  className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 min-h-[34px] font-bold text-xs sm:text-sm text-nb-ink transition-all shadow-nb-sm focus-visible:outline-none ${ isConverting ? "bg-nb-coral cursor-wait" : "bg-nb-coral-deep hover:bg-nb-ink active:scale-[0.98]" }`}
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
                  className="text-nb-ink-soft/65 hover:text-nb-coral-deep transition-colors min-h-[34px] px-1.5 focus-visible:outline-none"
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

          {/* ── EMPTY STATE ──────────────────────────────────────────── */}
          {!hasFile && (
            <div
              {...getRootProps()}
              className={`border-[3px] border-dashed cursor-pointer p-10 sm:p-16 lg:p-20 text-center flex flex-col items-center justify-center transition-colors duration-200 min-h-[280px] focus-visible:outline-none ${ isDragActive ? "border-nb-ink bg-nb-lemon" : "border-nb-ink bg-nb-cream hover:-translate-y-0.5 hover:bg-nb-cream-deep hover:shadow-nb" }`}
            >
              <input
                {...getInputProps()}
                aria-label="Upload PDF to convert to Word"
              />

              <div
                className="mb-6 flex h-16 w-16 -rotate-3 items-center justify-center border-[3px] border-nb-ink bg-nb-lemon text-nb-ink shadow-nb-sm"
                aria-hidden="true"
              >
                <UploadCloud size={30} strokeWidth={1.5} />
              </div>

              <p className="font-display text-xl tracking-tight text-nb-ink sm:text-2xl">
                {isDragActive ? "Drop your PDF here" : "Drag & drop PDF here"}
              </p>
              <p className="text-nb-ink-soft/75 text-sm sm:text-base mb-2">
                or click the button below to browse
              </p>
              <p className="text-xs text-nb-ink-soft/65 mb-8">
                Maximum file size: 50 MB
              </p>

              <button
                type="button"
                onClick={open}
                className="nb-btn nb-btn-yellow nb-btn-lg pointer-events-none"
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
              <div className="bg-nb-sky/30 border-2 border-nb-ink px-4 py-3">
                <p className="text-sm text-nb-ink font-medium">
                  Choose a conversion mode below, then click{" "}
                  <strong>Convert to Word</strong> in the toolbar above.
                </p>
              </div>

              {/* Mode selector */}
              <div className="bg-nb-paper border-2 border-nb-ink p-5 sm:p-6 shadow-nb-sm">
                <h2 className="text-base font-bold text-nb-ink mb-4">
                  Choose Conversion Mode
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {MODES.map((m) => (
                    <button
                      key={m.key}
                      onClick={() => setMode(m.key)}
                      className={`p-4 border-2 text-left transition-all duration-200 focus-visible:outline-none ${ mode === m.key ? "border-nb-ink bg-nb-lemon shadow-nb-sm" : "border-nb-ink bg-nb-paper hover:border-nb-ink hover:bg-nb-cream" }`}
                      aria-pressed={mode === m.key}
                    >
                      <span className="text-2xl mb-2 block" aria-hidden="true">
                        {m.icon}
                      </span>
                      <p className="font-bold text-nb-ink text-sm">
                        {m.label}
                      </p>
                      <p className="text-xs text-nb-ink-soft/75 mt-1 leading-relaxed">
                        {m.desc}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="bg-nb-lemon-soft border-2 border-nb-ink p-3 mt-4 flex gap-3">
                  <span className="text-base shrink-0" aria-hidden="true">
                    ℹ️
                  </span>
                  <p className="text-sm text-nb-ink leading-relaxed">
                    <strong>Pro Tip:</strong> For scanned PDFs, use &quot;Image +
                    Text&quot; mode. Formatted mode is best for standard text PDFs.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </ToolLayout>

      <PdfToWordSeoContent />
    </>
  );
}
