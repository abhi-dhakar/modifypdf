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
            className={`fixed right-0 z-40 bg-nb-cream/95 backdrop-blur border-b-[3px] border-nb-ink shadow-nb-sm flex items-center px-3 sm:px-5 transition-[left] duration-300 ease-in-out top-[56px] left-0 md:top-0 ${isCollapsed ? "md:left-[70px]" : "md:left-[180px]"}`}
          >
            <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 py-2">
              {/* Left: file info */}
              <div className="flex items-center gap-2 min-w-0">
                <div
                  className="w-6 h-6 bg-nb-coral flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Lock size={12} className="text-nb-coral-deep" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-nb-ink-soft truncate">
                  {file.name}
                </span>
              </div>

              {/* Right: lock button + close */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleLock}
                  disabled={!canLock}
                  className={`nb-btn nb-btn-lg w-full ${!canLock ? "cursor-not-allowed border-dashed bg-nb-paper text-nb-ink/40 shadow-none" : isProcessing ? "cursor-wait bg-nb-lemon-soft" : "bg-nb-lemon hover:bg-nb-ink hover:text-nb-cream"}`}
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
                  className="text-nb-ink-soft/65 hover:text-nb-coral-deep transition-colors min-h-[34px] px-1.5 focus-visible:outline-none"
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
          className={`border-[3px] border-dashed cursor-pointer p-10 sm:p-16 lg:p-20 text-center flex flex-col items-center justify-center transition-colors duration-200 min-h-[300px] focus-visible:outline-none ${ isDragActive ? "border-nb-ink bg-nb-coral" : "border-nb-ink bg-nb-cream hover:-translate-y-0.5 hover:bg-nb-cream-deep hover:shadow-nb" }`}
        >
          <input {...getInputProps()} aria-label="Upload PDF file to lock" />

          <div
            className="w-20 h-20 bg-nb-paper border-2 border-nb-ink text-nb-coral-deep flex items-center justify-center mb-6 shadow-nb-sm"
            aria-hidden="true"
          >
            <Lock size={36} strokeWidth={2} />
          </div>

          <h3 className="font-bold text-xl sm:text-2xl text-nb-ink mb-2">
            Select PDF file
          </h3>
          <p className="text-nb-ink-soft/75 text-base mb-6">
            Drag and drop your PDF here, or click to browse
          </p>

          <button
            type="button"
            className="bg-nb-lemon text-nb-ink px-8 py-3 text-base font-bold shadow-nb min-h-[54px] flex items-center gap-2 pointer-events-none select-none"
            aria-hidden="true"
            tabIndex={-1}
          >
            <UploadCloud size={20} />
            Select PDF File
          </button>

          {error && (
            <div
              role="alert"
              className="mt-6 p-4 bg-nb-coral border-2 border-nb-ink text-sm font-medium text-nb-cream flex items-center gap-2"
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
          <div className="bg-nb-coral border-2 border-nb-ink p-4 flex gap-3 mb-6">
            <Info
              size={18}
              className="text-nb-coral-deep shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-nb-coral-deep leading-relaxed">
              Your PDF will be strongly encrypted. Please remember your password
              as it <strong>cannot be recovered</strong> if forgotten.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="mb-4 flex items-center gap-3 border-2 border-nb-ink bg-nb-coral px-4 py-3 text-sm text-nb-cream"
            >
              <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
              <span className="flex-1">{error}</span>
              <button
                onClick={() => setError(null)}
                className="text-nb-coral-deep hover:text-nb-coral-deep font-bold text-lg"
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
                className="block text-sm font-bold text-nb-ink mb-2"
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
                  className="w-full border-2 border-nb-ink px-4 py-3 min-h-[54px] text-base font-medium text-nb-ink focus:border-nb-ink outline-none transition-all shadow-nb-sm pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-nb-ink-soft/65 hover:text-nb-ink-soft p-1"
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
                <p className="text-xs font-medium text-nb-coral-deep mt-1.5">
                  Password must be at least 4 characters.
                </p>
              )}
              {password.length >= 4 && (
                <p className="text-xs font-medium text-nb-ink mt-1.5 flex items-center gap-1">
                  <Check size={12} aria-hidden="true" /> Good password length
                </p>
              )}
            </div>

            {/* Confirm password */}
            <div>
              <label
                htmlFor="lock-confirm-password"
                className="block text-sm font-bold text-nb-ink mb-2"
              >
                Confirm Password
              </label>
              <input
                id="lock-confirm-password"
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className={`w-full border-2 px-4 py-3 min-h-[54px] text-base font-medium text-nb-ink outline-none transition-all shadow-nb-sm ${ confirmPassword && !passwordsMatch ? "border-nb-ink bg-nb-coral" : "border-nb-ink" }`}
              />
              {confirmPassword && !passwordsMatch && (
                <p className="text-xs font-bold text-nb-coral-deep mt-1.5 flex items-center gap-1">
                  <AlertCircle size={12} aria-hidden="true" /> Passwords do not
                  match
                </p>
              )}
              {passwordsMatch && (
                <p className="text-xs font-medium text-nb-ink mt-1.5 flex items-center gap-1">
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
                className="w-full bg-nb-cream-deep h-2.5 overflow-hidden"
              >
                <div
                  className="bg-nb-lemon h-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-nb-ink-soft/75 mt-1 text-right">
                {progress}%
              </p>
            </div>
          )}

          {/* Lock button — also in navbar, this is the in-card version */}
          <button
            onClick={handleLock}
            disabled={!canLock}
            className={`nb-btn nb-btn-lg w-full ${!canLock ? "cursor-not-allowed border-dashed bg-nb-paper text-nb-ink/40 shadow-none" : isProcessing ? "cursor-wait bg-nb-lemon-soft" : "bg-nb-lemon hover:bg-nb-ink hover:text-nb-cream"}`}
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
            className="w-24 h-24 mx-auto mb-6 bg-nb-mint/40 text-nb-ink flex items-center justify-center shadow-none"
            aria-hidden="true"
          >
            <Check size={48} strokeWidth={3} />
          </div>

          <h2 className="text-3xl font-extrabold text-nb-ink mb-3">
            Successfully Locked! 🔒
          </h2>
          <p className="text-base text-nb-ink-soft mb-8">
            Your PDF is now password protected. Users will need the password to
            view the content.
          </p>

          <button
            onClick={handleDownload}
            className="w-full bg-nb-mint hover:bg-nb-mint text-nb-ink py-4 mb-4 flex justify-center items-center gap-2 font-bold text-lg shadow-nb transition-all active:scale-[0.98] min-h-[60px] touch-manipulation focus-visible:outline-none"
          >
            <Download size={22} aria-hidden="true" />
            Download Protected PDF
          </button>

          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 w-full text-nb-ink bg-nb-paper hover:bg-nb-cream-deep border-2 border-nb-ink py-3 font-bold transition-colors min-h-[54px] touch-manipulation focus-visible:outline-none"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Lock another PDF
          </button>
        </div>
      )}
    </div>
  );
}
