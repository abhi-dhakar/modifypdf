// src/app/split-pdf/page.js
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ToolLayout from "@/components/ToolLayout";
import PageSelector from "@/components/PageSelector";
import { setStoredFiles, setSplitSettings } from "@/lib/fileStore";

export default function SplitPDF() {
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

    // Convert ranges to string format for splitPdf.js
    const rangeStrings = ranges.map((r) => `${r.start + 1}-${r.end + 1}`);

    setStoredFiles([file]);
    setSplitSettings({
      mode: splitMode,
      selectedPages: selectedPages,
      ranges: rangeStrings,
    });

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
    <ToolLayout
      title="Split PDF"
      description="Extract pages or split a PDF into multiple files."
    >
      {/* Upload area */}
      {!file ? (
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-xl p-16 text-center cursor-pointer
            transition-colors duration-200
            ${
              isDragActive
                ? "border-blue-500 bg-blue-50"
                : "border-blue-400 bg-gray-100 hover:bg-gray-50"
            }
          `}
        >
          <input {...getInputProps()} />
          <div className="text-5xl mb-4">☁️</div>
          <p className="font-medium">Drag & drop a PDF file here</p>
          <p className="text-gray-500 mt-2">or click to select file</p>
        </div>
      ) : (
        <div className="bg-white border rounded-lg p-4 flex items-center justify-between">
          <div>
            <p className="font-medium">{file.name}</p>
            <p className="text-sm text-gray-400">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
          <button
            onClick={removeFile}
            className="text-red-500 hover:text-red-700 text-sm underline"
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
              <button
                onClick={() => handleModeChange("extract")}
                className={`flex-1 p-3 rounded-lg border-2 text-sm font-medium transition-all
                  ${
                    splitMode === "extract"
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 hover:border-gray-400 text-gray-600"
                  }`}
              >
                📄 Extract Selected Pages
                <span className="block text-xs font-normal mt-1 text-gray-400">
                  Click pages to pick, get one PDF
                </span>
              </button>

              <button
                onClick={() => handleModeChange("split-all")}
                className={`flex-1 p-3 rounded-lg border-2 text-sm font-medium transition-all
                  ${
                    splitMode === "split-all"
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 hover:border-gray-400 text-gray-600"
                  }`}
              >
                📑 Split All Pages
                <span className="block text-xs font-normal mt-1 text-gray-400">
                  Each page becomes a separate PDF (ZIP)
                </span>
              </button>

              <button
                onClick={() => handleModeChange("ranges")}
                className={`flex-1 p-3 rounded-lg border-2 text-sm font-medium transition-all
                  ${
                    splitMode === "ranges"
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 hover:border-gray-400 text-gray-600"
                  }`}
              >
                ✂️ Split By Ranges
                <span className="block text-xs font-normal mt-1 text-gray-400">
                  Click start page, then end page
                </span>
              </button>
            </div>
          </div>

          {/* Page selector — extract mode */}
          {splitMode === "extract" && (
            <PageSelector
              file={file}
              mode="extract"
              selectedPages={selectedPages}
              setSelectedPages={setSelectedPages}
            />
          )}

          {/* Page selector — ranges mode */}
          {splitMode === "ranges" && (
            <PageSelector
              file={file}
              mode="ranges"
              ranges={ranges}
              setRanges={setRanges}
            />
          )}

          {/* Split button */}
          <div className="mt-6 flex items-center gap-4">
            <button
              onClick={handleSplit}
              disabled={!canSplit}
              className={`px-6 py-3 rounded-lg font-medium transition-colors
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
              className="text-gray-500 hover:text-red-500 text-sm underline transition-colors"
            >
              Start over
            </button>
          </div>
        </>
      )}
    </ToolLayout>
  );
}
