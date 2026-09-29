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
            className={`fixed right-0 z-40 bg-nb-cream border-b-[3px] border-nb-ink shadow-nb-sm flex items-center px-3 sm:px-5 transition-[left] duration-300 ease-in-out top-[56px] left-0 md:top-0 ${isCollapsed ? "md:left-[70px]" : "md:left-[180px]"}`}
          >
            <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-2 py-2">
              {/* Left: file info */}
              <div className="flex items-center gap-2 min-w-0">
                <div
                  className="w-6 h-6 bg-nb-mint/40 flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Unlock size={12} className="text-nb-ink" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-nb-ink-soft truncate">
                  {file.name}
                </span>
              </div>

              {/* Right: unlock button + close */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleUnlock}
                  disabled={!canUnlock}
                  className={`nb-btn nb-btn-sm ${!password ? "cursor-not-allowed border-dashed bg-nb-paper text-nb-ink/40 shadow-none" : isProcessing ? "cursor-wait bg-nb-lemon-soft" : "bg-nb-lemon hover:bg-nb-ink hover:text-nb-cream"}`}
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
          className={`border-[3px] border-dashed cursor-pointer p-10 sm:p-16 lg:p-20 text-center flex flex-col items-center justify-center transition-colors duration-200 min-h-[300px] focus-visible:outline-none ${ isDragActive ? "border-nb-ink bg-nb-mint/40 shadow-nb" : "border-nb-ink bg-nb-cream hover:-translate-y-0.5 hover:bg-nb-cream-deep hover:shadow-nb" }`}
        >
          <input {...getInputProps()} aria-label="Upload protected PDF file" />

          <div
            className="-rotate-3 mb-6 flex h-20 w-20 items-center justify-center border-[3px] border-nb-ink bg-nb-lemon text-nb-ink shadow-nb-sm"
            aria-hidden="true"
          >
            <Unlock size={36} strokeWidth={2} />
          </div>

          <h3 className="font-bold text-xl sm:text-2xl text-nb-ink mb-2">
            Select protected PDF
          </h3>
          <p className="text-nb-ink-soft/75 text-base mb-6">
            Drag and drop your PDF here, or click to browse
          </p>

          <button
            type="button"
            className="pointer-events-none flex min-h-[54px] select-none items-center gap-2 border-[3px] border-nb-ink bg-nb-lemon px-8 py-3 font-display text-base tracking-tight text-nb-ink shadow-nb"
            aria-hidden="true"
            tabIndex={-1}
          >
            <UploadCloud size={20} />
            Select PDF File
          </button>

          {error && (
            <div
              role="alert"
              className="mt-6 p-4 bg-nb-coral border-2 border-nb-ink text-sm font-medium text-nb-cream flex items-center justify-center gap-2"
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
          <div className="bg-nb-paper border-2 border-nb-ink p-6 sm:p-8 shadow-nb-sm">
            {/* File info */}
            <div className="flex items-center gap-4 bg-nb-mint/40 border-2 border-nb-ink p-4 sm:p-5 mb-6">
              <div
                className="w-12 h-12 bg-nb-paper border-2 border-nb-ink text-nb-ink flex items-center justify-center shrink-0 shadow-nb-sm"
                aria-hidden="true"
              >
                <FileIcon size={24} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-nb-ink text-base truncate">
                  {file?.name}
                </p>
                <p className="text-sm text-nb-ink-soft/75">Protected PDF</p>
              </div>
            </div>

            {/* Warning */}
            <div className="mb-6 flex items-start gap-3 border-[3px] border-nb-ink bg-nb-lemon-soft p-4 text-sm font-medium text-nb-ink">
              <Unlock
                size={18}
                className="mt-0.5 shrink-0 text-nb-ink"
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
                className="block text-sm font-bold text-nb-ink mb-2"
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
                  className={`w-full border-2 px-4 py-3 min-h-[54px] text-base font-medium text-nb-ink focus:border-nb-ink outline-none transition-all shadow-nb-sm pr-12 ${error ? "border-nb-ink bg-nb-coral" : "border-nb-ink"}`}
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

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-1.5 text-nb-coral-deep text-sm font-bold mt-2"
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
                  className="w-full bg-nb-cream-deep h-2.5 overflow-hidden"
                >
                  <div
                    className="h-full border-r-2 border-nb-ink bg-nb-lemon transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-nb-ink-soft/65 mt-1 text-right">
                  {progress}%
                </p>
              </div>
            )}

            {/* Unlock button — in-card version */}
            <button
              onClick={handleUnlock}
              disabled={!canUnlock}
              className={`nb-btn nb-btn-lg w-full py-4 text-lg min-h-[60px] touch-manipulation focus-visible:outline-none ${ !password || isProcessing ? "bg-nb-ink/25 text-nb-ink-soft/75 cursor-not-allowed shadow-none" : "bg-nb-lemon hover:bg-nb-mint shadow-nb" }`}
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
            <div className="bg-nb-paper border-2 border-nb-ink shadow-nb-sm overflow-hidden">
              <div className="px-4 py-3 border-b-[3px] border-nb-ink bg-nb-cream">
                <span className="text-[10px] font-bold text-nb-ink-soft/65 uppercase tracking-wider">
                  Sponsored
                </span>
              </div>

              <div className="p-5">
                {isProcessing ? (
                  <>
                    <div className="mb-4">
                      <p className="text-sm font-bold text-nb-ink mb-1">
                        Unlocking your PDF…
                      </p>
                      <p className="text-xs text-nb-ink-soft/75">
                        Please wait while protection is being removed.
                      </p>
                    </div>
                    <div
                      role="progressbar"
                      aria-valuenow={progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label="Processing progress"
                      className="mb-4 h-3 w-full overflow-hidden border-2 border-nb-ink bg-nb-cream-deep"
                    >
                      <div
                        className="bg-nb-mint h-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <div
                      className="bg-nb-cream border-[3px] border-dashed border-nb-ink p-10 text-center min-h-[260px] flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <p className="text-xs text-nb-ink-soft/65 font-bold uppercase tracking-wider">
                        Advertisement
                      </p>
                    </div>
                  </>
                ) : (
                  <div
                    className="bg-nb-cream border-[3px] border-dashed border-nb-ink p-10 text-center min-h-[320px] flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <p className="text-xs text-nb-ink-soft/65 font-bold uppercase tracking-wider">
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
            className="w-24 h-24 mx-auto mb-6 bg-nb-mint/40 text-nb-ink flex items-center justify-center shadow-none border-2 border-nb-ink"
            aria-hidden="true"
          >
            <Check size={48} strokeWidth={3} />
          </div>

          <h2 className="text-3xl font-extrabold text-nb-ink mb-3">
            Unlocked Successfully! 🔓
          </h2>
          <p className="text-base text-nb-ink-soft mb-8">
            Your PDF has been decrypted. It is now a standard file with no
            restrictions.
          </p>

          <button
            onClick={handleDownload}
            className="nb-btn nb-btn-yellow nb-btn-lg mb-4 w-full py-4 text-lg shadow-nb transition-all active:scale-[0.98] min-h-[60px] touch-manipulation focus-visible:outline-none"
          >
            <Download size={22} aria-hidden="true" />
            Download Unlocked PDF
          </button>

          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 w-full text-nb-ink-soft bg-nb-cream hover:bg-nb-cream-deep py-3 font-bold transition-colors min-h-[54px] touch-manipulation border-2 border-nb-ink focus-visible:outline-none"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Unlock another PDF
          </button>
        </div>
      )}
    </div>
  );
}
