// src/app/rotate-pdf/page.js
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ToolLayout from "@/components/ToolLayout";
import RotatePageSelector from "@/components/RotatePageSelector";
import { setStoredFiles, setRotateSettings } from "@/lib/fileStore";

export default function RotatePDF() {
  const [file, setFile] = useState(null);
  const [rotations, setRotations] = useState({});
  const router = useRouter();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setFile(acceptedFiles[0]);
        setRotations({});
      }
    },
    accept: { "application/pdf": [] },
    multiple: false,
  });

  const handleRotate = () => {
    if (!file) {
      alert("Upload a PDF first");
      return;
    }

    if (Object.keys(rotations).length === 0) {
      alert("Rotate at least one page");
      return;
    }

    setStoredFiles([file]);
    setRotateSettings({ rotations });

    router.push("/rotate-pdf/processing");
  };

  const removeFile = () => {
    setFile(null);
    setRotations({});
  };

  const rotatedCount = Object.keys(rotations).length;

  return (
    <ToolLayout
      title="Rotate PDF"
      description="Rotate individual pages or all pages of your PDF."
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
          <div className="text-5xl mb-4">☁️</div>
          <p className="font-medium">Drag & drop a PDF file here</p>
          <p className="text-gray-500 mt-2">or click to select file</p>
        </div>
      ) : (
        <div className="bg-white border rounded-lg p-4 flex items-center justify-between">
          <div>
            <p className="font-medium">{file.name}</p>
            <p className="text-sm text-gray-400">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
          <button
            onClick={removeFile}
            className="text-red-500 hover:text-red-700 text-sm underline"
          >
            Remove
          </button>
        </div>
      )}

      {file && (
        <>
          {/* Rotate page selector */}
          <RotatePageSelector
            file={file}
            rotations={rotations}
            setRotations={setRotations}
          />

          {/* Rotate button */}
          <div className="mt-6 flex items-center gap-4">
            <button
              onClick={handleRotate}
              disabled={rotatedCount === 0}
              className={`px-6 py-3 rounded-lg font-medium transition-colors
                ${
                  rotatedCount > 0
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-blue-600 text-white opacity-40 cursor-not-allowed"
                }`}
            >
              Apply Rotation ({rotatedCount} page{rotatedCount !== 1 ? "s" : ""}
              )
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
