// src/components/SortableFileList.jsx
"use client";

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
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
import SortableItem from "./SortableItem";

export default function SortableFileList({ files, setFiles }) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    // Touch support for mobile drag & drop
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 200, // hold 200ms before drag starts
        tolerance: 5, // allow 5px movement during hold
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const fileIds = files.map(
    (file, index) => `${file.name}-${file.size}-${index}`,
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;
    if (active.id === over.id) return;

    const oldIndex = fileIds.indexOf(active.id);
    const newIndex = fileIds.indexOf(over.id);
    setFiles(arrayMove(files, oldIndex, newIndex));
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  if (files.length === 0) return null;

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-gray-500">
          {files.length} {files.length === 1 ? "file" : "files"}
          {files.length > 1 ? " — drag to reorder" : ""}
        </p>

        {files.length > 1 && (
          <p className="text-xs text-blue-500">
            {/* Different hint for mobile vs desktop */}
            <span className="hidden sm:inline">
              ↕ Drag the grip icon to rearrange
            </span>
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
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {files.map((file, index) => (
              <SortableItem
                key={fileIds[index]}
                id={fileIds[index]}
                file={file}
                index={index}
                onRemove={removeFile}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
