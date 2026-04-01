// src/app/rotate-pdf/processing/page.js
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { rotatePDF } from "@/lib/rotatePdf";
import {
  getStoredFiles,
  clearStoredFiles,
  getRotateSettings,
  clearRotateSettings,
} from "@/lib/fileStore";
import {
  Loader2,
  Download,
  CheckCircle,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

const MINIMUM_DELAY = 4000;

export default function RotateProcessingPage() {
  const [progress, setProgress] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const [statusText, setStatusText] = useState("Initializing...");
  const router = useRouter();

  useEffect(() => {
    const files = getStoredFiles();
    const settings = getRotateSettings();

    if (!files || files.length === 0 || !settings) {
      router.push("/rotate-pdf");
      return;
    }

    const file = files[0];
    let rotateComplete = false;
    let timerComplete = false;

    const checkReady = () => {
      if (rotateComplete && timerComplete) {
        setProgress(100);
        setIsReady(true);
        setStatusText("Complete!");
      }
    };

    // Progress bar UI Simulation
    let value = 0;
    const progressInterval = setInterval(() => {
      value += 4;
      if (value <= 90) {
        setProgress(value);
        if (value === 20) setStatusText("Reading PDF metadata...");
        if (value === 40) setStatusText("Applying page rotations...");
        if (value === 60) setStatusText("Saving new document structure...");
        if (value === 80) setStatusText("Finalizing file...");
      }
    }, 200);

    // Actual Rotation execution
    const doRotate = async () => {
      try {
        const pdfBytes = await rotatePDF(file, settings.rotations);
        const blob = new Blob([pdfBytes], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        setDownloadUrl(url);
        rotateComplete = true;
        clearStoredFiles();
        clearRotateSettings();
        checkReady();
      } catch (err) {
        console.error("Rotate failed:", err);
        clearInterval(progressInterval);
        setError(
          "Failed to rotate PDF. The file might be protected or corrupted.",
        );
      }
    };

    doRotate();

    // Minimum delay timer for UX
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
    <div className="max-w-2xl mx-auto mt-10 sm:mt-16 px-4">
      <div className="bg-white border border-gray-200 shadow-sm rounded-3xl p-6 sm:p-12 text-center">
        {/* Loading / Ready Icon */}
        <div className="flex justify-center mb-6">
          {error ? (
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center">
              <AlertCircle size={40} className="text-[#53629E]" />
            </div>
          ) : !isReady ? (
            <div className="w-20 h-20 bg-[#53629E] rounded-full flex items-center justify-center">
              <Loader2 size={40} className="text-white animate-spin" />
            </div>
          ) : (
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
              <CheckCircle size={40} className="text-green-500" />
            </div>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">
          {error
            ? "Rotation Failed"
            : isReady
              ? "Your PDF is ready! 🎉"
              : "Rotating your PDF..."}
        </h1>

        <p className="text-base text-gray-600 mb-8">
          {error
            ? error
            : isReady
              ? "Click the button below to download your corrected PDF."
              : statusText}
        </p>

        {/* Progress bar */}
        {!isReady && !error && (
          <div className="max-w-md mx-auto mb-8">
            <div className="w-full bg-gray-200 rounded-full h-3 sm:h-4 overflow-hidden shadow-inner">
              <div
                className="bg-[#53629E] h-full rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between items-center mt-2 px-1">
              <p className="text-xs font-bold text-[#53629E]">Processing...</p>
              <p className="text-sm font-bold text-[#53629E]">{progress}%</p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          {isReady && (
            <a
              href={downloadUrl}
              download="rotated-document.pdf"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-base px-8 py-4 min-h-[54px] rounded-xl transition-all shadow-[0_4px_14px_0_rgba(22,163,74,0.39)] active:scale-[0.98] touch-manipulation"
            >
              <Download size={20} /> Download Rotated PDF
            </a>
          )}

          {(isReady || error) && (
            <Link
              href="/rotate-pdf"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#53629E] border-2 border-[#53629E] text-white hover:bg-[#3a4a7d] font-bold text-base px-8 py-4 min-h-[54px] rounded-xl transition-all active:scale-[0.98] touch-manipulation"
            >
              <ArrowLeft size={18} /> Rotate Another PDF
            </Link>
          )}
        </div>
      </div>

      {/* Ad Space */}
      <div className="mt-8 border-2 border-dashed border-gray-300 p-8 bg-gray-50 rounded-2xl min-h-[250px] flex items-center justify-center">
        <p className="text-gray-400 text-sm font-bold uppercase tracking-wider">
          Advertisement Space
        </p>
      </div>
    </div>
  );
}
