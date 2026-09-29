// src/components/SortableImageList.jsx
"use client";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import SortableImageItem from "./SortableImageItem";

const fileIdMap = new WeakMap();

function getFileId(file) {
  if (!fileIdMap.has(file)) {
    // Creating a stable unique ID for each File object
    fileIdMap.set(file, `${file.name}-${file.size}-${Math.random().toString(36).substr(2, 9)}`);
  }
  return fileIdMap.get(file);
}

export default function SortableImageList({
  files,
  setFiles,
  rotations,
  setRotations,
}) {
  // Use stable IDs mapping
  const fileIds = files.map(file => getFileId(file));

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    // Touch support for mobile drag & drop
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 0,
        tolerance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = fileIds.indexOf(active.id);
    const newIndex = fileIds.indexOf(over.id);
    setFiles(arrayMove(files, oldIndex, newIndex));
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setRotations((prev) => {
      const updated = { ...prev };
      delete updated[index];
      return updated;
    });
  };

  const handleRotate = (index, rotation) => {
    setRotations((prev) => ({ ...prev, [index]: rotation }));
  };

  if (files.length === 0) return null;

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-nb-ink-soft/75">
          {files.length} {files.length === 1 ? "image" : "images"}
          {files.length > 1 ? " — drag to reorder" : ""}
        </p>

        {files.length > 1 && (
          <p className="text-xs text-nb-ink">
            <span className="hidden sm:inline">↕ Drag to rearrange</span>
            <span className="sm:hidden">Hold & drag to reorder</span>
          </p>
        )}
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={fileIds} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {files.map((file, index) => (
              <SortableImageItem
                key={fileIds[index]}
                id={fileIds[index]}
                file={file}
                index={index}
                onRemove={removeFile}
                onRotate={handleRotate}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
