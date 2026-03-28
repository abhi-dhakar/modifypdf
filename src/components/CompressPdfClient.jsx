"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import { setStoredFiles, setCompressSettings } from "@/lib/fileStore";

export default function CompressPdfClient() {
  const [file, setFile] = useState(null);
  const [mode, setMode] = useState("preset");
  const [level, setLevel] = useState("medium");
  const [targetSize, setTargetSize] = useState("");
  const [targetUnit, setTargetUnit] = useState("MB");
  const router = useRouter();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) setFile(acceptedFiles[0]);
    },
    accept: { "application/pdf": [] },
    multiple: false,
  });

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const getTargetBytes = () => {
    const val = parseFloat(targetSize);
    if (isNaN(val) || val <= 0) return 0;
    if (targetUnit === "KB") return val * 1024;
    return val * 1024 * 1024;
  };

  const handleCompress = () => {
    if (!file) {
      alert("Upload a PDF first");
      return;
    }
    if (mode === "target") {
      const bytes = getTargetBytes();
      if (bytes <= 0) {
        alert("Enter a valid target size");
        return;
      }
      if (bytes >= file.size) {
        alert("Target size must be smaller than the original file");
        return;
      }
    }
    setStoredFiles([file]);
    setCompressSettings({
      mode,
      level,
      targetSizeBytes: mode === "target" ? getTargetBytes() : null,
      originalSize: file.size,
    });
    router.push("/compress-pdf/processing");
  };

  const removeFile = () => {
    setFile(null);
    setTargetSize("");
  };

  const presets = [
    {
      key: "minimal",
      label: "Minimal",
      desc: "Slight compression, best quality",
      icon: "🟢",
      reduction: "~10-20%",
    },
    {
      key: "high",
      label: "Recommended",
      desc: "Good balance of size and quality",
      icon: "🔵",
      reduction: "~30-50%",
    },
    {
      key: "medium",
      label: "Strong",
      desc: "Smaller file, decent quality",
      icon: "🟡",
      reduction: "~50-70%",
    },
    {
      key: "low",
      label: "Maximum",
      desc: "Smallest file, lower quality",
      icon: "🔴",
      reduction: "~70-90%",
    },
  ];

  const targetBytes = getTargetBytes();
  const isTargetValid =
    mode === "target" && targetBytes > 0 && file && targetBytes < file.size;
  const reductionPercent =
    file && isTargetValid
      ? Math.round(((file.size - targetBytes) / file.size) * 100)
      : 0;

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
          <div className="text-4xl sm:text-5xl mb-4">📦</div>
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
        <div className="bg-white border rounded-lg p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-50 rounded-lg flex items-center justify-center shrink-0">
                <span className="text-xl sm:text-2xl">📄</span>
              </div>
              <div className="min-w-0">
                <p className="font-medium text-sm sm:text-base truncate">
                  {file.name}
                </p>
                <p className="text-xs sm:text-sm text-gray-400">
                  Current size:{" "}
                  <span className="font-semibold text-gray-700">
                    {formatSize(file.size)}
                  </span>
                </p>
              </div>
            </div>
            <button
              onClick={removeFile}
              className="text-red-500 hover:text-red-700 text-sm underline shrink-0 touch-manipulation"
            >
              Remove
            </button>
          </div>
        </div>
      )}

      {file && (
        <>
          {/* Mode selector */}
          <div className="mt-6 bg-white border rounded-lg p-4 sm:p-5">
            <p className="text-sm font-medium text-gray-700 mb-4">
              Compression Mode
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setMode("preset")}
                className={`flex-1 p-3 sm:p-4 rounded-lg border-2 text-sm font-medium transition-all text-left touch-manipulation
                  ${
                    mode === "preset"
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 hover:border-gray-400 text-gray-600"
                  }`}
              >
                ⚡ Preset Compression
                <span className="block text-xs font-normal mt-1 text-gray-400">
                  Choose a compression level
                </span>
              </button>
              <button
                onClick={() => setMode("target")}
                className={`flex-1 p-3 sm:p-4 rounded-lg border-2 text-sm font-medium transition-all text-left touch-manipulation
                  ${
                    mode === "target"
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 hover:border-gray-400 text-gray-600"
                  }`}
              >
                🎯 Target File Size
                <span className="block text-xs font-normal mt-1 text-gray-400">
                  Set your desired output size
                </span>
              </button>
            </div>
          </div>

          {/* Preset options */}
          {mode === "preset" && (
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {presets.map((preset) => (
                <button
                  key={preset.key}
                  onClick={() => setLevel(preset.key)}
                  className={`p-3 sm:p-4 rounded-lg border-2 text-left transition-all touch-manipulation
                    ${
                      level === preset.key
                        ? "border-blue-500 bg-blue-50 shadow-md"
                        : "border-gray-200 bg-white hover:border-gray-400"
                    }`}
                >
                  <span className="text-xl sm:text-2xl">{preset.icon}</span>
                  <p className="font-medium text-xs sm:text-sm mt-1 sm:mt-2">
                    {preset.label}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5 sm:mt-1 hidden sm:block">
                    {preset.desc}
                  </p>
                  <p className="text-xs font-medium text-blue-600 mt-1 sm:mt-2">
                    {preset.reduction} smaller
                  </p>
                </button>
              ))}
            </div>
          )}

          {/* Target size input */}
          {mode === "target" && (
            <div className="mt-4 bg-white border rounded-lg p-4 sm:p-5">
              <p className="text-sm font-medium text-gray-700 mb-3">
                What size do you want the output PDF?
              </p>
              <div className="flex gap-2 sm:gap-3 items-end">
                <div className="flex-1">
                  <label className="text-xs text-gray-500 block mb-1">
                    Target Size
                  </label>
                  <input
                    type="number"
                    value={targetSize}
                    onChange={(e) => setTargetSize(e.target.value)}
                    placeholder={targetUnit === "MB" ? "e.g. 2.5" : "e.g. 500"}
                    min="0"
                    step="0.1"
                    className="w-full border rounded-lg px-3 sm:px-4 py-2.5 sm:py-3
                               text-base sm:text-lg font-medium
                               focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 block mb-1">
                    Unit
                  </label>
                  <select
                    value={targetUnit}
                    onChange={(e) => setTargetUnit(e.target.value)}
                    className="border rounded-lg px-3 sm:px-4 py-2.5 sm:py-3
                               text-base sm:text-lg font-medium
                               focus:outline-none focus:ring-2 focus:ring-blue-400"
                  >
                    <option value="MB">MB</option>
                    <option value="KB">KB</option>
                  </select>
                </div>
              </div>

              {/* Size comparison bar */}
              {isTargetValid && (
                <div className="mt-4 sm:mt-5">
                  <div className="flex justify-between text-xs text-gray-500 mb-2">
                    <span>Original: {formatSize(file.size)}</span>
                    <span>Target: {formatSize(targetBytes)}</span>
                  </div>
                  <div className="relative w-full bg-gray-200 rounded-full h-5 sm:h-6 overflow-hidden">
                    <div className="absolute inset-0 bg-red-200 rounded-full" />
                    <div
                      className="absolute inset-y-0 left-0 bg-green-500 rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max(5, (targetBytes / file.size) * 100)}%`,
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-bold text-white drop-shadow">
                        {reductionPercent}% reduction
                      </span>
                    </div>
                  </div>

                  {/* Quick preset buttons */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    <p className="text-xs text-gray-500 w-full mb-1">
                      Quick targets:
                    </p>
                    {[
                      { label: "50%", multiplier: 0.5 },
                      { label: "25%", multiplier: 0.25 },
                      { label: "10%", multiplier: 0.1 },
                      { label: "5 MB", bytes: 5 * 1024 * 1024 },
                      { label: "2 MB", bytes: 2 * 1024 * 1024 },
                      { label: "1 MB", bytes: 1 * 1024 * 1024 },
                      { label: "500 KB", bytes: 500 * 1024 },
                      { label: "200 KB", bytes: 200 * 1024 },
                    ]
                      .filter((opt) => {
                        const size = opt.bytes || file.size * opt.multiplier;
                        return size < file.size && size > 0;
                      })
                      .map((opt) => {
                        const size = opt.bytes || file.size * opt.multiplier;
                        return (
                          <button
                            key={opt.label}
                            onClick={() => {
                              if (size >= 1024 * 1024) {
                                setTargetUnit("MB");
                                setTargetSize(
                                  (size / (1024 * 1024)).toFixed(1),
                                );
                              } else {
                                setTargetUnit("KB");
                                setTargetSize(
                                  Math.round(size / 1024).toString(),
                                );
                              }
                            }}
                            className="px-2.5 sm:px-3 py-1.5 bg-gray-100 hover:bg-blue-50
                                       hover:text-blue-600 rounded-full text-xs font-medium
                                       text-gray-600 transition-colors border hover:border-blue-300
                                       touch-manipulation"
                          >
                            {opt.label}
                            {opt.multiplier ? ` (${formatSize(size)})` : ""}
                          </button>
                        );
                      })}
                  </div>

                  {reductionPercent > 80 && (
                    <div className="mt-3 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                      <p className="text-xs text-yellow-700">
                        ⚠️ Compressing by more than 80% may significantly reduce
                        quality. Text may become blurry.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {mode === "target" && targetSize && !isTargetValid && (
                <div className="mt-3 bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-xs text-red-600">
                    {targetBytes >= file.size
                      ? "Target size must be smaller than the original file."
                      : "Please enter a valid size."}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Compress button */}
          <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              onClick={handleCompress}
              disabled={mode === "target" && !isTargetValid}
              className={`px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium transition-colors touch-manipulation
                ${
                  mode === "preset" || isTargetValid
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-blue-600 text-white opacity-40 cursor-not-allowed"
                }`}
            >
              {mode === "preset"
                ? "Compress PDF"
                : `Compress to ${targetSize} ${targetUnit}`}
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
