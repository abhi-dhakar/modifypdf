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
    <div className="w-full max-w-6xl mx-auto px-4 min-h-[calc(100vh-60px)] md:min-h-screen flex items-center justify-center py-4">
      <div className="w-full grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-4 lg:gap-6 items-stretch">
        {/* Processing card */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-2xl lg:rounded-3xl p-5 sm:p-8 flex flex-col items-center justify-center text-center">
          <div className="flex justify-center mb-4 sm:mb-6" aria-hidden="true">
            {isError ? (
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-red-50 rounded-full flex items-center justify-center">
                <AlertCircle size={36} className="text-red-500" />
              </div>
            ) : isLoading ? (
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-yellow-50 rounded-full flex items-center justify-center">
                <Loader2 size={36} className="text-[#F5C857] animate-spin" />
              </div>
            ) : stats?.couldNotCompress ? (
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-orange-50 rounded-full flex items-center justify-center">
                <Info size={36} className="text-orange-500" />
              </div>
            ) : (
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-50 rounded-full flex items-center justify-center">
                <CheckCircle size={36} className="text-green-500" />
              </div>
            )}
          </div>

          <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-900 mb-2 sm:mb-3">
            {isError
              ? "Compression Failed"
              : isLoading
                ? "Compressing your PDF…"
                : stats?.couldNotCompress
                  ? "PDF Already Optimized"
                  : "PDF Compressed! 🎉"}
          </h1>

          <p
            className="text-sm sm:text-base text-gray-600 mb-5 sm:mb-6"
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
                className="w-full bg-gray-100 rounded-full h-2.5 sm:h-3.5 overflow-hidden shadow-inner"
              >
                <div
                  className="bg-[#F5C857] h-full rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between items-center mt-1.5 px-0.5">
                <p className="text-xs font-bold text-gray-400">Processing…</p>
                <p className="text-xs sm:text-sm font-bold text-gray-900">
                  {progress}%
                </p>
              </div>
            </div>
          )}

          {/* Stats */}
          {stats && isReady && (
            <div className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-6 mb-5">
              <div className="grid grid-cols-3 gap-3 text-center divide-x divide-gray-200">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">
                    Original
                  </p>
                  <p className="text-sm sm:text-lg font-bold text-gray-900">
                    {formatSize(stats.originalSize)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">
                    Reduced
                  </p>
                  <p className="text-sm sm:text-lg font-bold text-blue-600">
                    {stats.reduction}%
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">
                    New Size
                  </p>
                  <p className="text-sm sm:text-lg font-bold text-green-600">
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
                className="
                  w-full sm:w-auto flex items-center justify-center gap-2
                  bg-green-600 hover:bg-green-700 active:bg-green-800
                  text-white font-bold text-sm sm:text-base
                  px-6 py-3 sm:px-8 sm:py-4 min-h-[48px]
                  rounded-xl transition-all
                  shadow-[0_4px_14px_0_rgba(22,163,74,0.39)]
                  active:scale-[0.98] touch-manipulation
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400
                "
              >
                <Download size={18} aria-hidden="true" />
                Download Compressed PDF
              </a>
            )}

            {(isReady || isError) && (
              <Link
                href="/compress-pdf"
                className="
                  w-full sm:w-auto flex items-center justify-center gap-2
                  bg-[#F5C857] border-2 border-[#F5C857]
                  text-black hover:bg-[#E5B847]
                  font-bold text-sm sm:text-base
                  px-6 py-3 sm:px-8 sm:py-4 min-h-[48px]
                  rounded-xl transition-all
                  active:scale-[0.98] touch-manipulation
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C857]
                "
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Compress Another
              </Link>
            )}
          </div>
        </div>

        {/* Ad */}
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
  );
}
