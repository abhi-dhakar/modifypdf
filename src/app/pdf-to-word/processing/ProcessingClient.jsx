"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  getStoredFiles,
  clearStoredFiles,
  getPdfToWordSettings,
  clearPdfToWordSettings,
} from "@/lib/fileStore";
import {
  Loader2,
  Download,
  CheckCircle,
  ArrowLeft,
  AlertCircle,
  FileText,
} from "lucide-react";
import Link from "next/link";

const MINIMUM_DELAY_MS = 8000;

const PROGRESS_STEPS = [
  [10, "Loading your PDF…"],
  [25, "Extracting text content…"],
  [45, "Analyzing document structure…"],
  [65, "Building Word document…"],
  [82, "Generating .docx file…"],
  [92, "Finalizing…"],
];

const RELATED_TOOLS = [
  { name: "Compress PDF", href: "/compress-pdf", icon: "📦" },
  { name: "Merge PDF", href: "/merge-pdf", icon: "📎" },
  { name: "Split PDF", href: "/split-pdf", icon: "✂️" },
  { name: "PDF to JPG", href: "/pdf-to-jpg", icon: "🖼️" },
];

export default function ProcessingClient() {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(null);
  const [statusText, setStatusText] = useState("Starting conversion…");
  const [downloadName, setDownloadName] = useState("document.docx");

  const downloadUrlRef = useRef(null);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const downloadBtnRef = useRef(null);

  const router = useRouter();

  useEffect(() => {
    const files = getStoredFiles();
    const settings = getPdfToWordSettings();

    if (!files || files.length === 0 || !settings) {
      router.push("/pdf-to-word");
      return;
    }

    const file = files[0];
    let convertComplete = false;
    let delayComplete = false;
    let stepIndex = 0;
    let isMounted = true;

    const checkReady = () => {
      if (convertComplete && delayComplete && isMounted) {
        setProgress(100);
        setStatusText("Conversion complete!");
        setIsReady(true);
      }
    };

    // Background progress
    let bgValue = 0;
    const bgInterval = setInterval(() => {
      bgValue += 1;
      if (bgValue <= 20) setProgress((p) => Math.max(p, bgValue));
    }, 300);

    const stepInterval = MINIMUM_DELAY_MS / (PROGRESS_STEPS.length + 1);
    const progressTimer = setInterval(() => {
      if (!isMounted || stepIndex >= PROGRESS_STEPS.length) return;
      const [value, text] = PROGRESS_STEPS[stepIndex];
      setProgress((p) => Math.max(p, value));
      setStatusText(text);
      stepIndex++;
    }, stepInterval);

    const doConvert = async () => {
      try {
        const { pdfToWord } = await import("@/lib/pdfToWord");

        const handleProgress = (p) => {
          if (!isMounted) return;
          setProgress((prev) => Math.max(prev, p));
        };

        const blob = await pdfToWord(file, settings, handleProgress);
        if (!isMounted) return;

        const url = URL.createObjectURL(blob);
        const baseName = file.name.replace(/\.pdf$/i, "");
        const fileName = `${baseName}.docx`;

        downloadUrlRef.current = url;
        setDownloadUrl(url);
        setDownloadName(fileName);

        clearStoredFiles();
        clearPdfToWordSettings();
        clearInterval(bgInterval);
        convertComplete = true;
        checkReady();
      } catch (err) {
        if (!isMounted) return;
        clearInterval(bgInterval);
        clearInterval(progressTimer);
        setError(
          "Failed to convert PDF. Please try again with a different file.",
        );
        if (process.env.NODE_ENV === "development") {
          console.warn("[PdfToWord] Failed:", err);
        }
      }
    };

    doConvert();

    const delayTimer = setTimeout(() => {
      if (!isMounted) return;
      clearInterval(bgInterval);
      clearInterval(progressTimer);
      delayComplete = true;
      checkReady();
    }, MINIMUM_DELAY_MS);

    return () => {
      isMounted = false;
      clearInterval(bgInterval);
      clearInterval(progressTimer);
      clearTimeout(delayTimer);
      if (downloadUrlRef.current) {
        URL.revokeObjectURL(downloadUrlRef.current);
        downloadUrlRef.current = null;
      }
    };
  }, [router]);

  // Auto-focus download button when ready
  useEffect(() => {
    if (isReady && downloadBtnRef.current) {
      downloadBtnRef.current.focus();
    }
  }, [isReady]);

  const isError = Boolean(error);
  const isLoading = !isReady && !isError;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 min-h-[calc(100vh-60px)] md:min-h-screen flex items-center justify-center py-4">
      <div className="w-full grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-4 lg:gap-6 items-stretch">
        {/* Processing card */}
        <div className="bg-white border border-gray-200 shadow-sm p-5 sm:p-8 flex flex-col items-center justify-center text-center">
          {/* Status icon */}
          <div className="flex justify-center mb-4 sm:mb-6" aria-hidden="true">
            {isError ? (
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-red-50 flex items-center justify-center">
                <AlertCircle size={36} className="text-red-500" />
              </div>
            ) : isLoading ? (
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-red-50 flex items-center justify-center">
                <Loader2 size={36} className="text-primary animate-spin" />
              </div>
            ) : (
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary/10 flex items-center justify-center">
                <CheckCircle size={36} className="text-primary" />
              </div>
            )}
          </div>

          <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-900 mb-2 sm:mb-3">
            {isError
              ? "Conversion Failed"
              : isReady
                ? "Your Word File is Ready!"
                : "Converting PDF to Word…"}
          </h1>

          <p
            className="text-sm sm:text-base text-gray-600 mb-5 sm:mb-6"
            aria-live="polite"
            aria-atomic="true"
          >
            {isError
              ? error
              : isReady
                ? "Click below to download your Word document."
                : statusText}
          </p>

          {/* Progress bar */}
          {isLoading && (
            <div className="w-full max-w-sm mx-auto mb-5 sm:mb-6">
              <div
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Conversion progress"
                className="w-full bg-gray-100 h-2.5 sm:h-3.5 overflow-hidden shadow-inner"
              >
                <div
                  className="bg-primary h-full transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between items-center mt-1.5 px-0.5">
                <p className="text-xs font-bold text-gray-400">Processing…</p>
                <p className="text-xs sm:text-sm font-bold text-primary">
                  {progress}%
                </p>
              </div>
            </div>
          )}

          {/* File preview when ready */}
          {isReady && downloadName && (
            <div className="w-full max-w-sm mx-auto mb-5 bg-gray-50 border border-gray-200 p-4 flex items-center gap-3">
              <div className="w-12 h-12 bg-primary flex items-center justify-center shrink-0">
                <span className="text-white font-black text-lg">W</span>
              </div>
              <div className="min-w-0 flex-1 text-left">
                <p className="font-semibold text-gray-900 truncate text-sm">
                  {downloadName}
                </p>
                <p className="text-xs text-gray-500">Microsoft Word Document</p>
              </div>
              <CheckCircle
                size={18}
                className="text-primary shrink-0"
                aria-hidden="true"
              />
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
            {isReady && downloadUrl && (
              <a
                ref={downloadBtnRef}
                href={downloadUrl}
                download={downloadName}
                className="
                  w-full sm:w-auto flex items-center justify-center gap-2
                  bg-primary hover:bg-primary-hover active:bg-primary-active
                  text-white font-bold text-sm sm:text-base
                  px-6 py-3 sm:px-8 sm:py-4 min-h-[48px]
                 transition-all
                  shadow-[0_4px_14px_0_rgba(22,163,74,0.39)]
                  active:scale-[0.98] touch-manipulation
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
                "
              >
                <Download size={18} aria-hidden="true" />
                Download Word File
              </a>
            )}

            {(isReady || isError) && (
              <Link
                href="/pdf-to-word"
                className="
                  w-full sm:w-auto flex items-center justify-center gap-2
                  bg-white border-2 border-gray-200
                  hover:border-gray-500 hover:bg-gray-50
                  text-gray-700 hover:bg-gray-50
                  font-bold text-sm sm:text-base
                  px-6 py-3 sm:px-8 sm:py-4 min-h-[48px]
                  transition-all
                  active:scale-[0.98] touch-manipulation
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400
                "
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Convert Another PDF
              </Link>
            )}
          </div>

        </div>

        {/* Ad space */}
        <div
          className="border-2 border-dashed border-gray-300 bg-gray-50 flex items-center justify-center min-h-[200px] lg:min-h-0"
          aria-hidden="true"
        >
          <p className="text-gray-400 text-sm font-bold uppercase tracking-wider">
            Advertisement
          </p>
        </div>
      </div>
    </div>
  );
}
