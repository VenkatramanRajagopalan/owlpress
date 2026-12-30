'use client';

import Image from 'next/image';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  useSortable,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { StagedFile } from '@/app/shared/types/selected-file';
import PdfPreview from '../uploaded-files/preview-pdf';
import AppImage from '../app-image';

function SortableImage({ photo }: Readonly<{ photo: StagedFile }>) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: photo.id });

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
      className="relative aspect-square cursor-grab overflow-hidden rounded-lg border active:cursor-grabbing"
    >
        <AppImage
            src={photo.previewUrl}
            alt={photo.file.name}
            fill
            sizes="(max-width: 50px) 50px, 50px"
            className="pointer-events-none object-cover"
        ></AppImage>
    </div>
  );
}

function SortablePdf({ file }: Readonly<{ file: StagedFile }>) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: file.id });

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
      className="relative aspect-square cursor-grab overflow-hidden rounded-lg border active:cursor-grabbing"
    >
        <PdfPreview height={200} width={200} file={file} isThumbnail={true}></PdfPreview>
    </div>
  );
}

export function Rearranger({ initialImages, onSorted, children }: Readonly<{ initialImages: StagedFile[], onSorted: (files: StagedFile[]) => void, children: React.ReactNode }>) {
  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
        const oldIndex = initialImages.findIndex((item) => item.id === active.id);
        const newIndex = initialImages.findIndex((item) => item.id === over.id);
        const sorted = arrayMove(initialImages, oldIndex, newIndex);
        onSorted(sorted);
    }
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={initialImages} strategy={rectSortingStrategy}>
            <div className="grid grid-cols-3 gap-4 sm:grid-cols-2 md:grid-cols-6">
                {children}
            </div>
        </SortableContext>
    </DndContext>
  );
}

export default function ImageRearranger({ initialImages, onSorted }: Readonly<{ initialImages: StagedFile[], onSorted: (files: StagedFile[]) => void }>) {
  return (
    <Rearranger initialImages={initialImages} onSorted={onSorted}>
        {initialImages.map((photo, index) => (
            <div key={photo.id} className='flex flex-col gap-1'>
                <SortableImage photo={photo} />
                <span className='text-center text-xs text-ellipsis overflow-hidden w-full'>{photo.name}</span>
            </div>
        ))}
    </Rearranger>
  );
}

export function PdfRearranger({ initialFiles, onSorted }: Readonly<{ initialFiles: StagedFile[], onSorted: (files: StagedFile[]) => void }>) {
  return (
    <Rearranger initialImages={initialFiles} onSorted={onSorted}>
        {initialFiles.map((photo, index) => (
            <div key={photo.id} className='flex flex-col gap-1'>
                <SortablePdf file={photo} />
                <span className='text-center text-xs text-ellipsis overflow-hidden w-full'>{photo.name}</span>
            </div>
        ))}
    </Rearranger>
  );
}

