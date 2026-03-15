// src/app/merge-pdf/page.js
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import FileUploader from "@/components/FileUploader";
import SortableFileList from "@/components/SortableFileList";
import { setStoredFiles } from "@/lib/fileStore";

export default function MergePDF() {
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
    <ToolLayout
      title="Merge PDF"
      description="Combine multiple PDF files into one document. Drag to reorder before merging."
    >
      {/* Upload area */}
      <FileUploader
        accept={{ "application/pdf": [] }}
        files={files}
        setFiles={setFiles}
      />

      {/* Sortable file list with previews */}
      <SortableFileList files={files} setFiles={setFiles} />

      {/* Merge button */}
      {files.length > 1 && (
        <div className="mt-6 flex items-center gap-4">
          <button
            onClick={handleMerge}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700
                       font-medium transition-colors"
          >
            Merge {files.length} PDFs
          </button>

          <button
            onClick={() => setFiles([])}
            className="text-gray-500 hover:text-red-500 text-sm underline transition-colors"
          >
            Clear all
          </button>
        </div>
      )}
    </ToolLayout>
  );
}
