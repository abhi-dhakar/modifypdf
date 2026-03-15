// src/components/SortableItem.jsx
"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { X } from "lucide-react";
import dynamic from "next/dynamic";

const PdfPreview = dynamic(() => import("./PdfPreview"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-32 bg-gray-100 rounded animate-pulse" />
  ),
});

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

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`
        relative bg-white border rounded-lg p-3 shadow-sm
        cursor-grab active:cursor-grabbing select-none
        transition-shadow duration-200 overflow-hidden
        ${
          isDragging
            ? "opacity-50 shadow-xl ring-2 ring-blue-400 z-50 scale-105"
            : "hover:shadow-md"
        }
      `}
    >
      {/* Remove button — inside the card */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove(index);
        }}
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute top-2 right-2 w-7 h-7 bg-red-500 text-white rounded-full
                   flex items-center justify-center hover:bg-red-600 shadow-md z-20
                   cursor-pointer"
      >
        <X size={14} />
      </button>

      {/* Order badge */}
      <div
        className="absolute top-2 left-2 w-7 h-7 bg-blue-600 text-white rounded-full
                      flex items-center justify-center text-xs font-bold z-10"
      >
        {index + 1}
      </div>

      {/* PDF Preview */}
      <div className="mt-6 pointer-events-none">
        <PdfPreview file={file} />
      </div>

      {/* File name */}
      <p
        className="text-xs text-gray-600 mt-2 text-center truncate"
        title={file.name}
      >
        {file.name}
      </p>

      {/* File size */}
      <p className="text-xs text-gray-400 text-center">
        {(file.size / 1024 / 1024).toFixed(2)} MB
      </p>
    </div>
  );
}
