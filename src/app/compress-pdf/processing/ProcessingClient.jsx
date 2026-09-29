"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  getStoredFiles,
  clearStoredFiles,
  getCompressSettings,
  clearCompressSettings,
} from "@/lib/fileStore";
import {
  Loader2,
  Download,
  CheckCircle,
  Info,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

const MINIMUM_DELAY_MS = 6000;

const formatSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

export default function ProcessingClient() {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);
  const [statusText, setStatusText] = useState("Starting compression…");

  const downloadUrlRef = useRef(null);
  const [downloadUrl, setDownloadUrl] = useState(null);

  const router = useRouter();

  useEffect(() => {
    const files = getStoredFiles();
    const settings = getCompressSettings();

    if (!files || files.length === 0 || !settings) {
      router.push("/compress-pdf");
      return;
    }

    const file = files[0];
    let compressComplete = false;
    let delayComplete = false;
    let isMounted = true;

    const checkReady = () => {
      if (compressComplete && delayComplete && isMounted) {
        setProgress(100);
        setStatusText("Done!");
        setIsReady(true);
      }
    };

    // Background progress
    let bgValue = 0;
    const bgInterval = setInterval(() => {
      bgValue += 1;
      if (bgValue <= 30) setProgress((prev) => Math.max(prev, bgValue));
    }, 300);

    const doCompress = async () => {
      try {
        const { compressPDF, compressPDFToSize } =
          await import("@/lib/compressPdf");
        setStatusText("Analyzing PDF layout…");

        const handleProgress = (p) => {
          if (!isMounted) return;
          setProgress((prev) => Math.max(prev, p));
          if (p < 20) setStatusText("Analyzing pages…");
          else if (p < 40) setStatusText("Testing compression…");
          else if (p < 60) setStatusText("Compressing images…");
          else if (p < 80) setStatusText("Optimizing quality…");
          else setStatusText("Finalizing…");
        };

        let pdfBytes;
        if (settings.mode === "target" && settings.targetSizeBytes) {
          pdfBytes = await compressPDFToSize(
            file,
            settings.targetSizeBytes,
            handleProgress,
          );
        } else {
          pdfBytes = await compressPDF(
            file,
            { level: settings.level },
            handleProgress,
          );
        }

        if (!isMounted) return;

        const blob = new Blob([pdfBytes], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);

        downloadUrlRef.current = url;
        setDownloadUrl(url);

        const originalSize = settings.originalSize || file.size;
        const compressedSize = pdfBytes.length;
        const reduction = Math.max(
          0,
          Math.round(((originalSize - compressedSize) / originalSize) * 100),
        );

        setStats({
          originalSize,
          compressedSize,
          reduction,
          couldNotCompress: compressedSize >= originalSize,
        });

        setProgress(90);
        setStatusText("Almost ready…");

        clearStoredFiles();
        clearCompressSettings();
        clearInterval(bgInterval);
        compressComplete = true;
        checkReady();
      } catch (err) {
        if (!isMounted) return;
        clearInterval(bgInterval);
        setError("Failed to compress PDF. Please try again.");
        if (process.env.NODE_ENV === "development") {
          console.warn("[CompressPDF] Failed:", err);
        }
      }
    };

    doCompress();

    const delayTimer = setTimeout(() => {
      if (!isMounted) return;
      clearInterval(bgInterval);
      delayComplete = true;
      checkReady();
    }, MINIMUM_DELAY_MS);

    return () => {
      isMounted = false;
      clearInterval(bgInterval);
      clearTimeout(delayTimer);
      if (downloadUrlRef.current) {
        URL.revokeObjectURL(downloadUrlRef.current);
        downloadUrlRef.current = null;
      }
    };
  }, [router]);

  const isError = Boolean(error);
  const isLoading = !isReady && !isError;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 min-h-[calc(100vh-56px)] md:min-h-screen flex items-center justify-center py-4">
      <div className="w-full">
        {/* Processing card */}
        <div className="flex flex-col items-center justify-center border-[3px] border-nb-ink bg-nb-paper p-5 text-center shadow-nb sm:p-8">
          <div className="flex justify-center mb-4 sm:mb-6" aria-hidden="true">
            {isError ? (
              <div className="flex h-16 w-16 items-center justify-center border-[3px] border-nb-ink bg-nb-coral shadow-nb-sm sm:h-20 sm:w-20">
                <AlertCircle size={36} strokeWidth={2.4} className="text-nb-ink" />
              </div>
            ) : isLoading ? (
              <div className="flex h-16 w-16 items-center justify-center border-[3px] border-nb-ink bg-nb-coral shadow-nb-sm sm:h-20 sm:w-20">
                <Loader2 size={36} strokeWidth={2.4} className="animate-spin text-nb-ink" />
              </div>
            ) : stats?.couldNotCompress ? (
              <div className="flex h-16 w-16 items-center justify-center border-[3px] border-nb-ink bg-nb-coral shadow-nb-sm sm:h-20 sm:w-20">
                <Info size={36} className="text-nb-coral-deep" />
              </div>
            ) : (
              <div className="flex h-16 w-16 items-center justify-center border-[3px] border-nb-ink bg-nb-coral shadow-nb-sm sm:h-20 sm:w-20">
                <CheckCircle size={36} strokeWidth={2.4} className="text-nb-ink" />
              </div>
            )}
          </div>

          <h1 className="mb-2 font-display text-2xl leading-tight tracking-tight text-nb-ink sm:mb-3 sm:text-3xl">
            {isError
              ? "Compression Failed"
              : isLoading
                ? "Compressing your PDF…"
                : stats?.couldNotCompress
                  ? "PDF Already Optimized"
                  : "PDF Compressed!"}
          </h1>

          <p
            className="text-sm sm:text-base text-nb-ink-soft mb-5 sm:mb-6"
            aria-live="polite"
            aria-atomic="true"
          >
            {isError
              ? error
              : isLoading
                ? statusText
                : stats?.couldNotCompress
                  ? "This PDF is already highly efficient and couldn't be reduced further."
                  : "Click below to download your smaller file."}
          </p>

          {isLoading && (
            <div className="w-full max-w-sm mx-auto mb-5 sm:mb-6">
              <div
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Compression progress"
                className="w-full bg-nb-cream-deep h-2.5 sm:h-3.5 overflow-hidden shadow-none"
              >
                <div
                  className="h-full border-r-2 border-nb-ink bg-nb-lemon transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between items-center mt-1.5 px-0.5">
                <p className="text-xs font-bold text-nb-ink-soft/75">Processing…</p>
                <p className="text-xs sm:text-sm font-bold text-nb-ink">
                  {progress}%
                </p>
              </div>
            </div>
          )}

          {/* Stats */}
          {stats && isReady && (
            <div className="w-full bg-nb-cream border-2 border-nb-ink p-4 sm:p-6 mb-5">
              <div className="grid grid-cols-3 gap-3 text-center divide-x divide-nb-ink">
                <div>
                  <p className="text-[10px] font-bold text-nb-ink-soft/75 uppercase mb-1">
                    Original
                  </p>
                  <p className="text-sm sm:text-lg font-bold text-nb-ink">
                    {formatSize(stats.originalSize)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-nb-ink-soft/75 uppercase mb-1">
                    Reduced
                  </p>
                  <p className="text-sm sm:text-lg font-bold text-nb-coral-deep">
                    {stats.reduction}%
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-nb-ink-soft/75 uppercase mb-1">
                    New Size
                  </p>
                  <p className="text-sm sm:text-lg font-bold text-nb-coral-deep">
                    {formatSize(stats.compressedSize)}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
            {isReady && downloadUrl && (
              <a
                href={downloadUrl}
                download="compressed_document.pdf"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-nb-coral-deep hover:bg-nb-ink active:bg-nb-ink text-nb-cream font-bold text-sm sm:text-base px-6 py-3 sm:px-8 sm:py-4 min-h-[48px] transition-all shadow-nb-sm active:scale-[0.98] touch-manipulation focus-visible:outline-none"
              >
                <Download size={18} aria-hidden="true" />
                Download Compressed PDF
              </a>
            )}

            {(isReady || isError) && (
              <Link
                href="/compress-pdf"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-nb-paper border-1 border-nb-ink hover:border-nb-ink text-nb-ink hover:bg-nb-cream font-bold text-sm sm:text-base px-6 py-3 sm:px-8 sm:py-4 min-h-[48px] transition-all active:scale-[0.98] touch-manipulation focus-visible:outline-none"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Compress Another
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
