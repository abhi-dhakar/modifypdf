"use client";

import { useState, useRef, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useSidebar } from "@/components/SidebarContext";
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
  X,
} from "lucide-react";

export default function UnlockPdfContent() {
  const [step, setStep] = useState(1);
  const [file, setFile] = useState(null);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(0);

  const downloadUrlRef = useRef(null);
  const [downloadUrl, setDownloadUrl] = useState(null);

  const { isCollapsed } = useSidebar();

  // ---------------------------------------------------------------------------
  // Derived
  // ---------------------------------------------------------------------------
  const canUnlock = Boolean(file) && Boolean(password) && !isProcessing;

  // ---------------------------------------------------------------------------
  // Dropzone
  // ---------------------------------------------------------------------------
  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    setError(null);
    if (rejectedFiles.length > 0 || !acceptedFiles[0]) {
      setError("Please select a valid PDF file.");
      return;
    }
    setFile(acceptedFiles[0]);
    setError(null);
    setStep(2);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    multiple: false,
  });

  // ---------------------------------------------------------------------------
  // Unlock
  // ---------------------------------------------------------------------------
  const handleUnlock = useCallback(async () => {
    if (!canUnlock) return;

    setIsProcessing(true);
    setError(null);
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

      pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data: arrayBuffer, password })
        .promise;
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
        const imgWidth = pageWidth;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        if (i > 1) newPdf.addPage();
        newPdf.addImage(
          imgData,
          "PNG",
          0,
          0,
          imgWidth,
          Math.min(imgHeight, newPdf.internal.pageSize.getHeight()),
        );
      }

      clearInterval(progressInterval);
      setProgress(100);

      const blob = newPdf.output("blob");
      const url = URL.createObjectURL(blob);

      downloadUrlRef.current = url;

      setTimeout(() => {
        setDownloadUrl(url);
        setStep(3);
      }, 500);
    } catch (err) {
      clearInterval(progressInterval);

      if (process.env.NODE_ENV === "development") {
        console.warn("[UnlockPDF] Failed:", err);
      }

      if (
        err.name === "PasswordException" ||
        err.message?.includes("Password")
      ) {
        setError("Incorrect password. Please try again.");
      } else {
        setError(
          "Could not unlock this file. Please ensure it is a valid PDF.",
        );
      }
    } finally {
      setIsProcessing(false);
    }
  }, [canUnlock, file, password]);

  // ---------------------------------------------------------------------------
  // Download
  // ---------------------------------------------------------------------------
  const handleDownload = useCallback(() => {
    const url = downloadUrlRef.current || downloadUrl;
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.download = `unlocked_${file?.name ?? "document.pdf"}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }, [downloadUrl, file]);

  // ---------------------------------------------------------------------------
  // Reset
  // ---------------------------------------------------------------------------
  const reset = useCallback(() => {
    if (downloadUrlRef.current) {
      URL.revokeObjectURL(downloadUrlRef.current);
      downloadUrlRef.current = null;
    }
    setStep(1);
    setFile(null);
    setPassword("");
    setDownloadUrl(null);
    setError(null);
    setProgress(0);
  }, []);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
    <div className="w-full text-left">
      {/* ── FIXED TOP NAVBAR (step 2 only) ───────────────────────────── */}
      {step === 2 && file && (
        <>
          <div
            className={`
              fixed right-0 z-40
              bg-white/95 backdrop-blur-md
              border-b border-gray-200 shadow-sm
              flex items-center
              px-3 sm:px-5
              transition-[left] duration-300 ease-in-out
              top-[60px] left-0
              md:top-0
              ${isCollapsed ? "md:left-[80px]" : "md:left-[220px]"}
            `}
          >
            <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 py-2">
              {/* Left: file info */}
              <div className="flex items-center gap-2 min-w-0">
                <div
                  className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Unlock size={12} className="text-emerald-600" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-gray-700 truncate">
                  {file.name}
                </span>
              </div>

              {/* Right: unlock button + close */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleUnlock}
                  disabled={!canUnlock}
                  className={`
                    flex items-center gap-1.5
                    px-3 py-1.5 sm:px-4 sm:py-2 min-h-[34px] rounded-lg
                    font-bold text-xs sm:text-sm text-white
                    transition-all shadow-sm
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400
                    ${
                      !password
                        ? "bg-gray-300 cursor-not-allowed"
                        : isProcessing
                          ? "bg-emerald-300 cursor-wait"
                          : "bg-[#16a34a] hover:bg-emerald-700 active:scale-[0.98]"
                    }
                  `}
                  title={!password ? "Enter the password first" : undefined}
                >
                  {isProcessing ? (
                    <Loader2
                      size={13}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Unlock size={13} aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {isProcessing ? `Unlocking… ${progress}%` : "Unlock PDF"}
                  </span>
                  <span className="sm:hidden">
                    {isProcessing ? `${progress}%` : "Unlock"}
                  </span>
                </button>

                <button
                  onClick={reset}
                  className="
                    text-gray-400 hover:text-red-500
                    transition-colors min-h-[34px] px-1.5
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 rounded
                  "
                  aria-label="Remove file and start over"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Spacer */}
          <div className="h-[50px]" aria-hidden="true" />
        </>
      )}

      {/* ── STEP 1: Upload ───────────────────────────────────────────── */}
      {step === 1 && (
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-2xl cursor-pointer
            p-10 sm:p-16 lg:p-20
            text-center flex flex-col items-center justify-center
            transition-colors duration-200 min-h-[300px]
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400
            ${
              isDragActive
                ? "border-[#16a34a] bg-emerald-50"
                : "border-gray-300 bg-gray-50 hover:border-gray-400 hover:bg-gray-100"
            }
          `}
        >
          <input {...getInputProps()} aria-label="Upload protected PDF file" />

          <div
            className="w-20 h-20 bg-white border border-gray-200 text-[#16a34a] rounded-full flex items-center justify-center mb-6 shadow-sm"
            aria-hidden="true"
          >
            <Unlock size={36} strokeWidth={2} />
          </div>

          <h3 className="font-bold text-xl sm:text-2xl text-gray-900 mb-2">
            Select protected PDF
          </h3>
          <p className="text-gray-500 text-base mb-6">
            Drag and drop your PDF here, or click to browse
          </p>

          <button
            type="button"
            className="
              bg-[#16a34a] text-white px-8 py-3 rounded-xl text-base
              font-bold shadow-md min-h-[54px] flex items-center gap-2
              pointer-events-none select-none
            "
            aria-hidden="true"
            tabIndex={-1}
          >
            <UploadCloud size={20} />
            Select PDF
          </button>

          {error && (
            <div
              role="alert"
              className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl text-sm font-medium text-red-700 flex items-center justify-center gap-2"
            >
              <AlertCircle size={18} aria-hidden="true" /> {error}
            </div>
          )}
        </div>
      )}

      {/* ── STEP 2: Password Entry ───────────────────────────────────── */}
      {step === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-6 items-start">
          {/* Left: form */}
          <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            {/* File info */}
            <div className="flex items-center gap-4 bg-emerald-50 border border-emerald-100 rounded-2xl p-4 sm:p-5 mb-6">
              <div
                className="w-12 h-12 bg-white border border-emerald-200 text-[#16a34a] rounded-xl flex items-center justify-center shrink-0 shadow-sm"
                aria-hidden="true"
              >
                <FileIcon size={24} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-gray-900 text-base truncate">
                  {file?.name}
                </p>
                <p className="text-sm text-gray-500">Protected PDF</p>
              </div>
            </div>

            {/* Warning */}
            <div className="bg-yellow-50 text-yellow-800 p-4 rounded-xl text-sm font-medium mb-6 flex gap-3 items-start border border-yellow-200">
              <Unlock
                size={18}
                className="shrink-0 text-yellow-600 mt-0.5"
                aria-hidden="true"
              />
              <span>
                You must know the current password to unlock this document. We
                cannot recover forgotten passwords.
              </span>
            </div>

            {/* Password input */}
            <div className="mb-6">
              <label
                htmlFor="unlock-password"
                className="block text-sm font-bold text-gray-800 mb-2"
              >
                Enter Current Password
              </label>
              <div className="relative">
                <input
                  id="unlock-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Enter the document password"
                  className={`
                    w-full border rounded-xl px-4 py-3
                    min-h-[54px] text-base font-medium text-gray-900
                    focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500
                    outline-none transition-all shadow-sm pr-12
                    ${error ? "border-red-400 bg-red-50" : "border-gray-300"}
                  `}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 p-1"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={20} aria-hidden="true" />
                  ) : (
                    <Eye size={20} aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-1.5 text-red-600 text-sm font-bold mt-2"
                >
                  <AlertCircle size={15} aria-hidden="true" /> {error}
                </div>
              )}
            </div>

            {/* Progress bar during processing */}
            {isProcessing && (
              <div className="mb-6">
                <div
                  role="progressbar"
                  aria-valuenow={progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Unlock progress"
                  className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden"
                >
                  <div
                    className="bg-[#16a34a] h-full rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1 text-right">
                  {progress}%
                </p>
              </div>
            )}

            {/* Unlock button — in-card version */}
            <button
              onClick={handleUnlock}
              disabled={!canUnlock}
              className={`
                w-full text-white py-4 rounded-xl
                flex justify-center items-center gap-2
                font-bold text-lg transition-all
                active:scale-[0.98] min-h-[60px] touch-manipulation
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400
                ${
                  !password || isProcessing
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed shadow-none"
                    : "bg-[#16a34a] hover:bg-emerald-700 shadow-lg shadow-emerald-600/20"
                }
              `}
            >
              {isProcessing ? (
                <>
                  <Loader2
                    className="animate-spin"
                    size={22}
                    aria-hidden="true"
                  />
                  Unlocking PDF… {progress}%
                </>
              ) : (
                <>
                  <Unlock size={22} aria-hidden="true" />
                  Unlock PDF Now
                </>
              )}
            </button>
          </div>

          {/* Right: ad panel */}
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
                      <p className="text-sm font-bold text-gray-900 mb-1">
                        Unlocking your PDF…
                      </p>
                      <p className="text-xs text-gray-500">
                        Please wait while protection is being removed.
                      </p>
                    </div>
                    <div
                      role="progressbar"
                      aria-valuenow={progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label="Processing progress"
                      className="w-full bg-gray-100 rounded-full h-2 overflow-hidden mb-4"
                    >
                      <div
                        className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <div
                      className="bg-gray-50 border border-dashed border-gray-200 rounded-2xl p-10 text-center min-h-[260px] flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                        Advertisement
                      </p>
                    </div>
                  </>
                ) : (
                  <div
                    className="bg-gray-50 border border-dashed border-gray-200 rounded-2xl p-10 text-center min-h-[320px] flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                      Advertisement
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── STEP 3: Success ──────────────────────────────────────────── */}
      {step === 3 && (
        <div className="max-w-md mx-auto text-center">
          <div
            className="w-24 h-24 mx-auto mb-6 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center shadow-inner border border-emerald-100"
            aria-hidden="true"
          >
            <Check size={48} strokeWidth={3} />
          </div>

          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">
            Unlocked Successfully! 🔓
          </h2>
          <p className="text-base text-gray-600 mb-8">
            Your PDF has been decrypted. It is now a standard file with no
            restrictions.
          </p>

          <button
            onClick={handleDownload}
            className="
              w-full bg-[#16a34a] hover:bg-emerald-700 text-white
              py-4 rounded-xl mb-4
              flex justify-center items-center gap-2
              font-bold text-lg shadow-lg shadow-emerald-600/20
              transition-all active:scale-[0.98] min-h-[60px] touch-manipulation
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400
            "
          >
            <Download size={22} aria-hidden="true" />
            Download Unlocked PDF
          </button>

          <button
            onClick={reset}
            className="
              inline-flex items-center justify-center gap-2 w-full
              text-gray-700 bg-gray-50 hover:bg-gray-100
              py-3 rounded-xl font-bold transition-colors
              min-h-[54px] touch-manipulation border border-gray-200
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400
            "
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Unlock another PDF
          </button>
        </div>
      )}
    </div>
  );
}
