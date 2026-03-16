"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getStoredFiles,
  clearStoredFiles,
  getCompressSettings,
  clearCompressSettings,
} from "@/lib/fileStore";

const MINIMUM_DELAY = 10000;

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

        setStatusText("Analyzing PDF...");

        const handleProgress = (p) => {
          setProgress((prev) => Math.max(prev, p));

          if (p < 20) setStatusText("Analyzing pages...");
          else if (p < 40) setStatusText("Testing compression levels...");
          else if (p < 60) setStatusText("Compressing images...");
          else if (p < 80) setStatusText("Optimizing quality...");
          else setStatusText("Finalizing...");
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
    <div className="max-w-xl mx-auto mt-20 text-center px-4">
      {/* Floating PDF animation */}
      {!isReady && (
        <div className="relative h-32 mb-6 overflow-hidden">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute left-1/2 -translate-x-1/2 w-16 h-20 bg-white border rounded shadow-lg animate-float"
              style={{
                top: `${i * 20}px`,
                animationDelay: `${i * 0.6}s`,
              }}
            >
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                PDF
              </div>
            </div>
          ))}
        </div>
      )}

      <h1 className="text-2xl font-semibold mb-2 flex items-center justify-center gap-2">
        {!isReady && <span className="animate-spin text-blue-500">⚙️</span>}
        {isReady
          ? stats?.couldNotCompress
            ? "PDF Already Optimized ℹ️"
            : "Your PDF is compressed! ✅"
          : "Compressing your PDF..."}
      </h1>

      <p className="text-gray-500 text-sm mb-6">
        {isReady
          ? stats?.couldNotCompress
            ? "This PDF is already very efficient."
            : "Click below to download your compressed PDF."
          : statusText}
      </p>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <div
          className={`h-4 rounded-full transition-all duration-500 relative ${
            isReady
              ? stats?.couldNotCompress
                ? "bg-yellow-500"
                : "bg-green-500"
              : "bg-blue-600 animate-pulse"
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-sm text-gray-500 mt-2">{progress}%</p>

      {countdown && !isReady && (
        <p className="text-sm text-gray-400 mt-1">
          Ready in {countdown} second{countdown !== 1 ? "s" : ""}...
        </p>
      )}

      {/* Compression Stats */}
      {stats && isReady && (
        <div className="mt-6 bg-white border rounded-lg p-5 animate-fadeIn">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xs text-gray-400">Original</p>
              <p className="text-lg font-bold text-red-500">
                {formatSize(stats.originalSize)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Reduced</p>
              <p className="text-lg font-bold text-blue-600">
                {stats.reduction}%
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Compressed</p>
              <p className="text-lg font-bold text-green-600">
                {formatSize(stats.compressedSize)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Ad */}
      <div className="mt-10 border-2 border-dashed border-gray-300 p-8 bg-gray-50 rounded-lg">
        <p className="text-gray-400 text-sm">Advertisement</p>
      </div>

      {/* Download button */}
      <div className="mt-8">
        {isReady && (
          <a
            href={downloadUrl}
            download="compressed.pdf"
            className="inline-block bg-green-600 text-white px-8 py-4 rounded-lg
                       text-lg font-medium hover:bg-green-700 transition-all
                       shadow-lg hover:shadow-xl"
          >
            ⬇ Download Compressed PDF
          </a>
        )}
      </div>
    </div>
  );
}
