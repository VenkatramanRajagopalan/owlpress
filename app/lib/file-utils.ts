// lib/storage/memory-storage.ts
'use client';

import { FileKind, FileSessionStorage, StagedFile } from "../shared/types/selected-file";


function detectKind(file: File): FileKind {
  if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
    return 'pdf';
  }
  return 'image';
}

function convertToStagedFile(file: File, index: number): StagedFile {
  return {
    id: crypto.randomUUID?.() ?? `${Date.now()}-${index}`,
    file,
    kind: detectKind(file),
    previewUrl: URL.createObjectURL(file),
    size: `${Number(file.size / (1024 * 1024)).toFixed(2)} mb`,
    sizeRaw: file.size,
    isSelected: true,
    name: file.name
  };
}

export class MemoryFileStorage implements FileSessionStorage {
  private items: StagedFile[] = [];

  private revokeAll(list: StagedFile[]) {
    list.forEach((item) => URL.revokeObjectURL(item.previewUrl));
  }

  async getFiles(): Promise<StagedFile[]> {
    return this.items;
  }

  async setFiles(files: File[]): Promise<StagedFile[]> {
    this.revokeAll(this.items);
    this.items = files.map((file, index) => convertToStagedFile(file, index));
    return this.items;
  }

  async addFiles(files: File[]): Promise<StagedFile[]> {
    const added = files.map((file, index) => convertToStagedFile(file, index));
    this.items = [...this.items, ...added];
    return this.items;
  }

  async removeFile(id: string): Promise<StagedFile[]> {
    const target = this.items.find((item) => item.id === id);
    if (target) URL.revokeObjectURL(target.previewUrl);
    this.items = this.items.filter((item) => item.id !== id);
    return this.items;
  }

  async toggleFileSelection(id: string): Promise<StagedFile[]> {
    this.items = this.items.map((item) => {
        if (item.id == id) item.isSelected = !item.isSelected;
        return item;
    })
    return this.items;
  }

  async selectAllFiles(status: boolean): Promise<StagedFile[]> {
    this.items = this.items.map((item) => {
        item.isSelected = status;
        return item;
    })
    return this.items;
  }

  async clear(): Promise<void> {
    this.revokeAll(this.items);
    this.items = [];
  }
}