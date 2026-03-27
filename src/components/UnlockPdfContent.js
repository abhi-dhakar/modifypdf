"use client";

import { useState } from "react";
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
  Shield,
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

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected && selected.type === "application/pdf") {
      setFile(selected);
      setError("");
      setStep(2);
    }
  };

  const handleUnlock = async () => {
    if (!file) return;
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
      // Dynamic imports to prevent SSR issues
      const [{ jsPDF }, pdfjs] = await Promise.all([
        import("jspdf"),
        import("pdfjs-dist/build/pdf"),
      ]);

      // Configure PDF.js worker
      pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

      // Optional: Ad delay
      await new Promise((resolve) => setTimeout(resolve, 3000));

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
      }, 400);
    } catch (err) {
      clearInterval(progressInterval);
      console.error("Unlock error:", err);
      if (
        err.name === "PasswordException" ||
        err.message?.includes("Password")
      ) {
        setError("Incorrect password. Please try again.");
      } else {
        setError("Could not unlock this file. It might be corrupt.");
      }
    } finally {
      setTimeout(() => {
        setIsProcessing(false);
      }, 400);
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
    <div className="max-w-5xl mx-auto pb-20">
      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">
          Unlock PDF
        </h1>
        <p className="text-gray-500 text-sm sm:text-base max-w-2xl">
          Remove password protection from PDF files online for free.
        </p>
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="relative border-2 border-dashed border-gray-300 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors px-6 py-14 sm:py-16 text-center group overflow-hidden">
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />

            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <UploadCloud size={30} strokeWidth={2.2} />
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1.5">
              Select PDF file
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              Drag and drop your PDF here, or click the button below
            </p>

            <div className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-lg shadow-emerald-600/20 transition-colors">
              <UploadCloud size={16} />
              Select PDF
            </div>

            <div className="mt-6 flex items-center justify-center gap-6 text-xs text-gray-400 flex-wrap">
              <span className="inline-flex items-center gap-1.5">
                <Shield size={14} /> Secure
              </span>
              <span>•</span>
              <span>No sign-up</span>
              <span>•</span>
              <span>Free to use</span>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-6 items-start">
          {/* Left card */}
          <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-lg">
            <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-100 rounded-xl p-3.5 mb-6">
              <div className="w-10 h-10 rounded-xl bg-white border border-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <FileIcon size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-gray-500 mb-0.5">
                  Selected file
                </p>
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {file?.name}
                </p>
              </div>
            </div>

            <div className="bg-yellow-50 text-yellow-800 p-3 rounded-xl text-xs mb-6 flex gap-2">
              <Unlock size={16} className="shrink-0" />
              <span>
                Note: You must know the current password to unlock it.
              </span>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Enter Current Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  className={`w-full border ${error ? "border-red-500" : "border-gray-300"
                    } rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all`}
                  placeholder="Password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-600 text-sm mb-4 animate-shake">
                <AlertCircle size={16} /> {error}
              </div>
            )}

            <div className="bg-blue-50 text-blue-700 p-3 rounded-xl text-xs mb-4 flex gap-2">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>
                The unlocked PDF will be recreated to remove protection. It may
                not keep selectable text in some files.
              </span>
            </div>

            <button
              onClick={handleUnlock}
              disabled={!password || isProcessing}
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-emerald-600/20 active:scale-[0.98] disabled:opacity-50 mt-2"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  Unlocking {progress}%
                </>
              ) : (
                <>
                  <Unlock size={18} />
                  Unlock PDF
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
                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-700 mb-1">
                        Processing your PDF...
                      </p>
                      <p className="text-xs text-gray-500">
                        Please wait while password protection is being removed.
                      </p>
                    </div>

                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden mb-4">
                      <div
                        className="bg-emerald-600 h-2 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <div className="bg-gray-50 border border-dashed border-gray-200 rounded-2xl p-10 text-center min-h-[260px] flex items-center justify-center">
                      <div>
                        <p className="text-xs text-gray-400 mb-2">Ad Space</p>
                        <p className="text-sm text-gray-500">
                          Your advertisement will appear here
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="bg-gray-50 border border-dashed border-gray-200 rounded-2xl p-10 text-center min-h-[320px] flex items-center justify-center">
                    <div>
                      <p className="text-xs text-gray-400 mb-2">Ad Space</p>
                      <p className="text-sm text-gray-500">
                        Ad is here
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div className="max-w-md mx-auto bg-white border border-gray-200 rounded-3xl p-8 sm:p-10 text-center shadow-lg">
          <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center shadow-inner">
            <Check size={38} strokeWidth={2.5} />
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Unlocked Successfully!
          </h2>
          <p className="text-sm text-gray-500 mb-8">
            Your PDF has been unlocked and recreated as a standard file for
            maximum compatibility.
          </p>

          <button
            onClick={handleDownload}
            className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-200 mb-3 transition-colors active:scale-[0.98]"
          >
            <Download size={18} />
            Download Unlocked PDF
          </button>

          <button
            onClick={reset}
            className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 font-medium transition-colors"
          >
            <ArrowLeft size={16} />
            Unlock Another File
          </button>
        </div>
      )}
    </div>
  );
}
