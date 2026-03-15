// src/components/PageSelector.jsx
"use client";

import { useState, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

// Colors for different ranges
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

  // Reset range start when mode changes
  useEffect(() => {
    setRangeStart(null);
  }, [mode]);

  // ===== EXTRACT MODE =====
  const handleExtractClick = (pageIndex) => {
    setSelectedPages((prev) => {
      if (prev.includes(pageIndex)) {
        return prev.filter((p) => p !== pageIndex);
      }
      return [...prev, pageIndex];
    });
  };

  // ===== RANGE MODE =====
  const handleRangeClick = (pageIndex) => {
    if (rangeStart === null) {
      // First click — set start
      setRangeStart(pageIndex);
    } else {
      // Second click — save range and reset
      const start = Math.min(rangeStart, pageIndex);
      const end = Math.max(rangeStart, pageIndex);

      setRanges((prev) => [...prev, { start, end }]);
      setRangeStart(null);
      setHoverPage(null);
    }
  };

  const handlePageClick = (pageIndex) => {
    if (mode === "extract") {
      handleExtractClick(pageIndex);
    } else if (mode === "ranges") {
      handleRangeClick(pageIndex);
    }
  };

  // Check if page is in the live preview range (between start and hover)
  const isInActivePreview = (pageIndex) => {
    if (mode !== "ranges" || rangeStart === null || hoverPage === null)
      return false;
    const min = Math.min(rangeStart, hoverPage);
    const max = Math.max(rangeStart, hoverPage);
    return pageIndex >= min && pageIndex <= max;
  };

  // Check if page belongs to a saved range — returns range index or -1
  const getSavedRangeIndex = (pageIndex) => {
    for (let i = 0; i < ranges.length; i++) {
      if (pageIndex >= ranges[i].start && pageIndex <= ranges[i].end) {
        return i;
      }
    }
    return -1;
  };

  // Get extract order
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

  // Get card styles based on state
  const getCardStyles = (pageIndex) => {
    // Extract mode
    if (mode === "extract") {
      const order = getSelectionOrder(pageIndex);
      if (order !== null) {
        return "border-blue-500 bg-blue-50 shadow-md";
      }
      return "border-gray-200 bg-white hover:border-gray-400 hover:shadow-sm";
    }

    // Range mode — check if this is the active start
    if (rangeStart === pageIndex) {
      return "border-blue-600 bg-blue-100 shadow-md ring-2 ring-blue-400";
    }

    // Range mode — check live preview
    if (isInActivePreview(pageIndex)) {
      return "border-blue-400 bg-blue-50 shadow-sm";
    }

    // Range mode — check saved ranges
    const rangeIdx = getSavedRangeIndex(pageIndex);
    if (rangeIdx !== -1) {
      const color = RANGE_COLORS[rangeIdx % RANGE_COLORS.length];
      return `${color.border} ${color.bg} shadow-sm`;
    }

    return "border-gray-200 bg-white hover:border-gray-400 hover:shadow-sm";
  };

  // Get badge content and style
  const getBadge = (pageIndex) => {
    // Extract mode
    if (mode === "extract") {
      const order = getSelectionOrder(pageIndex);
      if (order !== null) {
        return {
          show: true,
          text: order,
          style: "bg-blue-600 border-blue-600 text-white",
        };
      }
      return { show: true, text: "", style: "bg-white border-gray-300" };
    }

    // Range mode — active start
    if (rangeStart === pageIndex) {
      return {
        show: true,
        text: "S",
        style: "bg-blue-600 border-blue-600 text-white",
      };
    }

    // Range mode — live preview end
    if (
      rangeStart !== null &&
      hoverPage === pageIndex &&
      hoverPage !== rangeStart
    ) {
      return {
        show: true,
        text: "E",
        style: "bg-blue-500 border-blue-500 text-white",
      };
    }

    // Range mode — saved range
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
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-600">
          {numPages ? `${numPages} pages` : "Loading..."}

          {mode === "extract" && selectedPages.length > 0 && (
            <span className="ml-2 text-blue-600 font-medium">
              — {selectedPages.length} selected
            </span>
          )}

          {mode === "ranges" && rangeStart === null && ranges.length === 0 && (
            <span className="ml-2 text-gray-400">— Click a start page</span>
          )}

          {mode === "ranges" && rangeStart !== null && (
            <span className="ml-2 text-blue-600 font-medium">
              — Now click the end page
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
                className="text-sm text-blue-600 hover:underline"
              >
                Select all
              </button>
              <button
                onClick={deselectAll}
                className="text-sm text-red-500 hover:underline"
              >
                Deselect all
              </button>
            </>
          )}

          {mode === "ranges" && rangeStart !== null && (
            <button
              onClick={cancelRangeStart}
              className="text-sm text-red-500 hover:underline"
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
                <span className={`text-sm font-medium ${color.text}`}>
                  Page {range.start + 1} — {range.end + 1}
                </span>
                <button
                  onClick={() =>
                    setRanges((prev) => prev.filter((_, idx) => idx !== i))
                  }
                  className="text-gray-400 hover:text-red-500 ml-1"
                >
                  ×
                </button>
              </div>
            );
          })}

          <button
            onClick={() => setRanges([])}
            className="text-sm text-red-500 hover:underline self-center ml-2"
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
          <div className="w-full h-48 bg-gray-100 rounded-lg animate-pulse flex items-center justify-center">
            <span className="text-gray-400">Loading PDF...</span>
          </div>
        }
      >
        {numPages && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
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
                    select-none overflow-hidden
                    ${getCardStyles(i)}
                  `}
                >
                  {/* Badge */}
                  {badge.show && (
                    <div
                      className={`absolute top-1 right-1 w-6 h-6 rounded-full border-2 z-10
                        flex items-center justify-center text-xs font-bold ${badge.style}`}
                    >
                      {badge.text}
                    </div>
                  )}

                  {/* Page thumbnail */}
                  <div className="w-full pointer-events-none p-2">
                    <Page
                      pageNumber={i + 1}
                      width={130}
                      renderTextLayer={false}
                      renderAnnotationLayer={false}
                      className="mx-auto"
                    />
                  </div>

                  {/* Page number */}
                  <p className="text-xs text-center py-2 font-medium text-gray-600 border-t">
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
