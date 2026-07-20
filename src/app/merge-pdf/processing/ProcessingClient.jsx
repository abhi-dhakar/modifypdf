"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { mergePDF } from "@/lib/mergePdf";
import { getStoredFiles, clearStoredFiles } from "@/lib/fileStore";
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
  [15, "Reading document structures…"],
  [35, "Combining PDF files…"],
  [55, "Rebuilding final document…"],
  [75, "Finalizing file…"],
  [90, "Almost done…"],
];

export default function ProcessingClient() {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(null);
  const [statusText, setStatusText] = useState("Initializing merge engine…");
  const downloadUrlRef = useRef(null);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const files = getStoredFiles();

    if (!files || files.length < 2) {
      router.push("/merge-pdf");
      return;
    }

    let mergeComplete = false;
    let delayComplete = false;
    let stepIndex = 0;
    let isMounted = true;

    const checkReady = () => {
      if (mergeComplete && delayComplete && isMounted) {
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

    const doMerge = async () => {
      try {
        const mergedBytes = await mergePDF(files);
        if (!isMounted) return;

        const blob = new Blob([mergedBytes], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);

        downloadUrlRef.current = url;
        setDownloadUrl(url);
        clearStoredFiles();
        mergeComplete = true;
        checkReady();
      } catch (err) {
        if (!isMounted) return;
        clearInterval(progressTimer);
        setError(
          err?.message ||
            "Failed to merge PDFs. Please ensure all files are valid and not password-protected.",
        );
        if (process.env.NODE_ENV === "development") {
          console.warn("[MergePDF] Merge failed:", err);
        }
      }
    };

    doMerge();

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
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-50 rounded-full flex items-center justify-center">
                <Loader2 size={36} className="text-blue-600 animate-spin" />
              </div>
            ) : (
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-50 rounded-full flex items-center justify-center">
                <CheckCircle size={36} className="text-green-500" />
              </div>
            )}
          </div>

          <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-900 mb-2 sm:mb-3">
            {isError
              ? "Merge Failed"
              : isReady
                ? "Your PDF is Ready! 🎉"
                : "Merging your PDFs…"}
          </h1>

          <p
            className="text-sm sm:text-base text-gray-600 mb-5 sm:mb-6"
            aria-live="polite"
            aria-atomic="true"
          >
            {isError
              ? error
              : isReady
                ? "Click below to download your combined PDF."
                : statusText}
          </p>

          {isLoading && (
            <div className="w-full max-w-sm mx-auto mb-5 sm:mb-6">
              <div
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Merge progress"
                className="w-full bg-gray-100 rounded-full h-2.5 sm:h-3.5 overflow-hidden shadow-inner"
              >
                <div
                  className="bg-blue-600 h-full rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between items-center mt-1.5 px-0.5">
                <p className="text-xs font-bold text-gray-400">Processing…</p>
                <p className="text-xs sm:text-sm font-bold text-blue-600">
                  {progress}%
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
            {isReady && downloadUrl && (
              <a
                href={downloadUrl}
                download="merged-document.pdf"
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
                Download Merged PDF
              </a>
            )}

            {(isReady || isError) && (
              <Link
                href="/merge-pdf"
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
                Merge More Files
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
