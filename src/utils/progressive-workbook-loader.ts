import type { IAccessor, ICellData, IObjectMatrixPrimitiveType, Univer } from '@univerjs/presets';
import type { WorkbookSnapshot } from './workbook-data-optimizer';

import { batchSetRangeValues } from './batch-set-range-values';
import {
    createWorkbookShell,
    optimizeWorkbookDataAsync,
} from './workbook-data-optimizer';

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
    getActiveWorkbook?: () => { getId: () => string } | null;
    disposeUnit?: (unitId: string) => boolean;
}

function countRowBatches(cellData: IObjectMatrixPrimitiveType<ICellData>, batchRowSize: number): number {
    const rowCount = Object.keys(cellData).length;
    return Math.max(1, Math.ceil(rowCount / batchRowSize));
}

export async function loadWorkbookProgressively(
    univer: Univer,
    univerAPI: UniverAPILike,
    workbookData: WorkbookSnapshot,
    options: ProgressiveLoadOptions = {},
): Promise<boolean> {
    const {
        batchRowSize = 50,
        optimizeStyles = true,
        onProgress,
    } = options;

    const optimizedData = optimizeStyles
        ? await optimizeWorkbookDataAsync(workbookData, (ratio) => {
            onProgress?.({
                progress: ratio * 0.05,
                sheetIndex: 0,
                totalSheets: workbookData.sheetOrder?.length ?? 1,
                sheetName: '准备中',
                batchIndex: Math.round(ratio * 100),
                totalBatches: 100,
            });
        })
        : workbookData;

    const pendingCellData = new Map<string, NonNullable<WorkbookSnapshot['sheets']>[string]['cellData']>();
    const shell = createWorkbookShell(optimizedData);

    optimizedData.sheetOrder?.forEach((sheetId) => {
        const sheet = optimizedData.sheets?.[sheetId];
        if (sheet?.cellData) {
            pendingCellData.set(sheetId, sheet.cellData);
        }
    });

    univerAPI.createWorkbook(shell);

    const accessor = univer.__getInjector() as unknown as IAccessor;
    const unitId = String(shell.id);
    const sheetIds = optimizedData.sheetOrder ?? Array.from(pendingCellData.keys());
    const totalSheets = sheetIds.length;

    const emitProgress = (info: Omit<ProgressiveLoadProgress, 'totalSheets'>) => {
        onProgress?.({
            ...info,
            totalSheets,
        });
    };

    emitProgress({
        progress: 0,
        sheetIndex: 0,
        sheetName: optimizedData.sheets?.[sheetIds[0] ?? '']?.name,
        batchIndex: 0,
        totalBatches: 1,
    });

    for (let sheetIndex = 0; sheetIndex < sheetIds.length; sheetIndex++) {
        const sheetId = sheetIds[sheetIndex];
        const cellData = pendingCellData.get(sheetId);
        const sheetName = optimizedData.sheets?.[sheetId]?.name || sheetId;

        if (!cellData) {
            emitProgress({
                progress: (sheetIndex + 1) / totalSheets,
                sheetIndex: sheetIndex + 1,
                sheetName,
            });
            continue;
        }

        const totalBatches = countRowBatches(cellData, batchRowSize);

        emitProgress({
            progress: sheetIndex / totalSheets,
            sheetIndex: sheetIndex + 1,
            sheetName,
            batchIndex: 0,
            totalBatches,
        });

        const result = await batchSetRangeValues(accessor, {
            unitId,
            subUnitId: sheetId,
            cellData,
            batchRowSize,
            yieldToMain: async (batchIndex, batches) => {
                const sheetProgress = batchIndex / batches;
                emitProgress({
                    progress: (sheetIndex + sheetProgress) / totalSheets,
                    sheetIndex: sheetIndex + 1,
                    sheetName,
                    batchIndex,
                    totalBatches: batches,
                });
                await new Promise<void>((resolve) => {
                    requestAnimationFrame(() => resolve());
                });
            },
        });

        if (!result.success) {
            return false;
        }

        emitProgress({
            progress: (sheetIndex + 1) / totalSheets,
            sheetIndex: sheetIndex + 1,
            sheetName,
            batchIndex: totalBatches,
            totalBatches,
        });
    }

    return true;
}
