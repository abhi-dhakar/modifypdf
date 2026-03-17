// src/components/PageSelector.jsx
"use client";

import { useState, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const RANGE_COLORS = [
  {
    border: "border-blue-500",
    bg: "bg-blue-50",
    badge: "bg-blue-600",
    text: "text-blue-700",
  },
  {
    border: "border-green-500",
    bg: "bg-green-50",
    badge: "bg-green-600",
    text: "text-green-700",
  },
  {
    border: "border-purple-500",
    bg: "bg-purple-50",
    badge: "bg-purple-600",
    text: "text-purple-700",
  },
  {
    border: "border-orange-500",
    bg: "bg-orange-50",
    badge: "bg-orange-600",
    text: "text-orange-700",
  },
  {
    border: "border-pink-500",
    bg: "bg-pink-50",
    badge: "bg-pink-600",
    text: "text-pink-700",
  },
  {
    border: "border-teal-500",
    bg: "bg-teal-50",
    badge: "bg-teal-600",
    text: "text-teal-700",
  },
];

export default function PageSelector({
  file,
  mode = "extract",
  selectedPages,
  setSelectedPages,
  ranges = [],
  setRanges,
}) {
  const [numPages, setNumPages] = useState(null);
  const [fileUrl, setFileUrl] = useState(null);
  const [rangeStart, setRangeStart] = useState(null);
  const [hoverPage, setHoverPage] = useState(null);

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setFileUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => {
    setRangeStart(null);
  }, [mode]);

  const handleExtractClick = (pageIndex) => {
    setSelectedPages((prev) =>
      prev.includes(pageIndex)
        ? prev.filter((p) => p !== pageIndex)
        : [...prev, pageIndex],
    );
  };

  const handleRangeClick = (pageIndex) => {
    if (rangeStart === null) {
      setRangeStart(pageIndex);
    } else {
      const start = Math.min(rangeStart, pageIndex);
      const end = Math.max(rangeStart, pageIndex);
      setRanges((prev) => [...prev, { start, end }]);
      setRangeStart(null);
      setHoverPage(null);
    }
  };

  const handlePageClick = (pageIndex) => {
    if (mode === "extract") handleExtractClick(pageIndex);
    else if (mode === "ranges") handleRangeClick(pageIndex);
  };

  const isInActivePreview = (pageIndex) => {
    if (mode !== "ranges" || rangeStart === null || hoverPage === null)
      return false;
    const min = Math.min(rangeStart, hoverPage);
    const max = Math.max(rangeStart, hoverPage);
    return pageIndex >= min && pageIndex <= max;
  };

  const getSavedRangeIndex = (pageIndex) => {
    for (let i = 0; i < ranges.length; i++) {
      if (pageIndex >= ranges[i].start && pageIndex <= ranges[i].end) return i;
    }
    return -1;
  };

  const getSelectionOrder = (pageIndex) => {
    if (mode !== "extract") return null;
    const position = selectedPages.indexOf(pageIndex);
    return position === -1 ? null : position + 1;
  };

  const selectAll = () => {
    if (!numPages) return;
    setSelectedPages(Array.from({ length: numPages }, (_, i) => i));
  };

  const deselectAll = () => {
    setSelectedPages([]);
    setRangeStart(null);
  };

  const cancelRangeStart = () => {
    setRangeStart(null);
    setHoverPage(null);
  };

  const getCardStyles = (pageIndex) => {
    if (mode === "extract") {
      return getSelectionOrder(pageIndex) !== null
        ? "border-blue-500 bg-blue-50 shadow-md"
        : "border-gray-200 bg-white hover:border-gray-400 hover:shadow-sm";
    }
    if (rangeStart === pageIndex)
      return "border-blue-600 bg-blue-100 shadow-md ring-2 ring-blue-400";
    if (isInActivePreview(pageIndex))
      return "border-blue-400 bg-blue-50 shadow-sm";
    const rangeIdx = getSavedRangeIndex(pageIndex);
    if (rangeIdx !== -1) {
      const color = RANGE_COLORS[rangeIdx % RANGE_COLORS.length];
      return `${color.border} ${color.bg} shadow-sm`;
    }
    return "border-gray-200 bg-white hover:border-gray-400 hover:shadow-sm";
  };

  const getBadge = (pageIndex) => {
    if (mode === "extract") {
      const order = getSelectionOrder(pageIndex);
      if (order !== null)
        return {
          show: true,
          text: order,
          style: "bg-blue-600 border-blue-600 text-white",
        };
      return { show: true, text: "", style: "bg-white border-gray-300" };
    }
    if (rangeStart === pageIndex)
      return {
        show: true,
        text: "S",
        style: "bg-blue-600 border-blue-600 text-white",
      };
    if (
      rangeStart !== null &&
      hoverPage === pageIndex &&
      hoverPage !== rangeStart
    )
      return {
        show: true,
        text: "E",
        style: "bg-blue-500 border-blue-500 text-white",
      };
    const rangeIdx = getSavedRangeIndex(pageIndex);
    if (rangeIdx !== -1) {
      const color = RANGE_COLORS[rangeIdx % RANGE_COLORS.length];
      return {
        show: true,
        text: rangeIdx + 1,
        style: `${color.badge} border-transparent text-white`,
      };
    }
    return { show: true, text: "", style: "bg-white border-gray-300" };
  };

  if (!fileUrl) return null;

  return (
    <div className="mt-6">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <p className="text-sm text-gray-600">
          {numPages ? `${numPages} pages` : "Loading..."}

          {mode === "extract" && selectedPages.length > 0 && (
            <span className="ml-2 text-blue-600 font-medium">
              — {selectedPages.length} selected
            </span>
          )}
          {mode === "ranges" && rangeStart === null && ranges.length === 0 && (
            <span className="ml-2 text-gray-400">— Tap a start page</span>
          )}
          {mode === "ranges" && rangeStart !== null && (
            <span className="ml-2 text-blue-600 font-medium">
              — Now tap the end page
            </span>
          )}
          {mode === "ranges" && rangeStart === null && ranges.length > 0 && (
            <span className="ml-2 text-green-600 font-medium">
              — {ranges.length} range{ranges.length !== 1 ? "s" : ""} added
            </span>
          )}
        </p>

        <div className="flex gap-3">
          {mode === "extract" && numPages && (
            <>
              <button
                onClick={selectAll}
                className="text-sm text-blue-600 hover:underline touch-manipulation"
              >
                Select all
              </button>
              <button
                onClick={deselectAll}
                className="text-sm text-red-500 hover:underline touch-manipulation"
              >
                Deselect all
              </button>
            </>
          )}
          {mode === "ranges" && rangeStart !== null && (
            <button
              onClick={cancelRangeStart}
              className="text-sm text-red-500 hover:underline touch-manipulation"
            >
              Cancel selection
            </button>
          )}
        </div>
      </div>

      {/* Saved ranges pills */}
      {mode === "ranges" && ranges.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {ranges.map((range, i) => {
            const color = RANGE_COLORS[i % RANGE_COLORS.length];
            return (
              <div
                key={i}
                className={`inline-flex items-center gap-2 border rounded-full px-3 py-1 ${color.bg} ${color.border}`}
              >
                <span
                  className={`w-5 h-5 rounded-full ${color.badge} text-white text-xs flex items-center justify-center font-bold`}
                >
                  {i + 1}
                </span>
                <span
                  className={`text-xs sm:text-sm font-medium ${color.text}`}
                >
                  Pg {range.start + 1}–{range.end + 1}
                </span>
                <button
                  onClick={() =>
                    setRanges((prev) => prev.filter((_, idx) => idx !== i))
                  }
                  className="text-gray-400 hover:text-red-500 ml-1 touch-manipulation"
                >
                  ×
                </button>
              </div>
            );
          })}
          <button
            onClick={() => setRanges([])}
            className="text-sm text-red-500 hover:underline self-center ml-2 touch-manipulation"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Page grid */}
      <Document
        file={fileUrl}
        onLoadSuccess={({ numPages }) => setNumPages(numPages)}
        loading={
          <div className="w-full h-36 sm:h-48 bg-gray-100 rounded-lg animate-pulse flex items-center justify-center">
            <span className="text-gray-400 text-sm">Loading PDF...</span>
          </div>
        }
      >
        {numPages && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {Array.from({ length: numPages }, (_, i) => {
              const badge = getBadge(i);
              return (
                <div
                  key={i}
                  onClick={() => handlePageClick(i)}
                  onMouseEnter={() => setHoverPage(i)}
                  onMouseLeave={() => setHoverPage(null)}
                  className={`
                    relative cursor-pointer rounded-lg border-2 transition-all duration-150
                    select-none overflow-hidden touch-manipulation
                    ${getCardStyles(i)}
                  `}
                >
                  {/* Badge */}
                  {badge.show && (
                    <div
                      className={`absolute top-1 right-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 z-10
                      flex items-center justify-center text-xs font-bold ${badge.style}`}
                    >
                      {badge.text}
                    </div>
                  )}

                  {/* Page thumbnail — smaller on mobile */}
                  <div className="w-full pointer-events-none p-1.5 sm:p-2">
                    <Page
                      pageNumber={i + 1}
                      width={90}
                      renderTextLayer={false}
                      renderAnnotationLayer={false}
                      className="mx-auto"
                    />
                  </div>

                  {/* Page number */}
                  <p className="text-xs text-center py-1.5 sm:py-2 font-medium text-gray-600 border-t">
                    Page {i + 1}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </Document>
    </div>
  );
}
