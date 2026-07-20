"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  getStoredFiles,
  clearStoredFiles,
  getSplitSettings,
  clearSplitSettings,
} from "@/lib/fileStore";
import { extractPages, splitAllPages, splitByRanges } from "@/lib/splitPdf";
import {
  Loader2,
  Download,
  CheckCircle,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------
const MINIMUM_DELAY_MS = 6000;

const PROGRESS_STEPS = [
  [15, "Reading document structure…"],
  [35, "Extracting target pages…"],
  [55, "Generating new files…"],
  [75, "Bundling output…"],
  [90, "Almost done…"],
];

// ---------------------------------------------------------------------------
// ProcessingClient
// ---------------------------------------------------------------------------
export default function ProcessingClient() {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(null);
  const [statusText, setStatusText] = useState("Initializing split engine…");
  const [downloadName, setDownloadName] = useState("split.pdf");

  const downloadUrlRef = useRef(null);
  const [downloadUrl, setDownloadUrl] = useState(null);

  const router = useRouter();

  useEffect(() => {
    const files = getStoredFiles();
    const settings = getSplitSettings();

    if (!files || files.length === 0 || !settings) {
      router.push("/split-pdf");
      return;
    }

    const file = files[0];
    let splitComplete = false;
    let delayComplete = false;
    let stepIndex = 0;
    let isMounted = true;

    const checkReady = () => {
      if (splitComplete && delayComplete && isMounted) {
        setProgress(100);
        setStatusText("Complete!");
        setIsReady(true);
      }
    };

    // Progress simulation
    const stepInterval = MINIMUM_DELAY_MS / (PROGRESS_STEPS.length + 1);
    const progressTimer = setInterval(() => {
      if (!isMounted || stepIndex >= PROGRESS_STEPS.length) return;
      const [value, text] = PROGRESS_STEPS[stepIndex];
      setProgress(value);
      setStatusText(text);
      stepIndex++;
    }, stepInterval);

    // Actual split
    const doSplit = async () => {
      try {
        let resultUrl;

        if (settings.mode === "extract") {
          const result = await extractPages(file, settings.selectedPages);
          const blob = new Blob([result], { type: "application/pdf" });
          resultUrl = URL.createObjectURL(blob);
          setDownloadName("extracted-pages.pdf");
        } else if (settings.mode === "split-all") {
          const result = await splitAllPages(file, []);
          resultUrl = URL.createObjectURL(result);
          setDownloadName("split-pages.zip");
        } else if (settings.mode === "ranges") {
          const result = await splitByRanges(file, settings.ranges);
          resultUrl = URL.createObjectURL(result);
          setDownloadName("split-ranges.zip");
        }

        if (!isMounted) {
          if (resultUrl) URL.revokeObjectURL(resultUrl);
          return;
        }

        downloadUrlRef.current = resultUrl;
        setDownloadUrl(resultUrl);
        clearStoredFiles();
        clearSplitSettings();
        splitComplete = true;
        checkReady();
      } catch (err) {
        if (!isMounted) return;
        clearInterval(progressTimer);
        setError(
          err?.message ||
            "Failed to split PDF. The file might be protected or corrupted.",
        );
        if (process.env.NODE_ENV === "development") {
          console.warn("[SplitPDF] Split failed:", err);
        }
      }
    };

    doSplit();

    // Minimum delay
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

  // ---------------------------------------------------------------------------
  // Derived
  // ---------------------------------------------------------------------------
  const isError = Boolean(error);
  const isLoading = !isReady && !isError;
  const isZip = downloadName.endsWith(".zip");

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
    <div className="w-full max-w-6xl mx-auto px-4 min-h-[calc(100vh-60px)] md:min-h-screen flex items-center justify-center py-4">
      <div className="w-full grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-4 lg:gap-6 items-stretch">
        {/* Processing card */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-2xl lg:rounded-3xl p-5 sm:p-8 flex flex-col items-center justify-center text-center">
          {/* Status icon */}
          <div className="flex justify-center mb-4 sm:mb-6" aria-hidden="true">
            {isError ? (
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-red-50 rounded-full flex items-center justify-center">
                <AlertCircle size={36} className="text-red-500" />
              </div>
            ) : isLoading ? (
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-50 rounded-full flex items-center justify-center">
                <Loader2 size={36} className="text-[#088395] animate-spin" />
              </div>
            ) : (
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-50 rounded-full flex items-center justify-center">
                <CheckCircle size={36} className="text-green-500" />
              </div>
            )}
          </div>

          {/* Heading */}
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-900 mb-2 sm:mb-3">
            {isError
              ? "Split Failed"
              : isReady
                ? "Your Files are Ready! 🎉"
                : "Splitting your PDF…"}
          </h1>

          {/* Status */}
          <p
            className="text-sm sm:text-base text-gray-600 mb-5 sm:mb-6"
            aria-live="polite"
            aria-atomic="true"
          >
            {isError
              ? error
              : isReady
                ? "Click below to download your split documents."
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
                aria-label="Split progress"
                className="w-full bg-gray-100 rounded-full h-2.5 sm:h-3.5 overflow-hidden shadow-inner"
              >
                <div
                  className="bg-[#088395] h-full rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between items-center mt-1.5 px-0.5">
                <p className="text-xs font-bold text-gray-400">Processing…</p>
                <p className="text-xs sm:text-sm font-bold text-[#088395]">
                  {progress}%
                </p>
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
            {isReady && downloadUrl && (
              <a
                href={downloadUrl}
                download={downloadName}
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
                Download {isZip ? "ZIP Archive" : "Extracted PDF"}
              </a>
            )}

            {(isReady || isError) && (
              <Link
                href="/split-pdf"
                className="
                  w-full sm:w-auto flex items-center justify-center gap-2
                  bg-white border-2 border-gray-200
                  text-gray-700 hover:bg-gray-50
                  font-bold text-sm sm:text-base
                  px-6 py-3 sm:px-8 sm:py-4 min-h-[48px]
                  rounded-xl transition-all
                  active:scale-[0.98] touch-manipulation
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400
                "
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Split Another PDF
              </Link>
            )}
          </div>
        </div>

        {/* Advertisement */}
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
