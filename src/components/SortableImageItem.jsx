// src/components/SortableImageItem.jsx
"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { X, RotateCw } from "lucide-react";
import { useState } from "react";

export default function SortableImageItem({
  id,
  file,
  index,
  onRemove,
  onRotate,
}) {
  const [rotation, setRotation] = useState(0);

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
      {...listeners}
      className={`
        relative bg-white border rounded-lg overflow-hidden shadow-sm
        cursor-grab active:cursor-grabbing select-none
        transition-shadow duration-200
        ${isDragging ? "opacity-50 shadow-xl ring-2 ring-blue-400 z-50 scale-105" : "hover:shadow-md"}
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

      {/* Rotate button */}
      <button
        onClick={handleRotate}
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute bottom-12 right-2 w-7 h-7 bg-white border border-gray-300
                   rounded-full flex items-center justify-center hover:bg-gray-100
                   shadow-sm z-10 cursor-pointer"
      >
        <RotateCw size={12} className="text-gray-600" />
      </button>

      {/* Image preview */}
      <div className="w-full aspect-[3/4] flex items-center justify-center p-3 pt-10 bg-gray-50">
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
        className="text-xs text-gray-600 text-center truncate px-2 py-2 border-t"
        title={file.name}
      >
        {file.name}
      </p>
    </div>
  );
}
