// src/components/CompressPdfClient.jsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import { setStoredFiles, setCompressSettings } from "@/lib/fileStore";
import { UploadCloud, File as FileIcon, Zap, Target } from "lucide-react";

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
      desc: "Best quality",
      icon: "🟢",
      reduction: "~10-20%",
    },
    {
      key: "high",
      label: "Recommended",
      desc: "Good balance",
      icon: "🔵",
      reduction: "~30-50%",
    },
    {
      key: "medium",
      label: "Strong",
      desc: "Decent quality",
      icon: "🟡",
      reduction: "~50-70%",
    },
    {
      key: "low",
      label: "Maximum",
      desc: "Smallest file",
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
    <div className="text-left w-full">
      {/* Upload area */}
      {!file ? (
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-2xl cursor-pointer
            p-10 sm:p-16 lg:p-20 text-center flex flex-col items-center justify-center
            transition-colors duration-200 min-h-[250px]
            ${
              isDragActive
                ? "border-[#F5C857] bg-[#F5C857]/10"
                : "border-gray-300 bg-gray-50 hover:bg-gray-100"
            }
          `}
        >
          <input {...getInputProps()} />
          <div className="w-16 h-16 bg-white border border-gray-200 text-[#F5C857] rounded-2xl flex items-center justify-center mb-4 shadow-sm">
            <UploadCloud size={30} strokeWidth={2} />
          </div>
          <p className="font-bold text-lg sm:text-xl text-gray-900 mb-2">
            Drag & drop a PDF file here
          </p>
          <p className="text-gray-500 text-sm sm:text-base">
            or click to select file
          </p>
          <button className="mt-6 bg-[#F5C857] text-black px-8 py-3 rounded-xl text-sm font-semibold shadow-md pointer-events-none min-h-[48px]">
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
                  Current size:{" "}
                  <span className="font-bold text-gray-800">
                    {formatSize(file.size)}
                  </span>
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
          {/* Mode selector */}
          <div className="mt-6 bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
            <p className="text-base font-bold text-gray-900 mb-4">
              Compression Mode
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              {/* ✅ FIXED: Touch Targets min-h-[60px] */}
              <button
                onClick={() => setMode("preset")}
                className={`flex-1 p-4 rounded-xl border-2 text-left transition-all touch-manipulation min-h-[60px]
                  ${
                    mode === "preset"
                      ? "border-[#F5C857] bg-[#F5C857]/10"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
              >
                <div className="flex items-center gap-2 font-bold text-base mb-1 text-gray-900">
                  <Zap
                    size={18}
                    className={
                      mode === "preset" ? "text-[#F5C857]" : "text-gray-500"
                    }
                  />
                  Preset Levels
                </div>
                <span className="block text-sm text-gray-500">
                  Choose from recommended options
                </span>
              </button>
              <button
                onClick={() => setMode("target")}
                className={`flex-1 p-4 rounded-xl border-2 text-left transition-all touch-manipulation min-h-[60px]
                  ${
                    mode === "target"
                      ? "border-[#F5C857] bg-[#F5C857]/10"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
              >
                <div className="flex items-center gap-2 font-bold text-base mb-1 text-gray-900">
                  <Target
                    size={18}
                    className={
                      mode === "target" ? "text-[#F5C857]" : "text-gray-500"
                    }
                  />
                  Target Size
                </div>
                <span className="block text-sm text-gray-500">
                  Set an exact output size limit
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
                  className={`p-4 rounded-xl border-2 text-center transition-all touch-manipulation min-h-[100px]
                    ${
                      level === preset.key
                        ? "border-[#F5C857] bg-[#F5C857]/10 shadow-inner"
                        : "border-gray-200 bg-white hover:border-gray-300 shadow-sm"
                    }`}
                >
                  <span className="text-2xl block mb-2">{preset.icon}</span>
                  <p className="font-bold text-gray-900 text-sm mb-1">
                    {preset.label}
                  </p>
                  <p className="text-xs font-bold text-black bg-white inline-block px-2 py-0.5 rounded-full border border-[#F5C857]/30">
                    {preset.reduction}
                  </p>
                </button>
              ))}
            </div>
          )}

          {/* Target size input */}
          {mode === "target" && (
            <div className="mt-4 bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
              <p className="text-base font-bold text-gray-900 mb-4">
                What size do you want the output PDF?
              </p>
              <div className="flex gap-3 items-end">
                <div className="flex-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">
                    Target Size
                  </label>
                  {/* ✅ FIXED: Font size text-base prevents iOS Auto Zoom */}
                  <input
                    type="number"
                    value={targetSize}
                    onChange={(e) => setTargetSize(e.target.value)}
                    placeholder={targetUnit === "MB" ? "e.g. 2.5" : "e.g. 500"}
                    min="0"
                    step="0.1"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 min-h-[48px]
                               text-base font-bold text-gray-900
                               focus:outline-none focus:ring-2 focus:ring-[#F5C857] focus:border-[#F5C857]"
                  />
                </div>
                <div className="w-[100px] shrink-0">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">
                    Unit
                  </label>
                  {/* ✅ FIXED: Font size text-base prevents iOS Auto Zoom */}
                  <select
                    value={targetUnit}
                    onChange={(e) => setTargetUnit(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 min-h-[48px]
                               text-base font-bold text-gray-900 bg-white
                               focus:outline-none focus:ring-2 focus:ring-[#F5C857] focus:border-[#F5C857]"
                  >
                    <option value="MB">MB</option>
                    <option value="KB">KB</option>
                  </select>
                </div>
              </div>

              {/* Size comparison bar */}
              {isTargetValid && (
                <div className="mt-6">
                  <div className="flex justify-between text-sm font-bold text-gray-600 mb-2">
                    <span>Original: {formatSize(file.size)}</span>
                    <span className="text-[#F5C857]">
                      Target: {formatSize(targetBytes)}
                    </span>
                  </div>
                  <div className="relative w-full bg-gray-200 rounded-full h-6 overflow-hidden shadow-inner">
                    <div className="absolute inset-0 bg-red-200 rounded-full opacity-50" />
                    <div
                      className="absolute inset-y-0 left-0 bg-[#F5C857] rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max(5, (targetBytes / file.size) * 100)}%`,
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-bold text-black drop-shadow-md">
                        {reductionPercent}% reduction
                      </span>
                    </div>
                  </div>

                  {/* Quick preset buttons */}
                  <div className="mt-5">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                      Quick targets:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { label: "50%", multiplier: 0.5 },
                        { label: "25%", multiplier: 0.25 },
                        { label: "10%", multiplier: 0.1 },
                        { label: "5 MB", bytes: 5 * 1024 * 1024 },
                        { label: "2 MB", bytes: 2 * 1024 * 1024 },
                        { label: "1 MB", bytes: 1 * 1024 * 1024 },
                        { label: "500 KB", bytes: 500 * 1024 },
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
                              // ✅ FIXED: Better touch target min-h-[44px]
                              className="px-4 py-2 min-h-[44px] bg-gray-50 hover:bg-[#F5C857]
                                         hover:text-[#F5C857] rounded-xl text-sm font-bold
                                         text-gray-700 transition-colors border border-gray-200 hover:border-[#F5C857]
                                         touch-manipulation"
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                    </div>
                  </div>

                  {reductionPercent > 80 && (
                    <div className="mt-4 bg-orange-50 border border-orange-200 rounded-xl p-4">
                      <p className="text-sm font-medium text-orange-800">
                        ⚠️ Compressing by more than 80% may reduce quality
                        significantly. Text may become blurry.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {mode === "target" && targetSize && !isTargetValid && (
                <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-4">
                  <p className="text-sm font-medium text-red-700">
                    {targetBytes >= file.size
                      ? "Target size must be smaller than the original file."
                      : "Please enter a valid size."}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Compress button */}
          <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
            {/* ✅ FIXED: Big touch target min-h-[54px] */}
            <button
              onClick={handleCompress}
              disabled={mode === "target" && !isTargetValid}
              className={`w-full sm:w-auto px-8 py-4 min-h-[54px] rounded-xl font-bold text-base transition-all touch-manipulation shadow-md
                ${
                  mode === "preset" || isTargetValid
                    ? "bg-[#F5C857] text-black hover:bg-[#E5B847] active:scale-[0.98]"
                    : "bg-[#CCCCCC] text-white cursor-not-allowed"
                }`}
            >
              {mode === "preset"
                ? "Compress PDF Now"
                : `Compress to ${targetSize} ${targetUnit}`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
