// src/app/compress-pdf/processing/page.js
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getStoredFiles,
  clearStoredFiles,
  getCompressSettings,
  clearCompressSettings,
} from "@/lib/fileStore";
import { Loader2, Download, CheckCircle, Info, ArrowLeft } from "lucide-react";
import Link from "next/link";

const MINIMUM_DELAY = 6000; // Slightly faster base delay for better UX

export default function CompressProcessingPage() {
  const [progress, setProgress] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const [stats, setStats] = useState(null);
  const [statusText, setStatusText] = useState("Starting compression...");
  const router = useRouter();

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  useEffect(() => {
    const files = getStoredFiles();
    const settings = getCompressSettings();

    if (!files || files.length === 0 || !settings) {
      router.push("/compress-pdf");
      return;
    }

    const file = files[0];
    let compressComplete = false;
    let timerComplete = false;

    const checkReady = () => {
      if (compressComplete && timerComplete) {
        setProgress(100);
        setIsReady(true);
        setStatusText("Done!");
      }
    };

    let bgValue = 0;
    const bgInterval = setInterval(() => {
      bgValue += 1;
      if (bgValue <= 30) {
        setProgress((prev) => Math.max(prev, bgValue));
      }
    }, 300);

    const doCompress = async () => {
      try {
        const { compressPDF, compressPDFToSize } =
          await import("@/lib/compressPdf");

        setStatusText("Analyzing PDF layout...");

        const handleProgress = (p) => {
          setProgress((prev) => Math.max(prev, p));

          if (p < 20) setStatusText("Analyzing pages...");
          else if (p < 40) setStatusText("Testing compression algorithms...");
          else if (p < 60) setStatusText("Compressing images & objects...");
          else if (p < 80) setStatusText("Optimizing final quality...");
          else setStatusText("Finalizing output...");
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

        const blob = new Blob([pdfBytes], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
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
        setStatusText("Almost ready...");

        compressComplete = true;
        clearStoredFiles();
        clearCompressSettings();
        clearInterval(bgInterval);
        checkReady();
      } catch (err) {
        console.error("Compression failed:", err);
        clearInterval(bgInterval);
        setError("Failed to compress PDF. Please try again.");
      }
    };

    doCompress();

    let elapsed = 0;
    const countdownInterval = setInterval(() => {
      elapsed++;
      const remaining = Math.floor(MINIMUM_DELAY / 1000) - elapsed;
      if (remaining <= 5 && remaining > 0) setCountdown(remaining);
      if (remaining <= 0) {
        clearInterval(countdownInterval);
        setCountdown(null);
      }
    }, 1000);

    const delayTimer = setTimeout(() => {
      timerComplete = true;
      clearInterval(bgInterval);
      checkReady();
    }, MINIMUM_DELAY);

    return () => {
      clearInterval(bgInterval);
      clearInterval(countdownInterval);
      clearTimeout(delayTimer);
    };
  }, [router]);

  return (
    <div className="max-w-2xl mx-auto mt-10 sm:mt-16 px-4">
      <div className="bg-white border border-gray-200 shadow-sm rounded-3xl p-6 sm:p-12 text-center">
        {/* Loading / Ready Icon */}
        <div className="flex justify-center mb-6">
          {!isReady ? (
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center">
              <Loader2 size={40} className="text-[#F5C857] animate-spin" />
            </div>
          ) : stats?.couldNotCompress ? (
            <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center">
              <Info size={40} className="text-orange-500" />
            </div>
          ) : (
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
              <CheckCircle size={40} className="text-green-500" />
            </div>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">
          {!isReady
            ? "Compressing your PDF..."
            : stats?.couldNotCompress
              ? "PDF Already Optimized"
              : "Your PDF is compressed! 🎉"}
        </h1>

        <p className="text-base text-gray-600 mb-8">
          {isReady
            ? stats?.couldNotCompress
              ? "This PDF is already highly efficient and couldn't be reduced further."
              : "Click the button below to download your smaller file."
            : statusText}
        </p>

        {/* Progress bar */}
        {!isReady && (
          <div className="max-w-md mx-auto mb-8">
            <div className="w-full bg-gray-100 rounded-full h-3 sm:h-4 overflow-hidden shadow-inner">
              <div
                className="bg-[#F5C857] h-full rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between items-center mt-2 px-1">
              <p className="text-xs font-bold text-gray-400">Processing...</p>
              <p className="text-sm font-bold text-black">{progress}%</p>
            </div>
          </div>
        )}

        {/* Compression Stats */}
        {stats && isReady && (
          <div className="mt-8 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8 animate-in fade-in zoom-in duration-500">
            <div className="grid grid-cols-3 gap-4 text-center divide-x divide-gray-200">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                  Original
                </p>
                <p className="text-lg sm:text-xl font-bold text-gray-900">
                  {formatSize(stats.originalSize)}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                  Reduced
                </p>
                <p className="text-lg sm:text-xl font-bold text-blue-600">
                  {stats.reduction}%
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                  New Size
                </p>
                <p className="text-lg sm:text-xl font-bold text-green-600">
                  {formatSize(stats.compressedSize)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          {isReady && (
            <a
              href={downloadUrl}
              download="compressed_document.pdf"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-base px-8 py-4 min-h-[54px] rounded-xl transition-all shadow-[0_4px_14px_0_rgba(22,163,74,0.39)] active:scale-[0.98] touch-manipulation"
            >
              <Download size={20} /> Download Compressed PDF
            </a>
          )}
          {isReady && (
            <Link
              href="/compress-pdf"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#F5C857] border-2 border-[#F5C857] text-black hover:bg-[#E5B847] font-bold text-base px-8 py-4 min-h-[54px] rounded-xl transition-all active:scale-[0.98] touch-manipulation"
            >
              <ArrowLeft size={18} /> Compress Another
            </Link>
          )}
        </div>
      </div>

      {/* Ad Space below the box to not ruin the UX */}
      <div className="mt-8 border-2 border-dashed border-gray-300 p-8 bg-gray-50 rounded-2xl min-h-[250px] flex items-center justify-center">
        <p className="text-gray-400 text-sm font-bold uppercase tracking-wider">
          Advertisement Space
        </p>
      </div>
    </div>
  );
}
