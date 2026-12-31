'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { StagedFile } from "../shared/types/selected-file";
import { MemoryFileStorage } from "../lib/file-utils";
import * as pdfjsLib from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/tp-lib/pdf.worker.min.mjs`;

interface FileSessionContextValue {
    selectedFiles: StagedFile[];
    isLoading: boolean;
    setFiles: (files: File[]) => Promise<void>;
    addFiles: (files: File[]) => Promise<void>;
    removeFile: (id: string) => Promise<void>;
    clearFiles: () => Promise<void>;
    toggleFileSelection: (id: string) => Promise<void>;
    selectAll: (status: boolean) => Promise<void>;
}

const FileSessionContext = createContext<FileSessionContextValue | null>(null);

const inMemoryStorage: MemoryFileStorage = new MemoryFileStorage();

export function FileSessionProvider({ children }: Readonly<{ children: React.ReactNode }>) {
    const [selectedFiles, setSelectedFiles] = useState<StagedFile[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        let active = true;
        inMemoryStorage.getFiles().then((initial) => {
            if (active) {
                setSelectedFiles(initial); setIsLoading(false);
            }
        }, () => {
            if (active) {
                setSelectedFiles([]); setIsLoading(false);
            }
        });
        return () => {
            active = false;
        };
    }, []);

    const setFiles = useCallback(async (newFiles: File[]) => {
        const updated = await inMemoryStorage.setFiles(newFiles);
        setSelectedFiles([...updated]);
    }, []);

    const addFiles = useCallback(async (newFiles: File[]) => {
        const updated = await inMemoryStorage.addFiles(newFiles);
        setSelectedFiles([...updated]);
    }, []);

    const removeFile = useCallback(async (id: string) => {
        const updated = await inMemoryStorage.removeFile(id);
        setSelectedFiles([...updated]);
    }, []);
    
    const toggleFileSelection = useCallback(async (id: string) => {
        const updated = await inMemoryStorage.toggleFileSelection(id);
        setSelectedFiles([...updated]);
    }, []);

    const clearFiles = useCallback(async () => {
        await inMemoryStorage.clear();
        setSelectedFiles([]);
    }, []);

    const selectAll = useCallback(async (status: boolean) => {
        const updated = await inMemoryStorage.selectAllFiles(status);
        setSelectedFiles([...updated]);
    }, []);

    const contextValue = useMemo(
        () => ({ selectedFiles, isLoading, setFiles, addFiles, removeFile, clearFiles, toggleFileSelection, selectAll }),
        [selectedFiles, isLoading, setFiles, addFiles, removeFile, clearFiles, toggleFileSelection, selectAll]
    );

    return (
        <FileSessionContext.Provider value={contextValue}>
            {children}
        </FileSessionContext.Provider>
    );
}

export function useFileSession() {
  const ctx = useContext(FileSessionContext);
  if (!ctx) throw new Error('useFileSession must be used inside FileSessionProvider');
  return ctx;
}