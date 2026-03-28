"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import { setStoredFiles, setSplitSettings } from "@/lib/fileStore";
import dynamic from "next/dynamic";

const PageSelector = dynamic(() => import("@/components/PageSelector"), {
  ssr: false,
});

export default function SplitPdfClient() {
  const [file, setFile] = useState(null);
  const [selectedPages, setSelectedPages] = useState([]);
  const [splitMode, setSplitMode] = useState("extract");
  const [ranges, setRanges] = useState([]);
  const router = useRouter();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setFile(acceptedFiles[0]);
        setSelectedPages([]);
        setRanges([]);
      }
    },
    accept: { "application/pdf": [] },
    multiple: false,
  });

  const handleSplit = () => {
    if (!file) {
      alert("Upload a PDF first");
      return;
    }
    if (splitMode === "extract" && selectedPages.length === 0) {
      alert("Select at least one page to extract");
      return;
    }
    if (splitMode === "ranges" && ranges.length === 0) {
      alert("Add at least one range");
      return;
    }
    const rangeStrings = ranges.map((r) => `${r.start + 1}-${r.end + 1}`);
    setStoredFiles([file]);
    setSplitSettings({ mode: splitMode, selectedPages, ranges: rangeStrings });
    router.push("/split-pdf/processing");
  };

  const handleModeChange = (newMode) => {
    setSplitMode(newMode);
    setSelectedPages([]);
    setRanges([]);
  };

  const removeFile = () => {
    setFile(null);
    setSelectedPages([]);
    setRanges([]);
  };

  const canSplit =
    (splitMode === "extract" && selectedPages.length > 0) ||
    splitMode === "split-all" ||
    (splitMode === "ranges" && ranges.length > 0);

  return (
    <>
      {/* Upload area */}
      {!file ? (
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-xl cursor-pointer
            p-8 sm:p-12 lg:p-16 text-center
            transition-colors duration-200
            ${
              isDragActive
                ? "border-blue-500 bg-blue-50"
                : "border-blue-400 bg-gray-100 hover:bg-gray-50"
            }
          `}
        >
          <input {...getInputProps()} />
          <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">☁️</div>
          <p className="font-medium text-sm sm:text-base">
            Drag & drop a PDF file here
          </p>
          <p className="text-gray-500 mt-2 text-xs sm:text-sm">
            or tap to select file
          </p>
          <p className="sm:hidden text-xs text-blue-500 mt-3 font-medium">
            Tap anywhere to browse
          </p>
        </div>
      ) : (
        <div className="bg-white border rounded-lg p-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-medium text-sm sm:text-base truncate">
              {file.name}
            </p>
            <p className="text-xs sm:text-sm text-gray-400">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
          <button
            onClick={removeFile}
            className="text-red-500 hover:text-red-700 text-sm underline shrink-0 touch-manipulation"
          >
            Remove
          </button>
        </div>
      )}

      {file && (
        <>
          {/* Split mode selector */}
          <div className="mt-6 bg-white border rounded-lg p-4">
            <p className="text-sm font-medium text-gray-700 mb-3">Split Mode</p>
            <div className="flex flex-col sm:flex-row gap-3">
              {[
                {
                  key: "extract",
                  emoji: "📄",
                  label: "Extract Selected Pages",
                  desc: "Click pages to pick, get one PDF",
                },
                {
                  key: "split-all",
                  emoji: "📑",
                  label: "Split All Pages",
                  desc: "Each page becomes a separate PDF (ZIP)",
                },
                {
                  key: "ranges",
                  emoji: "✂️",
                  label: "Split By Ranges",
                  desc: "Click start page, then end page",
                },
              ].map((mode) => (
                <button
                  key={mode.key}
                  onClick={() => handleModeChange(mode.key)}
                  className={`flex-1 p-3 rounded-lg border-2 text-sm font-medium transition-all text-left touch-manipulation
                    ${
                      splitMode === mode.key
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-gray-200 hover:border-gray-400 text-gray-600"
                    }`}
                >
                  {mode.emoji} {mode.label}
                  <span className="block text-xs font-normal mt-1 text-gray-400">
                    {mode.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Page selectors */}
          {splitMode === "extract" && (
            <PageSelector
              file={file}
              mode="extract"
              selectedPages={selectedPages}
              setSelectedPages={setSelectedPages}
            />
          )}
          {splitMode === "ranges" && (
            <PageSelector
              file={file}
              mode="ranges"
              ranges={ranges}
              setRanges={setRanges}
            />
          )}

          {/* Split button */}
          <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              onClick={handleSplit}
              disabled={!canSplit}
              className={`px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium transition-colors
                text-sm sm:text-base touch-manipulation
                ${
                  canSplit
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-blue-600 text-white opacity-40 cursor-not-allowed"
                }`}
            >
              {splitMode === "extract"
                ? `Extract ${selectedPages.length} Page${selectedPages.length !== 1 ? "s" : ""}`
                : splitMode === "split-all"
                  ? "Split All Pages"
                  : `Split ${ranges.length} Range${ranges.length !== 1 ? "s" : ""}`}
            </button>
            <button
              onClick={removeFile}
              className="text-gray-500 hover:text-red-500 text-sm underline transition-colors touch-manipulation"
            >
              Start over
            </button>
          </div>
        </>
      )}
    </>
  );
}
