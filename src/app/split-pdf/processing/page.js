// src/app/split-pdf/processing/page.js
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getStoredFiles,
  clearStoredFiles,
  getSplitSettings,
  clearSplitSettings,
} from "@/lib/fileStore";
import { extractPages, splitAllPages, splitByRanges } from "@/lib/splitPdf";

const MINIMUM_DELAY = 8000;

export default function SplitProcessingPage() {
  const [progress, setProgress] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [downloadName, setDownloadName] = useState("split.pdf");
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(null);
  const [countdown, setCountdown] = useState(null);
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
    let timerComplete = false;
    let resultUrl = null;

    const checkReady = () => {
      if (splitComplete && timerComplete) {
        setProgress(100);
        setIsReady(true);
      }
    };

    // Progress bar
    let value = 0;
    const progressInterval = setInterval(() => {
      value += 2;
      if (value <= 90) {
        setProgress(value);
      }
    }, 400);

    // Process split
    const doSplit = async () => {
      try {
        let result;

        if (settings.mode === "extract") {
          result = await extractPages(file, settings.selectedPages);
          const blob = new Blob([result], { type: "application/pdf" });
          resultUrl = URL.createObjectURL(blob);
          setDownloadName("extracted-pages.pdf");
        } else if (settings.mode === "split-all") {
          result = await splitAllPages(file, []);
          resultUrl = URL.createObjectURL(result);
          setDownloadName("split-pages.zip");
        } else if (settings.mode === "ranges") {
          result = await splitByRanges(file, settings.ranges);
          resultUrl = URL.createObjectURL(result);
          setDownloadName("split-ranges.zip");
        }

        setDownloadUrl(resultUrl);
        splitComplete = true;
        clearStoredFiles();
        clearSplitSettings();
        checkReady();
      } catch (err) {
        console.error("Split failed:", err);
        clearInterval(progressInterval);
        setError("Failed to split PDF. Please try again.");
      }
    };

    doSplit();

    // Minimum delay timer
    let elapsed = 0;
    const countdownInterval = setInterval(() => {
      elapsed++;
      const remaining = Math.floor(MINIMUM_DELAY / 1000) - elapsed;

      if (remaining <= 5 && remaining > 0) {
        setCountdown(remaining);
      }

      if (remaining <= 0) {
        clearInterval(countdownInterval);
        setCountdown(null);
      }
    }, 1000);

    const delayTimer = setTimeout(() => {
      timerComplete = true;
      clearInterval(progressInterval);
      checkReady();
    }, MINIMUM_DELAY);

    return () => {
      clearInterval(progressInterval);
      clearInterval(countdownInterval);
      clearTimeout(delayTimer);
    };
  }, [router]);

  return (
    <div className="max-w-xl mx-auto mt-20 text-center px-4">
      <h1 className="text-2xl font-semibold mb-2">
        {isReady ? "Your PDF is ready! ✅" : "Splitting your PDF..."}
      </h1>

      <p className="text-gray-500 text-sm mb-6">
        {isReady
          ? "Click below to download."
          : "Please wait while we process your file."}
      </p>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <div
          className={`h-4 rounded-full transition-all duration-500 ${
            isReady ? "bg-green-500" : "bg-blue-600"
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-sm text-gray-500 mt-2">{progress}%</p>

      {/* Countdown */}
      {countdown && !isReady && (
        <p className="text-sm text-gray-400 mt-1">
          Ready in {countdown} second{countdown !== 1 ? "s" : ""}...
        </p>
      )}

      {/* Error */}
      {error && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600">{error}</p>
          <button
            onClick={() => router.push("/split-pdf")}
            className="mt-3 text-blue-600 underline"
          >
            Go back and try again
          </button>
        </div>
      )}

      {/* Ad space */}
      <div className="mt-10 border-2 border-dashed border-gray-300 p-8 bg-gray-50 rounded-lg">
        <p className="text-gray-400 text-sm">Advertisement</p>
      </div>

      {/* Download button */}
      <div className="mt-8">
        {isReady ? (
          <a
            href={downloadUrl}
            download={downloadName}
            className="inline-block bg-green-600 text-white px-8 py-4 rounded-lg
                       text-lg font-medium hover:bg-green-700 transition-all
                       shadow-lg hover:shadow-xl"
          >
            ⬇ Download {downloadName.endsWith(".zip") ? "ZIP" : "PDF"}
          </a>
        ) : (
          <button
            disabled
            className="inline-block bg-green-600 text-white px-8 py-4 rounded-lg
                       text-lg font-medium opacity-40 cursor-not-allowed"
          >
            ⬇ Download
          </button>
        )}
      </div>
    </div>
  );
}
