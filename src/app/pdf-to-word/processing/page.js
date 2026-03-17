// src/app/pdf-to-word/processing/page.js
"use client";

import { useEffect, useState } from "react";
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
        setStatusText("Done!");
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

          if (p < 15) setStatusText("Loading PDF...");
          else if (p < 40) setStatusText("Extracting text...");
          else if (p < 60) setStatusText("Analyzing formatting...");
          else if (p < 80) setStatusText("Building Word document...");
          else if (p < 90) setStatusText("Generating .docx file...");
          else setStatusText("Finalizing...");
        };

        const blob = await pdfToWord(file, settings, handleProgress);

        const url = URL.createObjectURL(blob);

        // Generate filename from original PDF name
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
        setError("Failed to convert PDF to Word. Please try again.");
      }
    };

    doConvert();

    // Timer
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
      <h1 className="text-2xl font-semibold mb-2">
        {isReady ? "Your Word file is ready! ✅" : "Converting PDF to Word..."}
      </h1>

      <p className="text-gray-500 text-sm mb-6">
        {isReady ? "Click below to download your .docx file." : statusText}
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

      {countdown && !isReady && (
        <p className="text-sm text-gray-400 mt-1">
          Ready in {countdown} second{countdown !== 1 ? "s" : ""}...
        </p>
      )}

      {error && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600">{error}</p>
          <button
            onClick={() => router.push("/pdf-to-word")}
            className="mt-3 text-blue-600 underline"
          >
            Go back and try again
          </button>
        </div>
      )}

      {/* Word icon */}
      {isReady && (
        <div className="mt-6 flex justify-center">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 inline-flex items-center gap-4">
            <div className="w-14 h-14 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">W</span>
            </div>
            <div className="text-left">
              <p className="font-medium text-gray-800">{downloadName}</p>
              <p className="text-sm text-gray-400">Microsoft Word Document</p>
            </div>
          </div>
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
            ⬇ Download Word File
          </a>
        ) : (
          <button
            disabled
            className="inline-block bg-green-600 text-white px-8 py-4 rounded-lg
                       text-lg font-medium opacity-40 cursor-not-allowed"
          >
            ⬇ Download Word File
          </button>
        )}
      </div>
    </div>
  );
}
