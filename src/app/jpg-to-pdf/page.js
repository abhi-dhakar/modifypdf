// src/app/jpg-to-pdf/page.js
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ToolLayout from "@/components/ToolLayout";
import SortableImageList from "@/components/SortableImageList";
import { setStoredFiles, setJpgToPdfSettings } from "@/lib/fileStore";

export default function JpgToPDF() {
  const [files, setFiles] = useState([]);
  const [rotations, setRotations] = useState({});
  const [pageSize, setPageSize] = useState("fit");
  const [orientation, setOrientation] = useState("auto");
  const [margin, setMargin] = useState(0);
  const router = useRouter();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      setFiles((prev) => [...prev, ...acceptedFiles]);
    },
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
    },
    multiple: true,
  });

  const handleConvert = () => {
    if (files.length === 0) {
      alert("Upload at least one image");
      return;
    }

    setStoredFiles(files);
    setJpgToPdfSettings({
      pageSize,
      orientation,
      margin,
      rotations,
    });

    router.push("/jpg-to-pdf/processing");
  };

  return (
    <ToolLayout
      title="JPG to PDF"
      description="Convert JPG and PNG images into a PDF document."
    >
      {/* Upload area */}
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
        <div className="text-5xl mb-4">🖼️</div>
        <p className="font-medium">
          {files.length > 0 ? "Add more images" : "Drag & drop images here"}
        </p>
        <p className="text-gray-500 mt-2">Supports JPG, JPEG, PNG</p>
      </div>

      {/* Sortable image list */}
      <SortableImageList
        files={files}
        setFiles={setFiles}
        rotations={rotations}
        setRotations={setRotations}
      />

      {/* Settings */}
      {files.length > 0 && (
        <div className="mt-6 bg-white border rounded-lg p-5">
          <p className="text-sm font-medium text-gray-700 mb-4">Settings</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Page size */}
            <div>
              <label className="text-xs text-gray-500 block mb-1">
                Page Size
              </label>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none
                           focus:ring-2 focus:ring-blue-400"
              >
                <option value="fit">Fit to Image</option>
                <option value="a4">A4</option>
                <option value="letter">Letter</option>
              </select>
            </div>

            {/* Orientation */}
            <div>
              <label className="text-xs text-gray-500 block mb-1">
                Orientation
              </label>
              <select
                value={orientation}
                onChange={(e) => setOrientation(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none
                           focus:ring-2 focus:ring-blue-400"
                disabled={pageSize === "fit"}
              >
                <option value="auto">Auto</option>
                <option value="portrait">Portrait</option>
                <option value="landscape">Landscape</option>
              </select>
            </div>

            {/* Margin */}
            <div>
              <label className="text-xs text-gray-500 block mb-1">
                Margin: {margin}px
              </label>
              <input
                type="range"
                min="0"
                max="50"
                value={margin}
                onChange={(e) => setMargin(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        </div>
      )}

      {/* Convert button */}
      {files.length > 0 && (
        <div className="mt-6 flex items-center gap-4">
          <button
            onClick={handleConvert}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700
                       font-medium transition-colors"
          >
            Convert {files.length} Image{files.length !== 1 ? "s" : ""} to PDF
          </button>

          <button
            onClick={() => {
              setFiles([]);
              setRotations({});
            }}
            className="text-gray-500 hover:text-red-500 text-sm underline transition-colors"
          >
            Clear all
          </button>
        </div>
      )}
    </ToolLayout>
  );
}
