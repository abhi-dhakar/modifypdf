"use client";

import { useState } from "react";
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
  Shield,
  AlertCircle,
} from "lucide-react";

export default function LockPdfContent() {
  const [step, setStep] = useState(1);
  const [file, setFile] = useState(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [progress, setProgress] = useState(0);

  const passwordsMatch =
    password && confirmPassword && password === confirmPassword;

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected && selected.type === "application/pdf") {
      setFile(selected);
      setStep(2);
    }
  };

  const handleLock = async () => {
    if (!file || !password || password !== confirmPassword) return;

    setIsProcessing(true);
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

      pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

      await new Promise((resolve) => setTimeout(resolve, 3000));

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

      setTimeout(() => {
        setDownloadUrl(url);
        setStep(3);
      }, 400);
    } catch (err) {
      clearInterval(progressInterval);
      console.error(err);
      alert("Error processing file");
    } finally {
      setTimeout(() => {
        setIsProcessing(false);
      }, 400);
    }
  };

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = downloadUrl;
    a.download = `locked_${file.name}`;
    a.click();
  };

  const reset = () => {
    setStep(1);
    setFile(null);
    setPassword("");
    setConfirmPassword("");
    setDownloadUrl(null);
    setProgress(0);
  };

  return (
    <div className="max-w-5xl mx-auto pb-20">
      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">
          Lock PDF
        </h1>
        <p className="text-gray-500 text-sm sm:text-base max-w-2xl">
          Protect your PDF with password encryption and control who can open it.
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

            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-red-50 text-red-600 border border-red-100 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <UploadCloud size={30} strokeWidth={2.2} />
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1.5">
              Select PDF file
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              Drag and drop your PDF here, or click the button below
            </p>

            <div className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-lg shadow-red-600/20 transition-colors">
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
            <div className="flex items-center gap-3 bg-red-50 border border-red-100 rounded-xl p-3.5 mb-6">
              <div className="w-10 h-10 rounded-xl bg-white border border-red-100 text-red-600 flex items-center justify-center shrink-0">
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

            <div className="bg-blue-50 border border-blue-100 text-blue-700 rounded-xl p-3 text-xs leading-relaxed flex gap-2 mb-6">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>
                Your PDF will be recreated with password protection for better
                compatibility.
              </span>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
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

            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Confirm password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-all ${confirmPassword && !passwordsMatch
                    ? "border-red-400 focus:ring-2 focus:ring-red-500"
                    : "border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  }`}
              />
              {confirmPassword && !passwordsMatch && (
                <p className="text-xs text-red-600 mt-2">
                  Passwords do not match.
                </p>
              )}
            </div>

            <button
              onClick={handleLock}
              disabled={!password || !passwordsMatch || isProcessing}
              className="w-full bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white py-3.5 rounded-xl flex justify-center items-center gap-2 font-semibold transition-all shadow-lg shadow-red-600/20 active:scale-[0.98]"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  Processing {progress}%
                </>
              ) : (
                <>
                  <Lock size={18} />
                  Lock PDF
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
                        Please wait while encryption is being applied.
                      </p>
                    </div>

                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden mb-4">
                      <div
                        className="bg-red-600 h-2 rounded-full transition-all duration-500 ease-out"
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
            File Locked Successfully
          </h2>
          <p className="text-sm text-gray-500 mb-8">
            Your PDF is now protected with a password and ready to download.
          </p>

          <button
            onClick={handleDownload}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3.5 rounded-xl mb-3 flex justify-center items-center gap-2 font-semibold shadow-lg shadow-red-600/20 transition-colors active:scale-[0.98]"
          >
            <Download size={18} />
            Download Locked PDF
          </button>

          <button
            onClick={reset}
            className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 font-medium transition-colors"
          >
            <ArrowLeft size={16} />
            Try another file
          </button>
        </div>
      )}
    </div>
  );
}
