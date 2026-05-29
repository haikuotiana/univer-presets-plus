export type ImportProgressStage = 'parsing' | 'preparing' | 'loading' | 'calculating' | 'complete';
export interface ImportProgressState {
    progress: number;
    stage: ImportProgressStage;
    title?: string;
    message?: string;
    detail?: string;
    fileName?: string;
}
export interface ImportProgressOverlay {
    update: (state: ImportProgressState) => void;
    close: () => void;
}
export declare function closeImportProgressOverlay(removeStyles?: boolean): void;
export declare function createImportProgressOverlay(defaultTitle?: string): ImportProgressOverlay;
export declare function runWithSegmentProgress<T>(overlay: ImportProgressOverlay, task: (report: (ratio: number) => void) => Promise<T>, options: {
    from: number;
    to: number;
    stage: ImportProgressStage;
    message: string;
    fileName?: string;
    detail?: string;
}): Promise<T>;
export declare function showImportCompleteState(overlay: ImportProgressOverlay, message: string): Promise<void>;
export declare function runWithParsingProgress<T>(overlay: ImportProgressOverlay, task: () => Promise<T>, options: {
    message: string;
    fileName?: string;
    maxProgress?: number;
    slowHint?: string;
}): Promise<T>;
export declare function runWithCalculatingProgress<T>(overlay: ImportProgressOverlay, task: () => Promise<T>, options: {
    title?: string;
    message: string;
    completeMessage: string;
}): Promise<T>;
