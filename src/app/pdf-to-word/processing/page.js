// src/app/pdf-to-word/processing/page.js
"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  getStoredFiles,
  clearStoredFiles,
  getPdfToWordSettings,
  clearPdfToWordSettings,
} from "@/lib/fileStore";

const MINIMUM_DELAY = 8000;

export default function PdfToWordProcessingPage() {
  const [progress, setProgress] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [downloadName, setDownloadName] = useState("document.docx");
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const [statusText, setStatusText] = useState("Starting conversion...");
  const router = useRouter();
  const downloadRef = useRef(null);

  useEffect(() => {
    const files = getStoredFiles();
    const settings = getPdfToWordSettings();

    if (!files || files.length === 0 || !settings) {
      router.push("/pdf-to-word");
      return;
    }

    const file = files[0];
    let convertComplete = false;
    let timerComplete = false;

    const checkReady = () => {
      if (convertComplete && timerComplete) {
        setProgress(100);
        setIsReady(true);
        setStatusText("Conversion complete!");
      }
    };

    let bgValue = 0;
    const bgInterval = setInterval(() => {
      bgValue += 1;
      if (bgValue <= 20) {
        setProgress((prev) => Math.max(prev, bgValue));
      }
    }, 300);

    const doConvert = async () => {
      try {
        const { pdfToWord } = await import("@/lib/pdfToWord");

        const handleProgress = (p) => {
          setProgress((prev) => Math.max(prev, p));

          if (p < 15) setStatusText("Loading your PDF...");
          else if (p < 40) setStatusText("Extracting text content...");
          else if (p < 60) setStatusText("Analyzing document structure...");
          else if (p < 80) setStatusText("Building Word document...");
          else if (p < 90) setStatusText("Generating .docx file...");
          else setStatusText("Finalizing...");
        };

        const blob = await pdfToWord(file, settings, handleProgress);
        const url = URL.createObjectURL(blob);

        const baseName = file.name.replace(/\.pdf$/i, "");
        const fileName = `${baseName}.docx`;

        setDownloadUrl(url);
        setDownloadName(fileName);
        setProgress(90);
        setStatusText("Almost ready...");

        convertComplete = true;
        clearStoredFiles();
        clearPdfToWordSettings();
        clearInterval(bgInterval);
        checkReady();
      } catch (err) {
        console.error("Conversion failed:", err);
        clearInterval(bgInterval);
        setError(
          "Failed to convert PDF. Please try again with a different file.",
        );
      }
    };

    doConvert();

    // Countdown timer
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

  // Auto-focus download button when ready
  useEffect(() => {
    if (isReady && downloadRef.current) {
      downloadRef.current.focus();
    }
  }, [isReady]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white px-4 py-12 sm:py-20">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div
            className={`
              w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center
              transition-all duration-500
              ${isReady ? "bg-green-100" : "bg-blue-100"}
            `}
          >
            {isReady ? (
              <svg
                className="w-10 h-10 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            ) : (
              <svg
                className="w-10 h-10 text-blue-600 animate-pulse"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            {isReady ? "Your Word File is Ready!" : "Converting PDF to Word..."}
          </h1>
          <p className="text-gray-600">
            {isReady ? "Click below to download your document" : statusText}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div
            className="w-full bg-gray-200 rounded-full h-3 overflow-hidden"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              className={`
                h-full rounded-full transition-all duration-500 ease-out
                ${isReady ? "bg-green-500" : "bg-blue-600"}
              `}
              style={{ width: `${progress}%` }}
            />
          </div>

          {countdown && !isReady && (
            <p className="text-sm text-gray-500 mt-2 text-center">
              Ready in {countdown} second{countdown !== 1 ? "s" : ""}...
            </p>
          )}
        </div>

        {/* Error State */}
        {error && (
          <div
            className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl"
            role="alert"
          >
            <div className="flex gap-3">
              <span className="text-red-500 flex-shrink-0">⚠️</span>
              <div>
                <p className="text-red-800 font-medium">Conversion Failed</p>
                <p className="text-red-600 text-sm mt-1">{error}</p>
              </div>
            </div>
            <button
              onClick={() => router.push("/pdf-to-word")}
              className="mt-4 w-full py-3 bg-red-600 text-white rounded-lg font-medium
                       hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {/* File Preview (when ready) */}
        {isReady && (
          <div className="mb-8 p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-xl">W</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-gray-900 truncate">
                  {downloadName}
                </p>
                <p className="text-sm text-gray-500">Microsoft Word Document</p>
              </div>
              <svg
                className="w-6 h-6 text-green-500 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>
        )}

        {/* Ad Space */}
        <div className="mb-8 border-2 border-dashed border-gray-300 rounded-xl p-8 bg-gray-50 text-center">
          <p className="text-gray-400 text-sm">Advertisement</p>
        </div>

        {/* Download Button */}
        <div className="text-center">
          {isReady ? (
            <a
              ref={downloadRef}
              href={downloadUrl}
              download={downloadName}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto
                       px-8 py-4 bg-green-600 text-white rounded-xl
                       font-semibold text-lg hover:bg-green-700 transition-all
                       shadow-lg hover:shadow-xl active:scale-[0.98]
                       focus:outline-none focus:ring-4 focus:ring-green-300"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Download Word File
            </a>
          ) : (
            <button
              disabled
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto
                       px-8 py-4 bg-gray-300 text-gray-500 rounded-xl
                       font-semibold text-lg cursor-not-allowed"
            >
              <svg
                className="w-6 h-6 animate-spin"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Processing...
            </button>
          )}
        </div>

        {/* Convert Another */}
        {isReady && (
          <div className="mt-6 text-center">
            <button
              onClick={() => router.push("/pdf-to-word")}
              className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
            >
              Convert another PDF →
            </button>
          </div>
        )}

        {/* Related Tools */}
        {isReady && (
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 text-center mb-4">
              Other PDF Tools You Might Need
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: "Compress PDF", href: "/compress-pdf", icon: "📦" },
                { name: "Merge PDF", href: "/merge-pdf", icon: "📎" },
                { name: "Split PDF", href: "/split-pdf", icon: "✂️" },
                { name: "PDF to Image", href: "/pdf-to-image", icon: "🖼️" },
              ].map((tool) => (
                <a
                  key={tool.href}
                  href={tool.href}
                  className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg
                           hover:bg-gray-100 transition-colors text-sm font-medium
                           text-gray-700"
                >
                  <span>{tool.icon}</span>
                  {tool.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
