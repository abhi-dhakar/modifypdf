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
      className={`group relative overflow-hidden border-[3px] border-nb-ink bg-nb-paper transition-all duration-150 select-none ${!isMobile ? "cursor-grab active:cursor-grabbing" : "cursor-default"} ${isDragging ? "z-50 scale-105 touch-none opacity-60 shadow-nb-lg" : "shadow-nb-xs hover:-translate-y-0.5 hover:shadow-nb"}`}
    >
      {/* Mobile Move Handle — 4 arrows icon for rearrangement */}
      {isMobile && (
        <div
          {...listeners}
          className="absolute bottom-2 left-2 z-20 flex h-8 w-8 cursor-grab touch-none items-center justify-center border-2 border-nb-ink bg-nb-paper text-nb-ink shadow-nb-xs active:cursor-grabbing"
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
        className="absolute right-2 top-2 z-20 flex h-6 w-6 cursor-pointer touch-manipulation items-center justify-center border-2 border-nb-ink bg-nb-paper text-nb-ink shadow-nb-xs transition-colors hover:bg-nb-coral"
      >
        <X size={13} />
      </button>

      {/* Order badge */}
      <div
        className="absolute left-2 top-2 z-10 flex h-6 w-6 items-center justify-center border-2 border-nb-ink bg-nb-lemon font-mono text-[10px] font-bold text-nb-ink"
      >
        {index + 1}
      </div>

      {/* Rotate button — larger tap target on mobile */}
      <button
        onClick={handleRotate}
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute bottom-11 right-2 z-10 flex h-7 w-7 cursor-pointer touch-manipulation items-center justify-center border-2 border-nb-ink bg-nb-cream text-nb-ink shadow-nb-xs transition-colors hover:bg-nb-lemon sm:bottom-12"
      >
        <RotateCw size={12} strokeWidth={2.6} className="text-nb-ink" />
      </button>

      {/* Image preview */}
      <div className="flex aspect-[3/4] w-full items-center justify-center bg-nb-cream-deep p-2 pt-8 sm:p-3 sm:pt-10">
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
        className="truncate border-t-[3px] border-nb-ink bg-nb-paper px-2 py-2 text-center font-mono text-[10px] font-bold uppercase tracking-wide text-nb-ink-soft"
        title={file.name}
      >
        {file.name}
      </p>
    </div>
  );
}
