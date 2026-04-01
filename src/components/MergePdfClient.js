// src/components/MergePdfClient.jsx
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import SortableFileList from "@/components/SortableFileList";
import { setStoredFiles } from "@/lib/fileStore";
import { useDropzone } from "react-dropzone";
import { Combine, Loader2, UploadCloud, FilePlus2 } from "lucide-react";

export default function MergePdfClient() {
  const [files, setFiles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // ✅ FIXED: Integrated useDropzone directly to add the button
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      setFiles((prevFiles) => [...prevFiles, ...acceptedFiles]);
    },
    accept: { "application/pdf": [".pdf"] },
    multiple: true,
  });

  const handleMerge = () => {
    if (files.length < 2) {
      alert("Please upload at least 2 PDF files to merge.");
      return;
    }
    setIsLoading(true);
    setStoredFiles(files);
    router.push("/merge-pdf/processing");
  };

  return (
    <div className="w-full text-left">
      {/* ✅ FIXED: Replaced FileUploader with a custom Dropzone that includes the button */}
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-2xl cursor-pointer
          p-10 sm:p-16 lg:p-20 text-center flex flex-col items-center justify-center
          transition-colors duration-200 min-h-[250px]
          ${
            isDragActive
              ? "border-blue-500 bg-blue-50"
              : "border-gray-300 bg-gray-50 hover:bg-gray-100"
          }
        `}
      >
        <input {...getInputProps()} aria-label="Upload PDF files" />
        <div className="w-16 h-16 bg-white border border-gray-200 text-[#7AAACE] rounded-2xl flex items-center justify-center mb-4 shadow-sm">
          <UploadCloud size={30} strokeWidth={2} />
        </div>
        <p className="font-bold text-lg sm:text-xl text-gray-900 mb-2">
          {files.length > 0 ? "Add more files" : "Drag & drop PDF files here"}
        </p>
        <p className="text-gray-500 text-sm sm:text-base mb-6">
          or click the button below to browse
        </p>

        {/* ✅ FIXED: The missing "Select PDF Files" button is now here! */}
        <button
          type="button"
          className="bg-[#7AAACE] text-black px-8 py-3 rounded-xl text-sm sm:text-base font-bold shadow-md pointer-events-none min-h-[48px] flex items-center gap-2"
        >
          <FilePlus2 size={20} />
          Select PDF Files
        </button>
      </div>

      {files.length > 0 && (
        <div className="mt-6">
          <SortableFileList files={files} setFiles={setFiles} />
        </div>
      )}

      {files.length > 1 && (
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <button
            onClick={handleMerge}
            disabled={isLoading}
            className={`w-full sm:w-auto px-8 py-4 min-h-[54px] rounded-xl font-bold text-base transition-all touch-manipulation shadow-md flex items-center justify-center gap-2
              ${
                isLoading
                  ? "bg-blue-300 text-white cursor-wait"
                  : "bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98]"
              }`}
          >
            {isLoading ? (
              <Loader2 size={22} className="animate-spin" />
            ) : (
              <Combine size={22} />
            )}
            {isLoading ? "Preparing..." : `Merge ${files.length} PDFs`}
          </button>
          <button
            onClick={() => setFiles([])}
            className="text-gray-500 hover:text-red-600 font-bold text-sm underline transition-colors touch-manipulation min-h-[48px] px-4"
          >
            Clear all files
          </button>
        </div>
      )}
    </div>
  );
}
