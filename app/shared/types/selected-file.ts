// types/staged-file.ts
export type FileKind = 'image' | 'pdf';

export interface StagedFile {
  id: string;
  file: File;
  kind: FileKind;
  previewUrl: string;
  size: string;
  sizeRaw: number;
  isSelected: boolean;
  name: string;
}

export interface FileSessionStorage {
  getFiles(): Promise<StagedFile[]>;
  setFiles(files: File[]): Promise<StagedFile[]>;
  addFiles(files: File[]): Promise<StagedFile[]>;
  removeFile(id: string): Promise<StagedFile[]>;
  toggleFileSelection(id: string): Promise<StagedFile[]>;
  selectAllFiles(status: boolean): Promise<StagedFile[]>;
  clear(): Promise<void>;
}