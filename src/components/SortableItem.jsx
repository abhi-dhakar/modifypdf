// src/components/SortableItem.jsx
"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { X, Move } from "lucide-react";
import dynamic from "next/dynamic";

const PdfPreview = dynamic(() => import("./PdfPreview"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-24 sm:h-32 bg-gray-100 rounded animate-pulse" />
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
        relative bg-white border rounded-lg p-2 sm:p-3 shadow-sm
        select-none overflow-hidden
        transition-all duration-200
        cursor-grab active:cursor-grabbing
        ${
          isDragging
            ? "opacity-50 shadow-xl ring-2 ring-blue-400 z-50 scale-105"
            : "hover:shadow-md"
        }
      `}
    >
      {/* 🔥 MOBILE ONLY DRAG HANDLE */}
      <div
        className="
          absolute top-1.5 left-1.5 z-20
          p-1.5 rounded-md bg-white/90 backdrop-blur
          flex items-center justify-center
          sm:hidden   /* 👈 ONLY MOBILE */
        "
        onPointerDown={(e) => e.stopPropagation()}
        {...attributes}
        {...listeners}
      >
        <Move size={16} className="touch-none" />
      </div>

      {/* Remove button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove(index);
        }}
        onPointerDown={(e) => e.stopPropagation()}
        className="
          absolute top-1.5 right-1.5 w-6 h-6 sm:w-7 sm:h-7
          bg-red-500 text-white rounded-full
          flex items-center justify-center hover:bg-red-600
          shadow-md z-20 cursor-pointer touch-manipulation
        "
      >
        <X size={12} />
      </button>

      {/* Order badge */}
      <div
        className="
    absolute top-1.5
    left-8 sm:left-1.5   /* 👈 mobile right of icon, desktop back to left */
    w-6 h-6 sm:w-7 sm:h-7
    bg-blue-600 text-white rounded-full
    flex items-center justify-center text-xs font-bold
    z-30
  "
      >
        {index + 1}
      </div>

      {/* PDF Preview */}
      <div className="mt-6 sm:mt-7 pointer-events-none">
        <PdfPreview file={file} />
      </div>

      {/* File name */}
      <p
        className="text-xs text-gray-600 mt-1.5 sm:mt-2 text-center truncate"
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
