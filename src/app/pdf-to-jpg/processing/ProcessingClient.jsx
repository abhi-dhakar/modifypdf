"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  getStoredFiles,
  clearStoredFiles,
  getPdfToJpgSettings,
  clearPdfToJpgSettings,
} from "@/lib/fileStore";
import {
  Loader2,
  Download,
  CheckCircle,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

const MINIMUM_DELAY_MS = 6000;

const PROGRESS_STEPS = [
  [15, "Reading PDF pages…"],
  [35, "Rendering high-quality graphics…"],
  [55, "Converting to images…"],
  [75, "Creating ZIP archive…"],
  [90, "Almost done…"],
];

export default function ProcessingClient() {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(null);
  const [statusText, setStatusText] = useState("Initializing converter…");
  const [downloadName, setDownloadName] = useState("converted.zip");

  const downloadUrlRef = useRef(null);
  const [downloadUrl, setDownloadUrl] = useState(null);

  const router = useRouter();

  useEffect(() => {
    const files = getStoredFiles();
    const settings = getPdfToJpgSettings();

    if (!files || files.length === 0 || !settings) {
      router.push("/pdf-to-jpg");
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
        setStatusText("Complete!");
        setIsReady(true);
      }
    };

    const stepInterval = MINIMUM_DELAY_MS / (PROGRESS_STEPS.length + 1);
    const progressTimer = setInterval(() => {
      if (!isMounted || stepIndex >= PROGRESS_STEPS.length) return;
      const [value, text] = PROGRESS_STEPS[stepIndex];
      setProgress(value);
      setStatusText(text);
      stepIndex++;
    }, stepInterval);

    const doConvert = async () => {
      try {
        const { pdfToJPG } = await import("@/lib/pdfToJpg");
        const result = await pdfToJPG(file, settings);

        if (!isMounted) return;

        const url = URL.createObjectURL(result.blob);
        downloadUrlRef.current = url;
        setDownloadUrl(url);
        setDownloadName(result.name);

        clearStoredFiles();
        clearPdfToJpgSettings();
        convertComplete = true;
        checkReady();
      } catch (err) {
        if (!isMounted) return;
        clearInterval(progressTimer);
        setError(
          "Failed to convert PDF. The file might be corrupted or protected.",
        );
        if (process.env.NODE_ENV === "development") {
          console.warn("[PdfToJpg] Failed:", err);
        }
      }
    };

    doConvert();

    const delayTimer = setTimeout(() => {
      if (!isMounted) return;
      clearInterval(progressTimer);
      delayComplete = true;
      checkReady();
    }, MINIMUM_DELAY_MS);

    return () => {
      isMounted = false;
      clearInterval(progressTimer);
      clearTimeout(delayTimer);
      if (downloadUrlRef.current) {
        URL.revokeObjectURL(downloadUrlRef.current);
        downloadUrlRef.current = null;
      }
    };
  }, [router]);

  const isError = Boolean(error);
  const isLoading = !isReady && !isError;
  const isZip = downloadName.endsWith(".zip");

  return (
    <div className="w-full max-w-6xl mx-auto px-4 min-h-[calc(100vh-56px)] md:min-h-screen flex items-center justify-center py-4">
      <div className="w-full">
        <div className="bg-nb-paper border-2 border-nb-ink shadow-nb-sm lg: p-5 sm:p-8 flex flex-col items-center justify-center text-center">
          <div className="flex justify-center mb-4 sm:mb-6" aria-hidden="true">
            {isError ? (
              <div className="flex h-16 w-16 items-center justify-center border-[3px] border-nb-ink bg-nb-coral shadow-nb-sm sm:h-20 sm:w-20">
                <AlertCircle size={36} strokeWidth={2.4} className="text-nb-ink" />
              </div>
            ) : isLoading ? (
              <div className="flex h-16 w-16 items-center justify-center border-[3px] border-nb-ink bg-nb-coral shadow-nb-sm sm:h-20 sm:w-20">
                <Loader2 size={36} strokeWidth={2.4} className="animate-spin text-nb-ink" />
              </div>
            ) : (
              <div className="flex h-16 w-16 items-center justify-center border-[3px] border-nb-ink bg-nb-coral shadow-nb-sm sm:h-20 sm:w-20">
                <CheckCircle size={36} strokeWidth={2.4} className="text-nb-ink" />
              </div>
            )}
          </div>

          <h1 className="mb-2 font-display text-2xl leading-tight tracking-tight text-nb-ink sm:mb-3 sm:text-3xl">
            {isError
              ? "Conversion Failed"
              : isReady
                ? "Your Images are Ready."
                : "Converting PDF to Images…"}
          </h1>

          <p
            className="text-sm sm:text-base text-nb-ink-soft mb-5 sm:mb-6"
            aria-live="polite"
            aria-atomic="true"
          >
            {isError
              ? error
              : isReady
                ? "Click below to download your image files."
                : statusText}
          </p>

          {isLoading && (
            <div className="w-full max-w-sm mx-auto mb-5 sm:mb-6">
              <div
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Conversion progress"
                className="w-full bg-nb-cream-deep h-2.5 sm:h-3.5 overflow-hidden shadow-none"
              >
                <div
                  className="h-full border-r-2 border-nb-ink bg-nb-lemon transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between items-center mt-1.5 px-0.5">
                <p className="text-xs font-bold text-nb-ink-soft/65">Processing…</p>
                <p className="text-xs sm:text-sm font-bold text-nb-coral-deep">
                  {progress}%
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
            {isReady && downloadUrl && (
              <a
                href={downloadUrl}
                download={downloadName}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-nb-coral-deep hover:bg-nb-ink active:bg-nb-ink text-nb-cream font-bold text-sm sm:text-base px-6 py-3 sm:px-8 sm:py-4 min-h-[48px] transition-all shadow-nb-sm active:scale-[0.98] touch-manipulation focus-visible:outline-none"
              >
                <Download size={18} aria-hidden="true" />
                Download{" "}
                {isZip
                  ? "ZIP File"
                  : downloadName.split(".").pop().toUpperCase()}
              </a>
            )}

            {(isReady || isError) && (
              <Link
                href="/pdf-to-jpg"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-nb-paper hover:bg-nb-cream-deep border-2 border-nb-ink hover:border-nb-ink text-nb-ink-soft font-bold text-sm sm:text-base px-6 py-3 sm:px-8 sm:py-4 min-h-[48px] transition-all active:scale-[0.98] touch-manipulation focus-visible:outline-none"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Convert Another PDF
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
