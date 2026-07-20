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
      className={`
        relative bg-white border border-gray-200 rounded-xl
        select-none list-none
        transition-shadow duration-200
        cursor-grab active:cursor-grabbing
        touch-none
        ${
          isDragging
            ? "opacity-60 shadow-2xl ring-2 ring-blue-400 z-50 scale-[1.03]"
            : "hover:shadow-md shadow-sm"
        }
      `}
      aria-label={`File ${index + 1}: ${file.name}. Drag to reorder.`}
      role="listitem"
    >
      {/* Order badge */}
      <div
        className="
          absolute top-2 left-2 z-10
          w-6 h-6 rounded-full
          bg-blue-600 text-white
          flex items-center justify-center
          text-[10px] font-black
          pointer-events-none
        "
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
        className="
          absolute top-2 right-2 z-20
          w-7 h-7 rounded-full
          bg-red-500 hover:bg-red-600
          text-white flex items-center justify-center
          shadow-md transition-colors
          cursor-pointer
          touch-manipulation
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400
        "
        aria-label={`Remove ${file.name}`}
      >
        <X size={13} aria-hidden="true" />
      </button>

      {/* PDF Preview */}
      <div className="w-full aspect-[3/4] flex items-center justify-center bg-gray-50 rounded-t-xl overflow-hidden pt-8">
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
            <div className="w-10 h-12 bg-red-500 rounded-sm flex items-end justify-center pb-1 shadow-sm">
              <span className="text-white text-[9px] font-black tracking-wider">
                PDF
              </span>
            </div>
            <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
          </div>
        )}
      </div>

      {/* File info */}
      <div className="px-2 py-2 border-t border-gray-100">
        <p
          className="text-xs text-gray-700 font-medium truncate"
          title={file.name}
        >
          {file.name}
        </p>
        <p className="text-[10px] text-gray-400 mt-0.5">
          {formatSize(file.size)}
        </p>
      </div>
    </li>
  );
}
