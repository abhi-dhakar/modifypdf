"use client";

import { useState, useRef, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useSidebar } from "@/components/SidebarContext";
import {
  UploadCloud,
  File as FileIcon,
  Download,
  Loader2,
  Lock,
  Eye,
  EyeOff,
  Check,
  ArrowLeft,
  AlertCircle,
  Info,
  X,
} from "lucide-react";

// ---------------------------------------------------------------------------
// LockPdfContent
// Steps: 1 = upload, 2 = password setup, 3 = success
// ---------------------------------------------------------------------------
export default function LockPdfContent() {
  const [step, setStep] = useState(1);
  const [file, setFile] = useState(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);

  // Ref holds the blob URL so cleanup can revoke it
  const downloadUrlRef = useRef(null);
  const [downloadUrl, setDownloadUrl] = useState(null);

  const { isCollapsed } = useSidebar();

  // ---------------------------------------------------------------------------
  // Derived
  // ---------------------------------------------------------------------------
  const passwordsMatch =
    password && confirmPassword && password === confirmPassword;
  const passwordIsValid = password.length >= 4;
  const canLock =
    Boolean(file) && passwordIsValid && passwordsMatch && !isProcessing;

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
    setStep(2);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    multiple: false,
  });

  // ---------------------------------------------------------------------------
  // Lock PDF
  // ---------------------------------------------------------------------------
  const handleLock = useCallback(async () => {
    if (!canLock) return;

    setIsProcessing(true);
    setProgress(0);
    setError(null);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 10;
        return next > 90 ? 90 : Math.floor(next);
      });
    }, 300);

    try {
      const [{ jsPDF }, pdfjs] = await Promise.all([
        import("jspdf"),
        import("pdfjs-dist/build/pdf"),
      ]);

      pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjs.getDocument(arrayBuffer).promise;
      const totalPages = pdf.numPages;

      const newPdf = new jsPDF({
        encryption: {
          userPassword: password,
          ownerPassword: password,
          userPermissions: ["print", "modify", "copy", "annot-forms"],
        },
      });

      for (let i = 1; i <= totalPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 1.5 });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({ canvasContext: context, viewport }).promise;

        const imgData = canvas.toDataURL("image/jpeg", 0.75);
        const imgWidth = newPdf.internal.pageSize.getWidth();
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        if (i > 1) newPdf.addPage();
        newPdf.addImage(imgData, "JPEG", 0, 0, imgWidth, imgHeight);
      }

      clearInterval(progressInterval);
      setProgress(100);

      const blob = newPdf.output("blob");
      const url = URL.createObjectURL(blob);

      // Store in ref so cleanup can revoke it
      downloadUrlRef.current = url;

      setTimeout(() => {
        setDownloadUrl(url);
        setStep(3);
      }, 500);
    } catch (err) {
      clearInterval(progressInterval);
      setError("Error processing file. Please ensure it is a valid PDF.");
      if (process.env.NODE_ENV === "development") {
        console.warn("[LockPDF] Failed:", err);
      }
    } finally {
      setIsProcessing(false);
    }
  }, [canLock, file, password]);

  // ---------------------------------------------------------------------------
  // Download
  // ---------------------------------------------------------------------------
  const handleDownload = useCallback(() => {
    const url = downloadUrlRef.current || downloadUrl;
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.download = `locked_${file?.name ?? "document.pdf"}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }, [downloadUrl, file]);

  // ---------------------------------------------------------------------------
  // Reset
  // ---------------------------------------------------------------------------
  const reset = useCallback(() => {
    // Revoke blob URL on reset
    if (downloadUrlRef.current) {
      URL.revokeObjectURL(downloadUrlRef.current);
      downloadUrlRef.current = null;
    }
    setStep(1);
    setFile(null);
    setPassword("");
    setConfirmPassword("");
    setDownloadUrl(null);
    setProgress(0);
    setError(null);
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
                  className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Lock size={12} className="text-yellow-600" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-gray-700 truncate">
                  {file.name}
                </span>
              </div>

              {/* Right: lock button + close */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleLock}
                  disabled={!canLock}
                  className={`
                    flex items-center gap-1.5
                    px-3 py-1.5 sm:px-4 sm:py-2 min-h-[34px] rounded-lg
                    font-bold text-xs sm:text-sm
                    transition-all shadow-sm border border-black/10
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400
                    ${
                      !canLock
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                        : isProcessing
                          ? "bg-[#FFF1CB] text-black/50 cursor-wait"
                          : "bg-[#FFF1CB] text-black hover:bg-[#FFE5B4] active:scale-[0.98]"
                    }
                  `}
                  title={!canLock ? "Set a valid password first" : undefined}
                >
                  {isProcessing ? (
                    <Loader2
                      size={13}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Lock size={13} aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {isProcessing ? `Locking… ${progress}%` : "Lock PDF"}
                  </span>
                  <span className="sm:hidden">
                    {isProcessing ? `${progress}%` : "Lock"}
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
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400
            ${
              isDragActive
                ? "border-yellow-400 bg-yellow-50"
                : "border-gray-300 bg-gray-50 hover:border-gray-400 hover:bg-gray-100"
            }
          `}
        >
          <input {...getInputProps()} aria-label="Upload PDF file to lock" />

          <div
            className="w-20 h-20 bg-white border border-gray-200 text-yellow-500 rounded-full flex items-center justify-center mb-6 shadow-sm"
            aria-hidden="true"
          >
            <Lock size={36} strokeWidth={2} />
          </div>

          <h3 className="font-bold text-xl sm:text-2xl text-gray-900 mb-2">
            Select PDF file
          </h3>
          <p className="text-gray-500 text-base mb-6">
            Drag and drop your PDF here, or click to browse
          </p>

          <button
            type="button"
            className="
              bg-[#FFF1CB] text-black px-8 py-3 rounded-xl text-base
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
              className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl text-sm font-medium text-red-700 flex items-center gap-2"
            >
              <AlertCircle size={18} aria-hidden="true" /> {error}
            </div>
          )}
        </div>
      )}

      {/* ── STEP 2: Password Setup ───────────────────────────────────── */}
      {step === 2 && (
        <div className="max-w-2xl mx-auto">
          {/* Warning banner */}
          <div className="bg-[#FFF9E5] border border-[#FFF1CB] rounded-xl p-4 flex gap-3 mb-6">
            <Info
              size={18}
              className="text-yellow-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-gray-700 leading-relaxed">
              Your PDF will be strongly encrypted. Please remember your password
              as it <strong>cannot be recovered</strong> if forgotten.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="mb-4 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
              <span className="flex-1">{error}</span>
              <button
                onClick={() => setError(null)}
                className="text-red-400 hover:text-red-600 font-bold text-lg"
                aria-label="Dismiss"
              >
                ×
              </button>
            </div>
          )}

          {/* Password form */}
          <div className="space-y-5 mb-6">
            {/* Password field */}
            <div>
              <label
                htmlFor="lock-password"
                className="block text-sm font-bold text-gray-800 mb-2"
              >
                Set Password
              </label>
              <div className="relative">
                <input
                  id="lock-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter a strong password"
                  className="
                    w-full border border-gray-300 rounded-xl px-4 py-3
                    min-h-[54px] text-base font-medium text-gray-900
                    focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400
                    outline-none transition-all shadow-sm pr-12
                  "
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
              {password.length > 0 && password.length < 4 && (
                <p className="text-xs font-medium text-red-600 mt-1.5">
                  Password must be at least 4 characters.
                </p>
              )}
              {password.length >= 4 && (
                <p className="text-xs font-medium text-green-600 mt-1.5 flex items-center gap-1">
                  <Check size={12} aria-hidden="true" /> Good password length
                </p>
              )}
            </div>

            {/* Confirm password */}
            <div>
              <label
                htmlFor="lock-confirm-password"
                className="block text-sm font-bold text-gray-800 mb-2"
              >
                Confirm Password
              </label>
              <input
                id="lock-confirm-password"
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className={`
                  w-full border rounded-xl px-4 py-3
                  min-h-[54px] text-base font-medium text-gray-900
                  outline-none transition-all shadow-sm
                  focus:ring-2 focus:ring-yellow-400
                  ${
                    confirmPassword && !passwordsMatch
                      ? "border-red-300 bg-red-50"
                      : "border-gray-300"
                  }
                `}
              />
              {confirmPassword && !passwordsMatch && (
                <p className="text-xs font-bold text-red-600 mt-1.5 flex items-center gap-1">
                  <AlertCircle size={12} aria-hidden="true" /> Passwords do not
                  match
                </p>
              )}
              {passwordsMatch && (
                <p className="text-xs font-medium text-green-600 mt-1.5 flex items-center gap-1">
                  <Check size={12} aria-hidden="true" /> Passwords match
                </p>
              )}
            </div>
          </div>

          {/* Progress bar — shown during processing */}
          {isProcessing && (
            <div className="mb-6">
              <div
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Locking progress"
                className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden"
              >
                <div
                  className="bg-[#FFF1CB] h-full rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1 text-right">
                {progress}%
              </p>
            </div>
          )}

          {/* Lock button — also in navbar, this is the in-card version */}
          <button
            onClick={handleLock}
            disabled={!canLock}
            className={`
              w-full flex justify-center items-center gap-2
              font-bold text-base py-4 rounded-xl
              transition-all border border-black/10
              min-h-[56px] touch-manipulation
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400
              ${
                !canLock
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
                  : isProcessing
                    ? "bg-[#FFF1CB]/70 text-black/50 cursor-wait"
                    : "bg-[#FFF1CB] text-black hover:bg-[#FFE5B4] shadow-lg shadow-yellow-200/50 active:scale-[0.98]"
              }
            `}
          >
            {isProcessing ? (
              <>
                <Loader2
                  className="animate-spin"
                  size={20}
                  aria-hidden="true"
                />
                Securing PDF… {progress}%
              </>
            ) : (
              <>
                <Lock size={20} aria-hidden="true" />
                Lock PDF Now
              </>
            )}
          </button>
        </div>
      )}

      {/* ── STEP 3: Success ──────────────────────────────────────────── */}
      {step === 3 && (
        <div className="max-w-md mx-auto text-center">
          <div
            className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-50 text-green-500 flex items-center justify-center shadow-inner"
            aria-hidden="true"
          >
            <Check size={48} strokeWidth={3} />
          </div>

          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">
            Successfully Locked! 🔒
          </h2>
          <p className="text-base text-gray-600 mb-8">
            Your PDF is now password protected. Users will need the password to
            view the content.
          </p>

          <button
            onClick={handleDownload}
            className="
              w-full bg-green-600 hover:bg-green-700 text-white
              py-4 rounded-xl mb-4
              flex justify-center items-center gap-2
              font-bold text-lg shadow-lg shadow-green-600/30
              transition-all active:scale-[0.98] min-h-[60px] touch-manipulation
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400
            "
          >
            <Download size={22} aria-hidden="true" />
            Download Protected PDF
          </button>

          <button
            onClick={reset}
            className="
              inline-flex items-center justify-center gap-2 w-full
              text-black bg-[#FFF1CB] hover:bg-[#FFE5B4]
              py-3 rounded-xl font-bold transition-colors
              min-h-[54px] touch-manipulation
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400
            "
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Lock another PDF
          </button>
        </div>
      )}
    </div>
  );
}
