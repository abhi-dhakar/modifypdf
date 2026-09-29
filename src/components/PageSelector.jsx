"use client";

import { useState, useEffect, useRef } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const RANGE_COLORS = [
  {
    border: "border-nb-ink",
    bg: "bg-nb-sky/40",
    badge: "bg-nb-sky",
    text: "text-nb-ink",
  },
  {
    border: "border-nb-ink",
    bg: "bg-nb-mint/40",
    badge: "bg-nb-mint",
    text: "text-nb-ink",
  },
  {
    border: "border-nb-ink",
    bg: "bg-nb-lilac/40",
    badge: "bg-nb-lilac",
    text: "text-nb-ink",
  },
  {
    border: "border-nb-ink",
    bg: "bg-nb-lemon-soft",
    badge: "bg-nb-lemon",
    text: "text-nb-ink",
  },
  {
    border: "border-nb-ink",
    bg: "bg-nb-coral",
    badge: "bg-nb-coral-deep",
    text: "text-nb-ink",
  },
  {
    border: "border-nb-ink",
    bg: "bg-nb-mint/40",
    badge: "bg-nb-mint",
    text: "text-nb-ink",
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
  const [pageWidth, setPageWidth] = useState(160);

  const gridRef = useRef(null);

  // ---------------------------------------------------------------------------
  // File URL lifecycle
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setFileUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => {
    setRangeStart(null);
  }, [mode]);

  // ---------------------------------------------------------------------------
  // Responsive page width — measure grid column width
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const measure = () => {
      if (!gridRef.current) return;
      const gridWidth = gridRef.current.offsetWidth;
      const gap = 16; // gap-4 = 16px

      // Determine column count based on breakpoints
      let cols = 2;
      if (window.innerWidth >= 1024)
        cols = 5; // lg
      else if (window.innerWidth >= 768)
        cols = 4; // md
      else if (window.innerWidth >= 640) cols = 3; // sm

      const cardWidth = (gridWidth - gap * (cols - 1)) / cols;
      // Subtract padding (p-2 = 8px each side) and border (2px each side)
      const renderWidth = Math.max(80, Math.floor(cardWidth - 20));
      setPageWidth(renderWidth);
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [numPages]);

  // ---------------------------------------------------------------------------
  // Click handlers
  // ---------------------------------------------------------------------------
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

  // ---------------------------------------------------------------------------
  // Visual state helpers
  // ---------------------------------------------------------------------------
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

  // ---------------------------------------------------------------------------
  // Bulk actions
  // ---------------------------------------------------------------------------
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

  // ---------------------------------------------------------------------------
  // Card styles
  // ---------------------------------------------------------------------------
  const getCardStyles = (pageIndex) => {
    if (mode === "extract") {
      return getSelectionOrder(pageIndex) !== null
        ? "border-nb-ink bg-nb-lemon shadow-nb"
        : "border-nb-ink bg-nb-paper hover:shadow-nb-sm";
    }
    if (rangeStart === pageIndex)
      return "border-nb-ink bg-nb-lemon shadow-nb";
    if (isInActivePreview(pageIndex))
      return "border-nb-ink bg-nb-lemon-soft shadow-nb-sm";
    const rangeIdx = getSavedRangeIndex(pageIndex);
    if (rangeIdx !== -1) {
      const color = RANGE_COLORS[rangeIdx % RANGE_COLORS.length];
      return `${color.border} ${color.bg} shadow-nb-xs`;
    }
    return "border-nb-ink bg-nb-paper hover:shadow-nb-sm";
  };

  const getBadge = (pageIndex) => {
    if (mode === "extract") {
      const order = getSelectionOrder(pageIndex);
      if (order !== null)
        return {
          show: true,
          text: order,
          style: "bg-nb-sky text-nb-ink",
        };
      // Always show empty circle for unselected pages
      return { show: true, text: "", style: "bg-nb-paper border-nb-ink" };
    }
    if (rangeStart === pageIndex)
      return {
        show: true,
        text: "S",
        style: "bg-nb-sky text-nb-ink",
      };
    if (
      rangeStart !== null &&
      hoverPage === pageIndex &&
      hoverPage !== rangeStart
    )
      return {
        show: true,
        text: "E",
        style: "bg-nb-sky text-nb-ink",
      };
    const rangeIdx = getSavedRangeIndex(pageIndex);
    if (rangeIdx !== -1) {
      const color = RANGE_COLORS[rangeIdx % RANGE_COLORS.length];
      return {
        show: true,
        text: rangeIdx + 1,
        style: `${color.badge} text-nb-ink`,
      };
    }
    // Always show empty circle for unselected range pages
    return { show: true, text: "", style: "bg-nb-paper border-nb-ink" };
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  if (!fileUrl) return null;

  return (
    <div>
      {/* Controls bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <p className="text-sm text-nb-ink-soft">
          {numPages ? `${numPages} pages` : "Loading…"}

          {mode === "extract" && selectedPages.length > 0 && (
            <span className="ml-2 text-nb-ink font-medium">
              — {selectedPages.length} selected
            </span>
          )}
          {mode === "ranges" && rangeStart === null && ranges.length === 0 && (
            <span className="ml-2 text-nb-ink-soft/65">— Tap a start page</span>
          )}
          {mode === "ranges" && rangeStart !== null && (
            <span className="ml-2 text-nb-ink font-medium">
              — Now tap the end page
            </span>
          )}
          {mode === "ranges" && rangeStart === null && ranges.length > 0 && (
            <span className="ml-2 text-nb-ink font-medium">
              — {ranges.length} range{ranges.length !== 1 ? "s" : ""} added
            </span>
          )}
        </p>

        <div className="flex gap-3">
          {mode === "extract" && numPages && (
            <>
              <button
                onClick={selectAll}
                className="nb-btn nb-btn-cream nb-btn-sm touch-manipulation"
              >
                Select All
              </button>
              <button
                onClick={deselectAll}
                className="nb-btn nb-btn-sm touch-manipulation bg-nb-coral"
              >
                Deselect All
              </button>
            </>
          )}
          {mode === "ranges" && rangeStart !== null && (
            <button
              onClick={cancelRangeStart}
              className="text-sm text-nb-coral-deep hover:underline touch-manipulation min-h-[36px]"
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
                className={`inline-flex items-center gap-2 border-[3px] border-nb-ink px-3 py-1 shadow-nb-xs ${color.bg}`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center border-2 border-nb-ink font-mono text-[10px] font-bold text-nb-ink ${color.badge}`}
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
                  className="text-nb-ink-soft/65 hover:text-nb-coral-deep ml-1 touch-manipulation"
                  aria-label={`Remove range ${i + 1}`}
                >
                  ×
                </button>
              </div>
            );
          })}
          <button
            onClick={() => setRanges([])}
            className="text-sm text-nb-coral-deep hover:underline self-center ml-2 touch-manipulation"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Page grid */}
      <Document
        file={fileUrl}
        onLoadSuccess={({ numPages: n }) => setNumPages(n)}
        loading={
          <div className="w-full h-48 bg-nb-cream-deep animate-pulse flex items-center justify-center">
            <span className="text-nb-ink-soft/65 text-sm">Loading PDF…</span>
          </div>
        }
      >
        {numPages && (
          <div
            ref={gridRef}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4"
            role="grid"
            aria-label={`PDF pages — ${mode === "extract" ? "click to select" : mode === "ranges" ? "click to define ranges" : ""}`}
          >
            {Array.from({ length: numPages }, (_, i) => {
              const badge = getBadge(i);
              const isSelected =
                mode === "extract" && getSelectionOrder(i) !== null;

              return (
                <div
                  key={i}
                  onClick={() => handlePageClick(i)}
                  onMouseEnter={() => setHoverPage(i)}
                  onMouseLeave={() => setHoverPage(null)}
                  role="gridcell"
                  tabIndex={0}
                  aria-selected={isSelected}
                  aria-label={`Page ${i + 1}${isSelected ? " — selected" : ""}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handlePageClick(i);
                    }
                  }}
                  className={`relative cursor-pointer touch-manipulation select-none overflow-hidden border-[3px] transition-all duration-150 focus-visible:outline-none ${getCardStyles(i)}`}
                >
                  {/* Selection badge */}
                  {badge.show && (
                    <div
                      className={`absolute right-1.5 top-1.5 z-10 flex h-6 w-6 items-center justify-center border-2 border-nb-ink font-mono text-[10px] font-bold ${badge.style}`}
                      aria-hidden="true"
                    >
                      {badge.text}
                    </div>
                  )}

                  {/* Page thumbnail — responsive width */}
                  <div className="w-full flex items-center justify-center bg-nb-cream-deep p-2 pt-3">
                    <Page
                      pageNumber={i + 1}
                      width={pageWidth}
                      renderTextLayer={false}
                      renderAnnotationLayer={false}
                      className="mx-auto" //[&_canvas] [&_canvas]:shadow-sm removed
                      loading={
                        <div
                          className="bg-nb-cream-deep animate-pulse"
                          style={{ width: pageWidth, height: pageWidth * 1.4 }}
                        />
                      }
                    />
                  </div>

                  {/* Page number */}
                  <p className="border-t-[3px] border-nb-ink bg-nb-paper py-2 text-center font-mono text-[10px] font-bold uppercase tracking-wider text-nb-ink-soft">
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
