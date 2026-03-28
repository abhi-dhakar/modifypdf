"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import FileUploader from "@/components/FileUploader";
import SortableFileList from "@/components/SortableFileList";
import { setStoredFiles } from "@/lib/fileStore";

export default function MergePdfClient() {
  const [files, setFiles] = useState([]);
  const router = useRouter();

  const handleMerge = () => {
    if (files.length < 2) {
      alert("Upload at least 2 PDFs");
      return;
    }
    setStoredFiles(files);
    router.push("/merge-pdf/processing");
  };

  return (
    <>
      <FileUploader
        accept={{ "application/pdf": [] }}
        files={files}
        setFiles={setFiles}
      />

      <SortableFileList files={files} setFiles={setFiles} />

      {files.length > 1 && (
        <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
          <button
            onClick={handleMerge}
            className="bg-blue-600 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg
                       hover:bg-blue-700 font-medium transition-colors touch-manipulation
                       text-sm sm:text-base"
          >
            Merge {files.length} PDFs
          </button>
          <button
            onClick={() => setFiles([])}
            className="text-gray-500 hover:text-red-500 text-sm underline transition-colors touch-manipulation"
          >
            Clear all
          </button>
        </div>
      )}
    </>
  );
}
