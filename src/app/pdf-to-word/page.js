// src/app/pdf-to-word/page.js
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ToolLayout from "@/components/ToolLayout";
import { setStoredFiles, setPdfToWordSettings } from "@/lib/fileStore";

export const metadata = {
  title: "PDF to Word Converter Online Free - ModifyPDF",
  description: "Convert PDF to editable Word document quickly and accurately.",
  alternates: {
    canonical: "/pdf-to-word",
  },
};

export default function PdfToWord() {
  const [file, setFile] = useState(null);
  const [mode, setMode] = useState("formatted");
  const router = useRouter();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setFile(acceptedFiles[0]);
      }
    },
    accept: { "application/pdf": [] },
    multiple: false,
  });

  const handleConvert = () => {
    if (!file) {
      alert("Upload a PDF first");
      return;
    }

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
      desc: "Extract text only — no formatting",
      detail: "Best for copying text content. Fast and clean.",
    },
    {
      key: "formatted",
      label: "Formatted Text",
      icon: "📄",
      desc: "Preserve headings, bold, italic, font sizes",
      detail: "Best for documents with structure. Keeps text formatting.",
    },
    {
      key: "image",
      label: "Image + Text",
      icon: "🖼️",
      desc: "Full page images with text layer",
      detail: "Best for complex layouts. Largest file size.",
    },
  ];

  return (
    <ToolLayout
      title="PDF to Word"
      description="Convert your PDF document to an editable Word file (.docx)"
    >
      {/* Upload area */}
      {!file ? (
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-xl p-16 text-center cursor-pointer
            transition-colors duration-200
            ${
              isDragActive
                ? "border-blue-500 bg-blue-50"
                : "border-blue-400 bg-gray-100 hover:bg-gray-50"
            }
          `}
        >
          <input {...getInputProps()} />
          <div className="text-5xl mb-4">📄</div>
          <p className="font-medium">Drag & drop a PDF file here</p>
          <p className="text-gray-500 mt-2">or click to select file</p>
        </div>
      ) : (
        <div className="bg-white border rounded-lg p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📄</span>
              </div>
              <div>
                <p className="font-medium">{file.name}</p>
                <p className="text-sm text-gray-400">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            <button
              onClick={removeFile}
              className="text-red-500 hover:text-red-700 text-sm underline"
            >
              Remove
            </button>
          </div>
        </div>
      )}

      {file && (
        <>
          {/* Conversion mode */}
          <div className="mt-6 bg-white border rounded-lg p-5">
            <p className="text-sm font-medium text-gray-700 mb-4">
              Conversion Mode
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {modes.map((m) => (
                <button
                  key={m.key}
                  onClick={() => setMode(m.key)}
                  className={`p-4 rounded-lg border-2 text-left transition-all
                    ${
                      mode === m.key
                        ? "border-blue-500 bg-blue-50 shadow-md"
                        : "border-gray-200 bg-white hover:border-gray-400"
                    }`}
                >
                  <span className="text-2xl">{m.icon}</span>
                  <p className="font-medium text-sm mt-2">{m.label}</p>
                  <p className="text-xs text-gray-500 mt-1">{m.desc}</p>
                  <p className="text-xs text-gray-400 mt-2 italic">
                    {m.detail}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Info box */}
          <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-xs text-yellow-700">
              <strong>Note:</strong> Client-side PDF to Word conversion works
              best with text-based PDFs. Scanned documents (image PDFs) may
              produce limited results. For best accuracy with scanned PDFs, use
              the "Image + Text" mode.
            </p>
          </div>

          {/* Convert button */}
          <div className="mt-6 flex items-center gap-4">
            <button
              onClick={handleConvert}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700
                         font-medium transition-colors"
            >
              Convert to Word
            </button>

            <button
              onClick={removeFile}
              className="text-gray-500 hover:text-red-500 text-sm underline transition-colors"
            >
              Start over
            </button>
          </div>
        </>
      )}
    </ToolLayout>
  );
}
