"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { X } from "lucide-react";
import { useState, useEffect, useRef } from "react";

/**
 * Renders the first page of a PDF as a thumbnail using pdfjs-dist.
 */
function usePdfThumbnail(file) {
  const [thumbnailUrl, setThumbnailUrl] = useState(null);
  const urlRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    const render = async () => {
      try {
        const arrayBuffer = await file.arrayBuffer();

        // Dynamic import — keeps pdfjs-dist out of the initial bundle
        const pdfjsLib = await import("pdfjs-dist");

        // Set worker path — assumes pdf.worker.min.mjs is in /public
        pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        const page = await pdf.getPage(1);

        // Scale to fit a ~200px wide thumbnail
        const viewport = page.getViewport({ scale: 0.5 });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({ canvasContext: context, viewport }).promise;

        if (!cancelled) {
          const url = canvas.toDataURL("image/jpeg", 0.7);
          urlRef.current = url;
          setThumbnailUrl(url);
        }

        // Cleanup PDF document
        pdf.destroy();
      } catch (err) {
        // If rendering fails (corrupted PDF, etc.), leave thumbnail as null
        // The component will show a fallback
        if (process.env.NODE_ENV === "development") {
          console.warn("[SortableItem] PDF thumbnail failed:", file.name, err);
        }
      }
    };

    render();

    return () => {
      cancelled = true;
    };
  }, [file]);

  return thumbnailUrl;
}

/**
 * Format bytes to human-readable size.
 */
function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * A single sortable PDF file card.
 * The ENTIRE card is draggable — no separate grip handle needed.
 * Shows a live preview of the first PDF page.
 */
export default function SortableItem({ id, file, index, onRemove }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const thumbnailUrl = usePdfThumbnail(file);

  return (
    <li
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`group relative cursor-grab touch-none select-none list-none border-[3px] border-nb-ink bg-nb-paper transition-all duration-150 active:cursor-grabbing ${ isDragging ? "z-50 scale-[1.03] opacity-70 shadow-nb-lg" : "shadow-nb-xs hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-nb" }`}
      aria-label={`File ${index + 1}: ${file.name}. Drag to reorder.`}
      role="listitem"
    >
      {/* Order badge */}
      <div
        className="pointer-events-none absolute left-2 top-2 z-10 flex h-6 w-6 items-center justify-center border-2 border-nb-ink bg-nb-lemon font-mono text-[10px] font-bold text-nb-ink"
        aria-hidden="true"
      >
        {index + 1}
      </div>

      {/* Remove button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          onRemove(index);
        }}
        onPointerDown={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        className="absolute right-2 top-2 z-20 flex h-7 w-7 cursor-pointer touch-manipulation items-center justify-center border-2 border-nb-ink bg-nb-paper text-nb-ink shadow-nb-xs transition-all hover:-translate-y-0.5 hover:bg-nb-coral focus-visible:outline-none"
        aria-label={`Remove ${file.name}`}
      >
        <X size={13} aria-hidden="true" />
      </button>

      {/* PDF Preview */}
      <div className="flex aspect-[3/4] w-full items-center justify-center overflow-hidden bg-nb-cream-deep pt-8">
        {thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt={`Preview of ${file.name}`}
            className="max-w-full max-h-full object-contain pointer-events-none"
            draggable={false}
          />
        ) : (
          // Loading / fallback state
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-12 w-10 items-end justify-center border-2 border-nb-ink bg-nb-coral pb-1">
              <span className="font-mono text-[9px] font-bold tracking-wider text-nb-ink">
                PDF
              </span>
            </div>
            <div className="h-4 w-4 animate-spin border-2 border-nb-ink border-t-nb-lemon" />
          </div>
        )}
      </div>

      {/* File info */}
      <div className="px-2 py-2 border-t-[3px] border-nb-ink">
        <p
          className="text-xs text-nb-ink-soft font-medium truncate"
          title={file.name}
        >
          {file.name}
        </p>
        <p className="text-[10px] text-nb-ink-soft/65 mt-0.5">
          {formatSize(file.size)}
        </p>
      </div>
    </li>
  );
}
