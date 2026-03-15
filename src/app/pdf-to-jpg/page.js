// src/app/pdf-to-jpg/page.js
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ToolLayout from "@/components/ToolLayout";
import PageSelector from "@/components/PageSelector";
import { setStoredFiles, setPdfToJpgSettings } from "@/lib/fileStore";

export default function PdfToJPG() {
  const [file, setFile] = useState(null);
  const [selectedPages, setSelectedPages] = useState([]);
  const [convertMode, setConvertMode] = useState("all"); // "all" | "selected"
  const [format, setFormat] = useState("jpg");
  const [quality, setQuality] = useState(92);
  const [scale, setScale] = useState(2);
  const router = useRouter();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setFile(acceptedFiles[0]);
        setSelectedPages([]);
      }
    },
    accept: { "application/pdf": [] },
    multiple: false,
  });

  const handleConvert = () => {
    if (!file) {
      alert("Upload a PDF first");
      return;
    }

    if (convertMode === "selected" && selectedPages.length === 0) {
      alert("Select at least one page");
      return;
    }

    setStoredFiles([file]);
    setPdfToJpgSettings({
      format,
      quality: quality / 100,
      scale,
      selectedPages: convertMode === "selected" ? selectedPages : [],
    });

    router.push("/pdf-to-jpg/processing");
  };

  const handleModeChange = (newMode) => {
    setConvertMode(newMode);
    setSelectedPages([]);
  };

  const removeFile = () => {
    setFile(null);
    setSelectedPages([]);
  };

  const qualityLabels = {
    30: "Low",
    60: "Medium",
    80: "Good",
    92: "High",
    100: "Maximum",
  };

  const getQualityLabel = (val) => {
    if (val <= 30) return "Low";
    if (val <= 60) return "Medium";
    if (val <= 80) return "Good";
    if (val <= 95) return "High";
    return "Maximum";
  };

  const scaleLabels = {
    1: "72 DPI — Small",
    2: "144 DPI — Medium",
    3: "216 DPI — Large",
    4: "288 DPI — HD",
  };

  return (
    <ToolLayout
      title="PDF to JPG"
      description="Convert PDF pages to high-quality JPG or PNG images."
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
          <div className="text-5xl mb-4">📄</div>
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
          {/* Settings */}
          <div className="mt-6 bg-white border rounded-lg p-5">
            <p className="text-sm font-medium text-gray-700 mb-4">Settings</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {/* Format */}
              <div>
                <label className="text-xs text-gray-500 block mb-2">
                  Format
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setFormat("jpg")}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium border-2 transition-all
                      ${
                        format === "jpg"
                          ? "border-blue-500 bg-blue-50 text-blue-700"
                          : "border-gray-200 hover:border-gray-400 text-gray-600"
                      }`}
                  >
                    JPG
                  </button>
                  <button
                    onClick={() => setFormat("png")}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium border-2 transition-all
                      ${
                        format === "png"
                          ? "border-blue-500 bg-blue-50 text-blue-700"
                          : "border-gray-200 hover:border-gray-400 text-gray-600"
                      }`}
                  >
                    PNG
                  </button>
                </div>
              </div>

              {/* Quality */}
              <div>
                <label className="text-xs text-gray-500 block mb-2">
                  Quality: {quality}% — {getQualityLabel(quality)}
                </label>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full"
                  disabled={format === "png"}
                />
                <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                  <span>Small file</span>
                  <span>Best quality</span>
                </div>
                {format === "png" && (
                  <p className="text-[10px] text-gray-400 mt-1">
                    PNG is always lossless
                  </p>
                )}
              </div>

              {/* Resolution */}
              <div>
                <label className="text-xs text-gray-500 block mb-2">
                  Resolution: {scaleLabels[scale]}
                </label>
                <input
                  type="range"
                  min="1"
                  max="4"
                  step="1"
                  value={scale}
                  onChange={(e) => setScale(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                  <span>72 DPI</span>
                  <span>288 DPI</span>
                </div>
              </div>
            </div>
          </div>

          {/* Convert mode */}
          <div className="mt-6 bg-white border rounded-lg p-4">
            <p className="text-sm font-medium text-gray-700 mb-3">
              Pages to Convert
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => handleModeChange("all")}
                className={`flex-1 p-3 rounded-lg border-2 text-sm font-medium transition-all
                  ${
                    convertMode === "all"
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 hover:border-gray-400 text-gray-600"
                  }`}
              >
                🖼️ All Pages
                <span className="block text-xs font-normal mt-1 text-gray-400">
                  Convert every page to an image
                </span>
              </button>

              <button
                onClick={() => handleModeChange("selected")}
                className={`flex-1 p-3 rounded-lg border-2 text-sm font-medium transition-all
                  ${
                    convertMode === "selected"
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 hover:border-gray-400 text-gray-600"
                  }`}
              >
                ✅ Selected Pages
                <span className="block text-xs font-normal mt-1 text-gray-400">
                  Pick which pages to convert
                </span>
              </button>
            </div>
          </div>

          {/* Page selector — only for selected mode */}
          {convertMode === "selected" && (
            <PageSelector
              file={file}
              mode="extract"
              selectedPages={selectedPages}
              setSelectedPages={setSelectedPages}
            />
          )}

          {/* Convert button */}
          <div className="mt-6 flex items-center gap-4">
            <button
              onClick={handleConvert}
              disabled={
                convertMode === "selected" && selectedPages.length === 0
              }
              className={`px-6 py-3 rounded-lg font-medium transition-colors
                ${
                  convertMode === "all" || selectedPages.length > 0
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-blue-600 text-white opacity-40 cursor-not-allowed"
                }`}
            >
              {convertMode === "all"
                ? `Convert All Pages to ${format.toUpperCase()}`
                : `Convert ${selectedPages.length} Page${selectedPages.length !== 1 ? "s" : ""} to ${format.toUpperCase()}`}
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
