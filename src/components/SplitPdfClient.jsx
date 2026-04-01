// src/components/SplitPdfClient.jsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import { setStoredFiles, setSplitSettings } from "@/lib/fileStore";
import dynamic from "next/dynamic";
import {
  UploadCloud,
  File as FileIcon,
  FileStack,
  Scissors,
  FileText,
} from "lucide-react";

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
    accept: { "application/pdf": [".pdf"] },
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
    <div className="w-full text-left">
      {/* Upload area */}
      {!file ? (
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-2xl cursor-pointer
            p-10 sm:p-16 lg:p-20 text-center flex flex-col items-center justify-center
            transition-colors duration-200 min-h-[250px]
            ${isDragActive
              ? "border-blue-500 bg-blue-50"
              : "border-gray-300 bg-gray-50 hover:bg-gray-100"
            }
          `}
        >
          <input {...getInputProps()} aria-label="Upload PDF file" />
          <div className="w-16 h-16 bg-white border border-gray-200 text-[#088395] rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-105 transition-transform duration-300">
            <UploadCloud size={30} strokeWidth={2} />
          </div>
          <p className="font-bold text-lg sm:text-xl text-gray-900 mb-2">
            Drag & drop a PDF file here
          </p>
          <p className="text-gray-500 text-sm sm:text-base">
            or click to browse
          </p>
          <button className="mt-6 bg-[#088395] text-white px-8 py-3 rounded-xl text-sm sm:text-base font-bold shadow-md pointer-events-none min-h-[48px]">
            Select PDF File
          </button>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 bg-red-50 text-red-500 rounded-xl flex items-center justify-center shrink-0">
                <FileIcon size={24} />
              </div>
              <div className="min-w-0">
                <p className="font-bold text-gray-900 text-base truncate">
                  {file.name}
                </p>
                <p className="text-sm text-gray-500">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            {/* ✅ FIXED: Touch Target min-h-[44px] */}
            <button
              onClick={removeFile}
              className="text-red-500 hover:text-red-700 hover:bg-red-50 px-4 py-2 rounded-xl text-sm font-bold transition-colors touch-manipulation min-h-[44px]"
            >
              Remove
            </button>
          </div>
        </div>
      )}

      {file && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Split mode selector */}
          <div className="mt-6 bg-white border border-gray-200 shadow-sm rounded-2xl p-5 sm:p-6 text-left">
            <p className="text-base font-bold text-gray-900 mb-4">Split Mode</p>
            <div className="flex flex-col sm:flex-row gap-3">
              {[
                {
                  key: "extract",
                  icon: FileText,
                  label: "Extract Pages",
                  desc: "Pick specific pages",
                },
                {
                  key: "split-all",
                  icon: FileStack,
                  label: "Split All",
                  desc: "Each page is a PDF",
                },
                {
                  key: "ranges",
                  icon: Scissors,
                  label: "Split Ranges",
                  desc: "Custom page ranges",
                },
              ].map((mode) => {
                const Icon = mode.icon;
                return (
                  <button
                    key={mode.key}
                    onClick={() => handleModeChange(mode.key)}
                    className={`flex-1 p-4 rounded-xl border-2 text-left transition-all touch-manipulation min-h-[60px]
                      ${splitMode === mode.key
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                      }`}
                  >
                    <div className="flex items-center gap-2 font-bold text-base mb-1 text-gray-900">
                      <Icon
                        size={18}
                        className={
                          splitMode === mode.key
                            ? "text-blue-600"
                            : "text-gray-500"
                        }
                      />
                      {mode.label}
                    </div>
                    <span className="block text-sm text-gray-500">
                      {mode.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Page selectors */}
          {splitMode !== "split-all" && (
            <div className="mt-6 bg-white border border-gray-200 shadow-sm rounded-2xl p-5">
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
            </div>
          )}

          {/* Split button */}
          <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
            {/* ✅ FIXED: Big touch target min-h-[54px] */}
            <button
              onClick={handleSplit}
              disabled={!canSplit}
              className={`w-full sm:w-auto px-8 py-4 min-h-[54px] rounded-xl font-bold text-base transition-all touch-manipulation shadow-md flex items-center justify-center gap-2
                ${canSplit
                  ? "bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98]"
                  : "bg-blue-300 text-white cursor-not-allowed shadow-none"
                }`}
            >
              {splitMode === "extract" && <FileText size={20} />}
              {splitMode === "split-all" && <FileStack size={20} />}
              {splitMode === "ranges" && <Scissors size={20} />}

              {splitMode === "extract"
                ? `Extract ${selectedPages.length} Page${selectedPages.length !== 1 ? "s" : ""}`
                : splitMode === "split-all"
                  ? "Split All Pages to ZIP"
                  : `Split ${ranges.length} Range${ranges.length !== 1 ? "s" : ""}`}
            </button>
            <button
              onClick={removeFile}
              className="text-gray-500 hover:text-red-600 font-bold text-sm underline transition-colors touch-manipulation min-h-[48px] px-4"
            >
              Start over
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
