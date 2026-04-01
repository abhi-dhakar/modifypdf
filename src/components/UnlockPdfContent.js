// src/components/UnlockPdfContent.js
"use client";

import { useState } from "react";
import { useDropzone } from "react-dropzone";
import {
  UploadCloud,
  File as FileIcon,
  Download,
  Loader2,
  Unlock,
  Eye,
  EyeOff,
  Check,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";

export default function UnlockPdfContent() {
  const [step, setStep] = useState(1);
  const [file, setFile] = useState(null);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [progress, setProgress] = useState(0);

  // ✅ FIXED: Better mobile drag-and-drop support using react-dropzone
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      const selected = acceptedFiles[0];
      if (selected && selected.type === "application/pdf") {
        setFile(selected);
        setError("");
        setStep(2);
      } else {
        setError("Please select a valid PDF file");
      }
    },
    accept: { "application/pdf": [".pdf"] },
    multiple: false,
  });

  const handleUnlock = async () => {
    if (!file || !password) return;

    // ✅ FIXED: Added loading state logic explicitly
    setIsProcessing(true);
    setError("");
    setProgress(0);

    let fakeProgress = 0;
    const progressInterval = setInterval(() => {
      fakeProgress += Math.random() * 8;
      if (fakeProgress >= 92) fakeProgress = 92;
      setProgress(Math.floor(fakeProgress));
    }, 250);

    try {
      const [{ jsPDF }, pdfjs] = await Promise.all([
        import("jspdf"),
        import("pdfjs-dist/build/pdf"),
      ]);

      pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

      const arrayBuffer = await file.arrayBuffer();

      const loadingTask = pdfjs.getDocument({
        data: arrayBuffer,
        password,
      });

      const pdf = await loadingTask.promise;
      const totalPages = pdf.numPages;

      const newPdf = new jsPDF();

      for (let i = 1; i <= totalPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2 });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({ canvasContext: context, viewport }).promise;

        const imgData = canvas.toDataURL("image/png");

        const pageWidth = newPdf.internal.pageSize.getWidth();
        const pageHeight = newPdf.internal.pageSize.getHeight();

        const imgWidth = pageWidth;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        if (i > 1) newPdf.addPage();
        newPdf.addImage(
          imgData,
          "PNG",
          0,
          0,
          imgWidth,
          Math.min(imgHeight, pageHeight),
        );
      }

      clearInterval(progressInterval);
      setProgress(100);

      const blob = newPdf.output("blob");
      const url = URL.createObjectURL(blob);

      setTimeout(() => {
        setDownloadUrl(url);
        setStep(3);
      }, 500);
    } catch (err) {
      clearInterval(progressInterval);
      console.error("Unlock error:", err);
      if (
        err.name === "PasswordException" ||
        err.message?.includes("Password")
      ) {
        setError("Incorrect password. Please try again.");
      } else {
        setError(
          "Could not unlock this file. Please make sure the file is valid.",
        );
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!downloadUrl) return;
    const a = document.createElement("a");
    a.href = downloadUrl;
    a.download = `unlocked_${file.name}`;
    a.click();
  };

  const reset = () => {
    setStep(1);
    setFile(null);
    setPassword("");
    setDownloadUrl(null);
    setError("");
    setProgress(0);
  };

  return (
    <div className="w-full text-left">
      {/* STEP 1 - Upload Area */}
      {step === 1 && (
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-2xl cursor-pointer
            p-10 sm:p-16 lg:p-20 text-center flex flex-col items-center justify-center
            transition-colors duration-200 min-h-[300px]
            ${
              isDragActive
                ? "border-[#16a34a] bg-emerald-50"
                : "border-gray-300 bg-gray-50 hover:bg-gray-100"
            }
          `}
        >
          <input {...getInputProps()} aria-label="Upload protected PDF file" />

          <div className="w-20 h-20 bg-white border border-gray-200 text-[#16a34a] rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-105 transition-transform duration-300">
            <Unlock size={36} strokeWidth={2} />
          </div>

          <h3 className="font-bold text-xl sm:text-2xl text-gray-900 mb-2">
            Select protected PDF
          </h3>
          <p className="text-gray-500 text-base mb-6">
            Drag and drop your PDF here, or click to browse
          </p>

          <button className="bg-[#16a34a] hover:bg-[#16a34a]/90 text-white px-8 py-3 rounded-xl text-base font-bold shadow-md pointer-events-none min-h-[54px] flex items-center gap-2">
            <UploadCloud size={20} /> Select PDF
          </button>

          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl text-sm font-medium text-red-700 flex items-center justify-center gap-2">
              <AlertCircle size={18} /> {error}
            </div>
          )}
        </div>
      )}

      {/* STEP 2 - Password Entry */}
      {step === 2 && (
        <div className="animate-in fade-in zoom-in-95 duration-400 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-6 items-start">
          {/* Left card */}
          <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between gap-4 bg-emerald-50 border border-emerald-100 rounded-2xl p-4 sm:p-5 mb-6">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 bg-white border border-emerald-200 text-[#16a34a] rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                  <FileIcon size={24} />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-gray-900 text-base truncate">
                    {file?.name}
                  </p>
                  <p className="text-sm text-gray-500">Protected PDF</p>
                </div>
              </div>
              <button
                onClick={reset}
                className="text-emerald-600 hover:text-emerald-800 bg-white hover:bg-emerald-100 px-4 py-2 rounded-xl text-sm font-bold border border-emerald-200 transition-colors touch-manipulation min-h-[44px]"
              >
                Change
              </button>
            </div>

            <div className="bg-yellow-50 text-yellow-800 p-4 rounded-xl text-sm font-medium mb-6 flex gap-3 items-start border border-yellow-200">
              <Unlock size={20} className="shrink-0 text-yellow-600 mt-0.5" />
              <span>
                You must know the current password to unlock this document. We
                cannot recover forgotten passwords.
              </span>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-800 mb-2">
                Enter Current Password
              </label>
              <div className="relative">
                {/* ✅ FIXED: text-base prevents iOS Auto-zoom */}
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  className={`w-full border ${error ? "border-red-500 bg-red-50" : "border-gray-300"} rounded-xl px-4 py-3 text-base font-medium text-gray-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all min-h-[54px] shadow-sm`}
                  placeholder="Enter the document password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors p-1"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {error && (
                <div className="flex items-center gap-1.5 text-red-600 text-sm font-bold mt-2 animate-in slide-in-from-top-1">
                  <AlertCircle size={16} /> {error}
                </div>
              )}
            </div>

            {/* ✅ FIXED: Button touch target and robust loading state */}
            <button
              onClick={handleUnlock}
              disabled={!password || isProcessing}
              className={`w-full text-white py-4 rounded-xl flex justify-center items-center gap-2 font-bold text-lg transition-all shadow-lg active:scale-[0.98] min-h-[60px] touch-manipulation mt-2
                ${
                  !password || isProcessing
                    ? "bg-gray-300 cursor-not-allowed shadow-none"
                    : "bg-[#16a34a] hover:bg-[#16a34a]/90 shadow-[#16a34a]/30"
                }`}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="animate-spin" size={22} />
                  Unlocking PDF... {progress}%
                </>
              ) : (
                <>
                  <Unlock size={22} />
                  Unlock PDF Now
                </>
              )}
            </button>
          </div>

          {/* Right ad card */}
          <div className="lg:sticky lg:top-6">
            <div className="bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  Sponsored
                </span>
              </div>

              <div className="p-5">
                {isProcessing ? (
                  <>
                    <div className="mb-4 text-left">
                      <p className="text-sm font-bold text-gray-900 mb-1">
                        Unlocking your PDF...
                      </p>
                      <p className="text-xs text-gray-500">
                        Please wait while protection is being removed.
                      </p>
                    </div>

                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden mb-4">
                      <div
                        className="bg-emerald-600 h-full rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <div className="bg-gray-50 border border-dashed border-gray-200 rounded-2xl p-10 text-center min-h-[260px] flex items-center justify-center">
                      <div>
                        <p className="text-xs text-gray-400 mb-2 font-bold uppercase tracking-wider">
                          Ad Space
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="bg-gray-50 border border-dashed border-gray-200 rounded-2xl p-10 text-center min-h-[320px] flex items-center justify-center">
                    <div>
                      <p className="text-xs text-gray-400 mb-2 font-bold uppercase tracking-wider">
                        Ad Space
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3 - Success */}
      {step === 3 && (
        <div className="max-w-md mx-auto text-center animate-in zoom-in-95 duration-500">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center shadow-inner border border-emerald-100">
            <Check size={48} strokeWidth={3} />
          </div>

          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">
            Unlocked Successfully!
          </h2>
          <p className="text-base text-gray-600 mb-8">
            Your PDF has been decrypted. It is now a standard file with no
            restrictions.
          </p>

          <button
            onClick={handleDownload}
            className="w-full bg-[#16a34a] hover:bg-[#16a34a]/90 text-white py-4 rounded-xl mb-4 flex justify-center items-center gap-2 font-bold text-lg shadow-lg shadow-[#16a34a]/30 transition-all active:scale-[0.98] min-h-[60px] touch-manipulation"
          >
            <Download size={22} />
            Download Unlocked PDF
          </button>

          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 w-full text-gray-500 hover:text-gray-800 bg-gray-50 hover:bg-gray-100 py-3 rounded-xl font-bold transition-colors min-h-[54px] touch-manipulation border border-gray-200"
          >
            <ArrowLeft size={18} />
            Unlock another PDF
          </button>
        </div>
      )}
    </div>
  );
}
