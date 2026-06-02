import type { Univer } from '@univerjs/presets';
import type { WorkbookSnapshot } from './workbook-data-optimizer';
export interface ProgressiveLoadProgress {
    progress: number;
    sheetIndex: number;
    totalSheets: number;
    sheetName?: string;
    batchIndex?: number;
    totalBatches?: number;
}
export interface ProgressiveLoadOptions {
    batchRowSize?: number;
    optimizeStyles?: boolean;
    onProgress?: (info: ProgressiveLoadProgress) => void;
}
export interface UniverAPILike {
    createWorkbook: (data: WorkbookSnapshot) => unknown;
    getFormula?: () => {
        executeCalculation?: () => void;
        onCalculationResultApplied?: () => Promise<void>;
    };
    getActiveWorkbook?: () => {
        getId: () => string;
    } | null;
    disposeUnit?: (unitId: string) => boolean;
}
export declare function loadWorkbookProgressively(univer: Univer, univerAPI: UniverAPILike, workbookData: WorkbookSnapshot, options?: ProgressiveLoadOptions): Promise<boolean>;
