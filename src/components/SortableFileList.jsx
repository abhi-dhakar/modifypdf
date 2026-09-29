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

/**
 * Generates a stable unique ID for each file.
 */
function getFileId(file, index) {
  return `${file.name}-${file.size}-${file.lastModified}-${index}`;
}

export default function SortableFileList({ files, setFiles }) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        // 5px movement before drag starts — prevents click interference
        distance: 5,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 200,
        tolerance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const fileIds = files.map((file, index) => getFileId(file, index));

  const handleDragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) return;

    const oldIndex = fileIds.indexOf(active.id);
    const newIndex = fileIds.indexOf(over.id);

    if (oldIndex !== -1 && newIndex !== -1) {
      setFiles(arrayMove(files, oldIndex, newIndex));
    }
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  if (files.length === 0) return null;

  return (
    <div>
      {/* Reorder hint */}
      {files.length > 1 && (
        <p className="text-xs text-nb-ink-soft/75 mb-3 text-right">
          <span className="hidden sm:inline">↕ Drag any card to reorder</span>
          <span className="sm:hidden">Hold & drag to reorder</span>
        </p>
      )}

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={fileIds} strategy={rectSortingStrategy}>
          <ul
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 list-none p-0 m-0"
            role="list"
            aria-label={`${files.length} PDF files — drag to reorder`}
          >
            {files.map((file, index) => (
              <SortableItem
                key={fileIds[index]}
                id={fileIds[index]}
                file={file}
                index={index}
                onRemove={removeFile}
              />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
    </div>
  );
}
