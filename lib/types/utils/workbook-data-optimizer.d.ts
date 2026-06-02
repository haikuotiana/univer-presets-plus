import type { IWorkbookData } from '@univerjs/presets';
export type WorkbookSnapshot = IWorkbookData;
export declare function sanitizeWorkbookDrawingResources(workbookData: WorkbookSnapshot): WorkbookSnapshot;
export declare function optimizeWorkbookData(workbookData: WorkbookSnapshot): WorkbookSnapshot;
export declare function optimizeWorkbookDataAsync(workbookData: WorkbookSnapshot, onProgress?: (progress: number) => void): Promise<WorkbookSnapshot>;
export declare function createWorkbookShell(workbookData: WorkbookSnapshot): WorkbookSnapshot;
