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
  const [thumbWidth, setThumbWidth] = useState(100);

  // Responsive thumbnail width
  useEffect(() => {
    const update = () => setThumbWidth(window.innerWidth < 640 ? 80 : 130);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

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
      const normalized = ((newRotation % 360) + 360) % 360;
      const updated = { ...prev };
      if (normalized === 0) delete updated[pageIndex];
      else updated[pageIndex] = normalized;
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
        if (normalized === 0) delete updated[i];
        else updated[i] = normalized;
      }
      return updated;
    });
  };

  const resetAll = () => setRotations({});

  const getRotationLabel = (pageIndex) => {
    const rotation = rotations[pageIndex] || 0;
    return rotation === 0 ? null : `${rotation}°`;
  };

  const rotatedCount = Object.keys(rotations).length;

  if (!fileUrl) return null;

  return (
    <div className="mt-6">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <p className="text-sm text-nb-ink-soft">
          {numPages ? `${numPages} pages` : "Loading..."}
          {rotatedCount > 0 && (
            <span className="ml-2 text-nb-ink font-medium">
              — {rotatedCount} page{rotatedCount !== 1 ? "s" : ""} rotated
            </span>
          )}
        </p>

        {numPages && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => rotateAll("ccw")}
              className="flex items-center gap-1 border-2 border-nb-ink bg-nb-paper px-2.5 py-1.5 text-xs hover:bg-nb-lemon sm:px-3 sm:text-sm transition-colors touch-manipulation"
            >
              <RotateCcw size={13} />
              All Left
            </button>
            <button
              onClick={() => rotateAll("cw")}
              className="flex items-center gap-1 border-2 border-nb-ink bg-nb-paper px-2.5 py-1.5 text-xs hover:bg-nb-lemon sm:px-3 sm:text-sm transition-colors touch-manipulation"
            >
              <RotateCw size={13} />
              All Right
            </button>
            {rotatedCount > 0 && (
              <button
                onClick={resetAll}
                className="text-xs sm:text-sm text-nb-coral-deep hover:underline touch-manipulation"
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
          <div
            className="w-full h-36 sm:h-48 bg-nb-cream-deep animate-pulse flex items-center justify-center"
          >
            <span className="text-nb-ink-soft/65 text-sm">Loading PDF...</span>
          </div>
        }
      >
        {numPages && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {Array.from({ length: numPages }, (_, i) => {
              const rotation = rotations[i] || 0;
              const isRotated = rotation !== 0;
              const label = getRotationLabel(i);

              return (
                <div
                  key={i}
                  className={`relative select-none overflow-hidden border-[3px] border-nb-ink transition-all duration-150 ${ isRotated ? "bg-nb-lemon shadow-nb" : "bg-nb-paper shadow-nb-xs hover:shadow-nb-sm" }`}
                >
                  {/* Rotation badge */}
                  {isRotated && (
                    <div
                      className="absolute right-1.5 top-1.5 z-10 border-2 border-nb-ink bg-nb-lemon px-1.5 py-0.5 font-mono text-[10px] font-bold text-nb-ink"
                    >
                      {label}
                    </div>
                  )}

                  {/* Page thumbnail */}
                  <div
                    className="w-full pointer-events-none p-1.5 sm:p-2 flex items-center justify-center min-h-[120px] sm:min-h-[180px]"
                  >
                    <div
                      style={{ transform: `rotate(${rotation}deg)` }}
                      className="transition-transform duration-300"
                    >
                      <Page
                        pageNumber={i + 1}
                        width={
                          rotation === 90 || rotation === 270
                            ? thumbWidth * 0.75
                            : thumbWidth
                        }
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                      />
                    </div>
                  </div>

                  {/* Page number */}
                  <p className="border-y-[3px] border-nb-ink bg-nb-paper py-1.5 text-center font-mono text-[10px] font-bold uppercase tracking-wider text-nb-ink-soft">
                    Page {i + 1}
                  </p>

                  {/* Rotate buttons — larger tap targets on mobile */}
                  <div className="flex">
                    <button
                      onClick={() => rotatePage(i, "ccw")}
                      className="flex flex-1 touch-manipulation items-center justify-center gap-1 border-r-2 border-nb-ink py-2 text-nb-ink-soft/75 transition-colors hover:bg-nb-cream-deep hover:text-nb-ink"
                    >
                      <RotateCcw size={13} />
                      <span className="text-xs">Left</span>
                    </button>
                    <button
                      onClick={() => rotatePage(i, "cw")}
                      className="flex flex-1 touch-manipulation items-center justify-center gap-1 py-2 text-nb-ink-soft/75 transition-colors hover:bg-nb-cream-deep hover:text-nb-ink"
                    >
                      <RotateCw size={13} />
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
