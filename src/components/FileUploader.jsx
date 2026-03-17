// src/components/FileUploader.jsx
"use client";

import { useDropzone } from "react-dropzone";

export default function FileUploader({ accept, files, setFiles }) {
  const onDrop = (acceptedFiles) => {
    setFiles((prev) => [...prev, ...acceptedFiles]);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    multiple: true,
  });

  return (
    <div
      {...getRootProps()}
      className={`
        border-2 border-dashed rounded-xl cursor-pointer
        p-8 sm:p-12 lg:p-16 text-center
        transition-colors duration-200
        ${
          isDragActive
            ? "border-blue-500 bg-blue-50"
            : "border-blue-400 bg-gray-100 hover:bg-gray-50"
        }
      `}
    >
      <input {...getInputProps()} />
      <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">☁️</div>
      <p className="font-medium text-sm sm:text-base">
        {files.length > 0 ? "Add more files" : "Drag & drop files here"}
      </p>
      <p className="text-gray-500 mt-2 text-xs sm:text-sm">
        or tap to select files
      </p>

      {/* Mobile tap hint — only shown on touch devices */}
      <p className="sm:hidden text-xs text-blue-500 mt-3 font-medium">
        Tap anywhere to browse
      </p>
    </div>
  );
}
