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
      <div className="text-5xl mb-4">☁️</div>
      <p className="font-medium">
        {files.length > 0 ? "Add more PDF files" : "Drag & drop PDF files here"}
      </p>
      <p className="text-gray-500 mt-2">or click to select files</p>
    </div>
  );
}
