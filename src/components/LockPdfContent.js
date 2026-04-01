// src/components/LockPdfContent.js
"use client";

import { useState } from "react";
import { useDropzone } from "react-dropzone";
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
  const [error, setError] = useState(null);

  const passwordsMatch =
    password && confirmPassword && password === confirmPassword;

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      const selected = acceptedFiles[0];
      if (selected && selected.type === "application/pdf") {
        setFile(selected);
        setStep(2);
        setError(null);
      } else {
        setError("Please select a valid PDF file");
      }
    },
    accept: { "application/pdf": [".pdf"] },
    multiple: false,
  });

  const handleLock = async () => {
    if (!file || !password || !passwordsMatch) return;

    setIsProcessing(true);
    setProgress(0);
    setError(null);

    // Simulate progress visually
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + Math.random() * 10;
        return newProgress > 90 ? 90 : Math.floor(newProgress);
      });
    }, 300);

    try {
      const [{ jsPDF }, pdfjs] = await Promise.all([
        import("jspdf"),
        import("pdfjs-dist/build/pdf"),
      ]);

      pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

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
      }, 500);
    } catch (err) {
      clearInterval(progressInterval);
      console.error(err);
      setError("Error processing file. Please ensure it is a valid PDF.");
    } finally {
      setIsProcessing(false);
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
    setError(null);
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
                ? "border-[#FFF1CB] bg-[#FFF9E5]"
                : "border-gray-300 bg-gray-50 hover:bg-gray-100"
            }
          `}
        >
          <input {...getInputProps()} aria-label="Upload PDF file" />

          <div className="w-20 h-20 bg-white border border-gray-200 text-[#FFF1CB] rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-105 transition-transform duration-300">
            <Lock size={36} strokeWidth={2} />
          </div>

          <h3 className="font-bold text-xl sm:text-2xl text-gray-900 mb-2">
            Select PDF file
          </h3>
          <p className="text-gray-500 text-base mb-6">
            Drag and drop your PDF here, or click to browse
          </p>

          <button className="bg-[#FFF1CB] hover:bg-[#FDE6B7] text-black px-8 py-3 rounded-xl text-base font-bold shadow-md pointer-events-none min-h-[54px] flex items-center gap-2">
            <UploadCloud size={20} /> Select PDF
          </button>

          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl text-sm font-medium text-red-700 flex items-center gap-2">
              <AlertCircle size={18} /> {error}
            </div>
          )}
        </div>
      )}

      {/* STEP 2 - Password Setup */}
      {step === 2 && (
        <div className="animate-in fade-in zoom-in-95 duration-400 max-w-2xl mx-auto">
          {/* File Card */}
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 bg-white border border-gray-200 text-red-600 rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                <FileIcon size={24} />
              </div>
              <div className="min-w-0">
                <p className="font-bold text-gray-900 text-base truncate">
                  {file?.name}
                </p>
                <p className="text-sm text-gray-500">Ready to be locked</p>
              </div>
            </div>
            {/* ✅ FIXED: Mobile touch target size */}
            <button
              onClick={reset}
              className="text-red-600 hover:text-red-700 hover:bg-red-100 px-4 py-2 rounded-xl text-sm font-bold transition-colors touch-manipulation min-h-[44px]"
            >
              Change
            </button>
          </div>

          <div className="bg-[#FFF9E5] border border-[#FFF1CB] rounded-xl p-4 flex gap-3 mb-8">
            <Info size={20} className="text-black shrink-0 mt-0.5" />
            <p className="text-sm font-medium text-black leading-relaxed">
              Your PDF will be strongly encrypted. Please remember your password
              as it cannot be recovered if forgotten.
            </p>
          </div>

          {/* Form */}
          <div className="space-y-5 mb-8">
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">
                Set Password
              </label>
              <div className="relative">
                {/* ✅ FIXED: text-base prevents iOS Auto-zoom */}
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter a strong password"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 min-h-[54px] text-base font-medium text-gray-900 focus:ring-2 focus:ring-[#FFF1CB] focus:border-[#FFF1CB] outline-none transition-all shadow-sm"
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
              {password.length > 0 && password.length < 4 && (
                <p className="text-xs font-medium text-red-600 mt-2">
                  Password should be at least 4 characters long.
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2">
                Confirm Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className={`w-full border rounded-xl px-4 py-3 min-h-[54px] text-base font-medium text-gray-900 outline-none transition-all shadow-sm ${
                  confirmPassword && !passwordsMatch
                    ? "border-[#FFF1CB] focus:ring-2 focus:ring-[#FFF1CB] bg-[#FFF9E5]"
                    : "border-gray-300 focus:ring-2 focus:ring-[#FFF1CB]"
                }`}
              />
              {confirmPassword && !passwordsMatch && (
                <p className="text-xs font-bold text-red-600 mt-2 flex items-center gap-1">
                  <AlertCircle size={14} /> Passwords do not match
                </p>
              )}
            </div>
          </div>

          {/* Action Button */}
          {/* ✅ FIXED: Button always includes loading spin logic */}
          <button
            onClick={handleLock}
            disabled={
              !password ||
              !passwordsMatch ||
              isProcessing ||
              password.length < 4
            }
            className={`w-full text-black border border-black py-4 rounded-xl flex justify-center items-center gap-2 font-bold text-lg transition-all shadow-lg active:scale-[0.98] min-h-[60px]
              ${
                !password || !passwordsMatch || password.length < 4
                  ? "bg-gray-300 cursor-not-allowed shadow-none"
                  : "bg-[#FFF1CB] hover:bg-[#FFE5B4] shadow-[#FFF1CB]/30"
              }`}
          >
            {isProcessing ? (
              <>
                <Loader2 className="animate-spin" size={22} />
                Securing PDF... {progress}%
              </>
            ) : (
              <>
                <Lock size={22} />
                Lock PDF Now
              </>
            )}
          </button>
        </div>
      )}

      {/* STEP 3 - Success */}
      {step === 3 && (
        <div className="max-w-md mx-auto text-center animate-in zoom-in-95 duration-500">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-50 text-green-500 flex items-center justify-center shadow-inner">
            <Check size={48} strokeWidth={3} />
          </div>

          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">
            Successfully Locked!
          </h2>
          <p className="text-base text-gray-600 mb-8">
            Your PDF is now protected. Users will need to enter the password to
            view the content.
          </p>

          <button
            onClick={handleDownload}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl mb-4 flex justify-center items-center gap-2 font-bold text-lg shadow-lg shadow-green-600/30 transition-all active:scale-[0.98] min-h-[60px] touch-manipulation"
          >
            <Download size={22} />
            Download Protected PDF
          </button>

          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 w-full text-black hover:text-gray-800 bg-[#FFF1CB] hover:bg-[#FFE5B4] py-3 rounded-xl font-bold transition-colors min-h-[54px] touch-manipulation"
          >
            <ArrowLeft size={18} />
            Lock another PDF
          </button>
        </div>
      )}
    </div>
  );
}
