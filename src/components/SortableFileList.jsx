// src/components/SortableFileList.jsx
"use client";

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { restrictToParentElement } from "@dnd-kit/modifiers";
import SortableItem from "./SortableItem";

export default function SortableFileList({ files, setFiles }) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // 5px movement before drag starts — prevents accidental drags
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  // Each file needs a stable unique ID
  const fileIds = files.map(
    (file, index) => `${file.name}-${file.size}-${index}`,
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;
    if (active.id === over.id) return;

    const oldIndex = fileIds.indexOf(active.id);
    const newIndex = fileIds.indexOf(over.id);

    const newFiles = arrayMove(files, oldIndex, newIndex);
    setFiles(newFiles);
  };

  const removeFile = (index) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
  };

  if (files.length === 0) return null;

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-gray-500">
          {files.length} {files.length === 1 ? "file" : "files"} — drag to
          reorder
        </p>

        {files.length > 1 && (
          <p className="text-xs text-blue-500 flex items-center gap-1">
            ↕ Drag the grip icon to rearrange
          </p>
        )}
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={fileIds} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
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
