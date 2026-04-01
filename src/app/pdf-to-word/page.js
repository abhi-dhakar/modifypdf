// src/app/pdf-to-word/page.js
"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import { setStoredFiles, setPdfToWordSettings } from "@/lib/fileStore";
import {
  UploadCloud,
  Check,
  Shield,
  Zap,
  Smartphone,
  FileText,
  Loader2,
  X,
} from "lucide-react";

import FaqAccordion from "@/components/FaqAccordion";

export default function PdfToWord() {
  const [file, setFile] = useState(null);
  const [mode, setMode] = useState("formatted");
  const [isConverting, setIsConverting] = useState(false);
  const router = useRouter();

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    multiple: false,
    maxSize: 50 * 1024 * 1024, // 50MB limit
  });

  const handleConvert = () => {
    if (!file) {
      alert("Please upload a PDF file first");
      return;
    }

    setIsConverting(true);
    setStoredFiles([file]);
    setPdfToWordSettings({ mode });
    router.push("/pdf-to-word/processing");
  };

  const removeFile = () => {
    setFile(null);
  };

  const modes = [
    {
      key: "text",
      label: "Plain Text",
      icon: "📝",
      desc: "Extract text only",
      detail: "Best for copying content. Fast processing.",
    },
    {
      key: "formatted",
      label: "Formatted",
      icon: "📄",
      desc: "Keep headings & styles",
      detail: "Best for structured documents.",
    },
    {
      key: "image",
      label: "Image + Text",
      icon: "🖼️",
      desc: "Full page as images",
      detail: "Best for complex layouts.",
    },
  ];

  const faqs = [
    {
      q: "Is this PDF to Word converter really free?",
      a: "Yes! Our PDF to Word converter is 100% free with no hidden charges, no signup required, and no file limits.",
    },
    {
      q: "Is my PDF file secure?",
      a: "Absolutely. Your files are processed locally in your browser. We don't upload or store your documents on any server.",
    },
    {
      q: "Can I convert scanned PDFs to Word?",
      a: "Yes. Use the 'Image + Text' mode for best results with scanned or image-based PDF documents.",
    },
    {
      q: "What's the maximum file size allowed?",
      a: "You can convert PDF files up to 50MB in size. Local processing means speed depends on your device hardware.",
    },
    {
      q: "Will the formatting be preserved?",
      a: "Yes, our 'Formatted' mode preserves headings, fonts, bold/italic text, and layout structure where possible.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto pb-10 px-4">
      {/* ━━ STEP 1: Upload + Content ━━ */}
      {!file ? (
        <>
          <div className="mb-6">
            <h1 className="text-3xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight mb-2 sm:mb-3">
              PDF to Word
            </h1>
            <p className="text-gray-500 text-base max-w-2xl">
              Convert your PDF documents to editable Word files (.docx) instantly.
              Free, fast, and secure. Everything happens in your browser.
            </p>
          </div>

          {/* Upload Box Container */}
          <div className="bg-white border border-gray-200 rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm mb-10">
            <div
              {...getRootProps()}
              className={`
                relative border-2 border-dashed rounded-xl sm:rounded-2xl transition-colors 
                flex flex-col items-center justify-center py-14 sm:py-20 px-4 text-center group
                ${isDragActive
                  ? "border-blue-500 bg-blue-50/50"
                  : "border-gray-300 bg-gray-50/50 hover:bg-gray-50"
                }
              `}
            >
              <input {...getInputProps()} aria-label="Upload PDF File" />

              <div className="w-16 h-16 bg-white border border-gray-200 text-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-105 transition-transform duration-300">
                <UploadCloud size={30} strokeWidth={2} />
              </div>

              <p className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                {isDragActive ? "Drop your PDF here" : "Drag & drop PDF here"}
              </p>
              <p className="text-sm sm:text-base text-gray-500 mb-6">
                or click to browse files
              </p>

              <button className="bg-blue-600 text-white px-8 py-3 rounded-xl text-sm font-semibold shadow-md pointer-events-none min-h-[48px]">
                Select PDF File
              </button>

              <p className="text-xs text-gray-400 mt-4">
                Maximum file size: 50MB
              </p>
            </div>
          </div>

          {/* ━━ SEO Content Section ━━ */}
          <article className="max-w-4xl mx-auto">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
              How to Convert PDF to Word
            </h2>
            <ol className="list-decimal pl-5 space-y-2 mb-10 text-base text-gray-600 leading-relaxed">
              <li><strong>Upload your PDF</strong> — Drag and drop your file into the tool or click to browse.</li>
              <li><strong>Pick a mode</strong> — Choose whether you want plain text, formatted content, or a layout-preserved view.</li>
              <li><strong>Convert instantly</strong> — Our tool processes the file in your browser memory for maximum speed and security.</li>
              <li><strong>Download .docx</strong> — Save your newly created Word document instantly to your device.</li>
            </ol>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
              {[
                {
                  icon: Shield,
                  title: "100% Private",
                  desc: "Your files never leave your device. Processing happens locally in your browser — zero server uploads.",
                  color: "text-emerald-600",
                  bg: "bg-emerald-50",
                },
                {
                  icon: Zap,
                  title: "Instant Conversion",
                  desc: "No queues, no waiting. Experience lightning-fast PDF to Word conversion powered by client-side tech.",
                  color: "text-amber-600",
                  bg: "bg-amber-50",
                },
                {
                  icon: Smartphone,
                  title: "Works on Mobile",
                  desc: "Convert PDFs to Word on your iPhone, Android, or tablet without needing any app installation.",
                  color: "text-blue-600",
                  bg: "bg-blue-50",
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow"
                >
                  <div className={`${f.bg} ${f.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-5 shadow-sm`}>
                    <f.icon size={28} strokeWidth={2} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-3">{f.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </article>
        </>
      ) : (
        /* File Selected State */
        <div className="pt-8 sm:pt-12">
          <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm max-w-2xl mx-auto mb-10">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                <FileText size={32} />
              </div>

              <div className="flex-1 min-w-0 text-left">
                <p className="font-bold text-gray-900 truncate text-lg">
                  {file.name}
                </p>
                <p className="text-sm font-medium text-gray-500">
                  {(file.size / 1024 / 1024).toFixed(2)} MB • PDF Document
                </p>
              </div>

              <button
                onClick={removeFile}
                className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                title="Remove file"
              >
                <X size={24} />
              </button>
            </div>
          </div>

          <div className="max-w-2xl mx-auto space-y-6 text-left">
            {/* Mode Selection */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Choose Conversion Mode
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {modes.map((m) => (
                  <button
                    key={m.key}
                    onClick={() => setMode(m.key)}
                    className={`
                      p-5 rounded-2xl border-2 text-left transition-all duration-200
                      ${mode === m.key
                        ? "border-blue-500 bg-blue-50/50 shadow-md scale-[1.02]"
                        : "border-gray-100 bg-white hover:border-gray-200 hover:bg-gray-50"
                      }
                    `}
                  >
                    <span className="text-3xl mb-3 block">{m.icon}</span>
                    <p className="font-bold text-gray-900 text-base">{m.label}</p>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">{m.desc}</p>
                  </button>
                ))}
              </div>

              <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 mt-6 flex gap-3 text-left">
                <span className="text-xl">ℹ️</span>
                <p className="text-sm text-amber-900 leading-relaxed">
                  <strong>Pro Tip:</strong> For scanned PDFs (image-based), use
                  "Image + Text" mode. Formatting mode is best for standard text PDFs.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
              <button
                onClick={handleConvert}
                disabled={isConverting}
                className={`
                  w-full sm:w-auto px-12 py-4 rounded-xl font-bold text-lg
                  transition-all duration-300 shadow-md hover:shadow-xl active:scale-[0.98]
                  ${isConverting
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                  }
                  text-white flex items-center justify-center gap-3
                `}
              >
                {isConverting ? (
                  <>
                    <Loader2 size={24} className="animate-spin" />
                    Converting...
                  </>
                ) : (
                  "Convert to Word"
                )}
              </button>

              <button
                onClick={removeFile}
                className="text-gray-500 hover:text-gray-900 text-sm font-bold
                         py-3 px-6 rounded-xl hover:bg-gray-100 transition-colors"
              >
                Choose different file
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FAQ Section */}
      <section className="mt-16 bg-white border border-gray-200 rounded-3xl p-6 sm:p-10 max-w-4xl mx-auto shadow-sm">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-8">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          <FaqAccordion faqs={faqs} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mt-12 text-center pb-12 border-t border-gray-200 pt-12">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4">
          Ready to Convert?
        </h2>
        <p className="text-gray-500 mb-8 max-w-lg mx-auto font-medium">
          Join thousands of users who convert PDFs to Word documents securely every day.
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-block px-10 py-4 bg-blue-600 text-white font-bold 
                   rounded-xl hover:bg-blue-700 transition-all shadow-[0_4px_14px_0_rgba(37,99,235,0.39)]"
        >
          Start Converting Now — It's Free
        </button>
      </section>
    </div>
  );
}
