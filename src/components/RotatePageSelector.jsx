// src/components/RotatePageSelector.jsx
"use client";

import { useState, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { RotateCw, RotateCcw } from "lucide-react";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function RotatePageSelector({ file, rotations, setRotations }) {
  const [numPages, setNumPages] = useState(null);
  const [fileUrl, setFileUrl] = useState(null);

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setFileUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const rotatePage = (pageIndex, direction) => {
    setRotations((prev) => {
      const current = prev[pageIndex] || 0;
      const newRotation = direction === "cw" ? current + 90 : current - 90;

      // Normalize to 0, 90, 180, 270
      const normalized = ((newRotation % 360) + 360) % 360;

      const updated = { ...prev };

      if (normalized === 0) {
        delete updated[pageIndex];
      } else {
        updated[pageIndex] = normalized;
      }

      return updated;
    });
  };

  const rotateAll = (direction) => {
    if (!numPages) return;
    setRotations((prev) => {
      const updated = { ...prev };
      for (let i = 0; i < numPages; i++) {
        const current = updated[i] || 0;
        const newRotation = direction === "cw" ? current + 90 : current - 90;
        const normalized = ((newRotation % 360) + 360) % 360;

        if (normalized === 0) {
          delete updated[i];
        } else {
          updated[i] = normalized;
        }
      }
      return updated;
    });
  };

  const resetAll = () => {
    setRotations({});
  };

  const getRotationLabel = (pageIndex) => {
    const rotation = rotations[pageIndex] || 0;
    if (rotation === 0) return null;
    return `${rotation}°`;
  };

  const rotatedCount = Object.keys(rotations).length;

  if (!fileUrl) return null;

  return (
    <div className="mt-6">
      {/* Controls */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <p className="text-sm text-gray-600">
          {numPages ? `${numPages} pages` : "Loading..."}
          {rotatedCount > 0 && (
            <span className="ml-2 text-blue-600 font-medium">
              — {rotatedCount} page{rotatedCount !== 1 ? "s" : ""} rotated
            </span>
          )}
        </p>

        {numPages && (
          <div className="flex gap-2">
            <button
              onClick={() => rotateAll("ccw")}
              className="flex items-center gap-1 text-sm bg-gray-100 hover:bg-gray-200
                         px-3 py-1.5 rounded-lg transition-colors"
            >
              <RotateCcw size={14} />
              All Left
            </button>
            <button
              onClick={() => rotateAll("cw")}
              className="flex items-center gap-1 text-sm bg-gray-100 hover:bg-gray-200
                         px-3 py-1.5 rounded-lg transition-colors"
            >
              <RotateCw size={14} />
              All Right
            </button>
            {rotatedCount > 0 && (
              <button
                onClick={resetAll}
                className="text-sm text-red-500 hover:underline ml-2"
              >
                Reset all
              </button>
            )}
          </div>
        )}
      </div>

      {/* Page grid */}
      <Document
        file={fileUrl}
        onLoadSuccess={({ numPages }) => setNumPages(numPages)}
        loading={
          <div className="w-full h-48 bg-gray-100 rounded-lg animate-pulse flex items-center justify-center">
            <span className="text-gray-400">Loading PDF...</span>
          </div>
        }
      >
        {numPages && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: numPages }, (_, i) => {
              const rotation = rotations[i] || 0;
              const isRotated = rotation !== 0;
              const label = getRotationLabel(i);

              return (
                <div
                  key={i}
                  className={`
                    relative rounded-lg border-2 overflow-hidden select-none
                    transition-all duration-200
                    ${
                      isRotated
                        ? "border-blue-500 bg-blue-50 shadow-md"
                        : "border-gray-200 bg-white"
                    }
                  `}
                >
                  {/* Rotation badge */}
                  {isRotated && (
                    <div
                      className="absolute top-1 right-1 bg-blue-600 text-white
                                    rounded-full px-2 py-0.5 text-[10px] font-bold z-10"
                    >
                      {label}
                    </div>
                  )}

                  {/* Page thumbnail with rotation */}
                  <div className="w-full pointer-events-none p-2 flex items-center justify-center min-h-[180px]">
                    <div
                      style={{ transform: `rotate(${rotation}deg)` }}
                      className="transition-transform duration-300"
                    >
                      <Page
                        pageNumber={i + 1}
                        width={rotation === 90 || rotation === 270 ? 100 : 130}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                      />
                    </div>
                  </div>

                  {/* Page number */}
                  <p className="text-xs text-center py-1 font-medium text-gray-600 border-t border-b">
                    Page {i + 1}
                  </p>

                  {/* Rotate buttons */}
                  <div className="flex">
                    <button
                      onClick={() => rotatePage(i, "ccw")}
                      className="flex-1 flex items-center justify-center gap-1 py-2
                                 text-gray-500 hover:bg-gray-100 hover:text-blue-600
                                 transition-colors border-r"
                    >
                      <RotateCcw size={14} />
                      <span className="text-xs">Left</span>
                    </button>

                    <button
                      onClick={() => rotatePage(i, "cw")}
                      className="flex-1 flex items-center justify-center gap-1 py-2
                                 text-gray-500 hover:bg-gray-100 hover:text-blue-600
                                 transition-colors"
                    >
                      <RotateCw size={14} />
                      <span className="text-xs">Right</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Document>
    </div>
  );
}
