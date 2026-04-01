// src/components/SortableImageItem.jsx
"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { X, RotateCw, Move } from "lucide-react";
import { useState, useEffect } from "react";

export default function SortableImageItem({
  id,
  file,
  index,
  onRemove,
  onRotate,
}) {
  const [rotation, setRotation] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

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

  const handleRotate = (e) => {
    e.stopPropagation();
    const newRotation = (rotation + 90) % 360;
    setRotation(newRotation);
    if (onRotate) onRotate(index, newRotation);
  };

  const imageUrl = URL.createObjectURL(file);

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...(!isMobile ? listeners : {})}
      className={`
        relative bg-white border rounded-lg overflow-hidden shadow-sm
        ${!isMobile ? "cursor-grab active:cursor-grabbing" : "cursor-default"}
        select-none transition-shadow duration-200
        ${isDragging ? "opacity-50 shadow-xl ring-2 ring-[#4A70A9] z-50 scale-105 touch-none" : "hover:shadow-md"}
      `}
    >
      {/* Mobile Move Handle — 4 arrows icon for rearrangement */}
      {isMobile && (
        <div
          {...listeners}
          className="absolute bottom-1.5 left-1.5 w-8 h-8
                     bg-[#4A70A9] text-white rounded-full
                     flex items-center justify-center shadow-lg z-20
                     cursor-grab active:cursor-grabbing touch-none"
          title="Drag to rearrange"
        >
          <Move size={16} />
        </div>
      )}
      {/* Remove button — larger tap target on mobile */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove(index);
        }}
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute top-1.5 right-1.5 w-7 h-7 sm:w-7 sm:h-7
                   bg-red-500 text-white rounded-full
                   flex items-center justify-center hover:bg-red-600
                   shadow-md z-20 cursor-pointer
                   touch-manipulation"
      >
        <X size={13} />
      </button>

      {/* Order badge */}
      <div
        className="absolute top-1.5 left-1.5 w-6 h-6 sm:w-7 sm:h-7
                      bg-blue-600 text-white rounded-full
                      flex items-center justify-center text-xs font-bold z-10"
      >
        {index + 1}
      </div>

      {/* Rotate button — larger tap target on mobile */}
      <button
        onClick={handleRotate}
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute bottom-10 sm:bottom-12 right-1.5
                   w-7 h-7 bg-white border border-gray-300
                   rounded-full flex items-center justify-center
                   hover:bg-gray-100 shadow-sm z-10 cursor-pointer
                   touch-manipulation"
      >
        <RotateCw size={12} className="text-gray-600" />
      </button>

      {/* Image preview */}
      <div className="w-full aspect-[3/4] flex items-center justify-center p-2 sm:p-3 pt-8 sm:pt-10 bg-gray-50">
        <img
          src={imageUrl}
          alt={file.name}
          className="max-w-full max-h-full object-contain pointer-events-none"
          style={{ transform: `rotate(${rotation}deg)` }}
          draggable={false}
        />
      </div>

      {/* File name */}
      <p
        className="text-xs text-gray-600 text-center truncate px-2 py-1.5 sm:py-2 border-t"
        title={file.name}
      >
        {file.name}
      </p>
    </div>
  );
}
