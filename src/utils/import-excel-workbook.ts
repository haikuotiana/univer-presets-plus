import type { Univer } from '@univerjs/presets';

import { getImportMessages } from '../i18n/messages';
import {
    createImportProgressOverlay,
    runWithParsingProgress,
    runWithSegmentProgress,
    showImportCompleteState,
    type ImportProgressOverlay,
} from './import-progress-overlay';
import { parseExcelFileInWorker } from './parse-excel-in-worker';
import { loadWorkbookProgressively, type UniverAPILike } from './progressive-workbook-loader';
import { optimizeWorkbookDataAsync, type WorkbookSnapshot } from './workbook-data-optimizer';

export interface ImportWorkbookDataOptions {
    batchRowSize?: number;
    onProgress?: (progress: number) => void;
    /** 进度浮层显示的名称，默认使用当前语言的「工作簿」 */
    displayName?: string;
    /** 是否显示导入进度浮层，默认 true */
    showProgress?: boolean;
}

export type ImportExcelWorkbookOptions = ImportWorkbookDataOptions;

const EXCEL_STAGE_PROGRESS = {
    parsingEnd: 0.15,
    preparingEnd: 0.2,
    loadingStart: 0.2,
    loadingEnd: 0.98,
};

const WORKBOOK_DATA_STAGE_PROGRESS = {
    preparingEnd: 0.2,
    loadingStart: 0.2,
    loadingEnd: 0.98,
};

function disposeActiveWorkbook(univerAPI?: UniverAPILike) {
    const activeWorkbook = univerAPI?.getActiveWorkbook?.();
    const unitId = activeWorkbook?.getId();
    if (unitId) {
        univerAPI?.disposeUnit?.(unitId);
    }
}

function mapLoadingProgress(progress: number, stage: typeof EXCEL_STAGE_PROGRESS | typeof WORKBOOK_DATA_STAGE_PROGRESS): number {
    return stage.loadingStart + progress * (stage.loadingEnd - stage.loadingStart);
}

async function prepareWorkbookData(
    workbookData: WorkbookSnapshot,
    options: {
        overlay: ImportProgressOverlay | null;
        displayName: string;
        preparingFrom: number;
        preparingTo: number;
        onProgress?: (progress: number) => void;
    },
): Promise<WorkbookSnapshot> {
    const messages = getImportMessages();

    if (options.overlay) {
        return runWithSegmentProgress(
            options.overlay,
            async (report) => {
                report(0.05);
                const data = await optimizeWorkbookDataAsync(workbookData, (ratio) => {
                    report(0.05 + ratio * 0.85);
                });
                report(1);
                return data;
            },
            {
                from: options.preparingFrom,
                to: options.preparingTo,
                stage: 'preparing',
                message: messages.preparingMessage,
                fileName: options.displayName,
                detail: messages.preparingDetail(workbookData.sheetOrder?.length ?? 0),
            },
        );
    }

    return optimizeWorkbookDataAsync(workbookData);
}

async function loadPreparedWorkbook(
    univer: Univer,
    univerAPI: UniverAPILike,
    preparedData: WorkbookSnapshot,
    options: {
        overlay: ImportProgressOverlay | null;
        displayName: string;
        batchRowSize: number;
        stage: typeof EXCEL_STAGE_PROGRESS | typeof WORKBOOK_DATA_STAGE_PROGRESS;
        onProgress?: (progress: number) => void;
    },
): Promise<boolean> {
    const messages = getImportMessages();

    options.onProgress?.(options.stage.preparingEnd);

    return loadWorkbookProgressively(univer, univerAPI, preparedData, {
        batchRowSize: options.batchRowSize,
        optimizeStyles: false,
        onProgress: (info) => {
            const overallProgress = mapLoadingProgress(info.progress, options.stage);
            const detailParts = [
                messages.sheetProgress(info.sheetIndex, info.totalSheets, info.sheetName),
            ];

            if (info.batchIndex && info.totalBatches) {
                detailParts.push(messages.batchProgress(info.batchIndex, info.totalBatches));
            }

            options.overlay?.update({
                progress: overallProgress,
                stage: 'loading',
                message: messages.loadingMessage,
                fileName: options.displayName,
                detail: detailParts.join('  |  '),
            });
            options.onProgress?.(overallProgress);
        },
    });
}

/**
 * 直接传入 Univer 工作簿快照，渐进优化并写入（无需 Excel 文件解析）。
 */
export async function importWorkbookData(
    univer: Univer,
    univerAPI: UniverAPILike,
    workbookData: WorkbookSnapshot,
    options: ImportWorkbookDataOptions = {},
): Promise<boolean> {
    const messages = getImportMessages();
    const displayName = options.displayName ?? messages.workbookDefaultName;
    const showProgress = options.showProgress !== false;
    const overlay = showProgress ? createImportProgressOverlay(messages.importWorkbookTitle) : null;

    try {
        disposeActiveWorkbook(univerAPI);

        const preparedData = await prepareWorkbookData(workbookData, {
            overlay,
            displayName,
            preparingFrom: 0,
            preparingTo: WORKBOOK_DATA_STAGE_PROGRESS.preparingEnd,
            onProgress: options.onProgress,
        });

        const success = await loadPreparedWorkbook(univer, univerAPI, preparedData, {
            overlay,
            displayName,
            batchRowSize: options.batchRowSize ?? 50,
            stage: WORKBOOK_DATA_STAGE_PROGRESS,
            onProgress: options.onProgress,
        });

        if (success && overlay) {
            await showImportCompleteState(overlay, messages.importComplete);
        }

        return success;
    } finally {
        overlay?.close();
    }
}

export async function importExcelWorkbook(
    univer: Univer,
    univerAPI: UniverAPILike,
    file: File,
    options: ImportExcelWorkbookOptions = {},
): Promise<boolean> {
    const messages = getImportMessages();
    const displayName = options.displayName ?? file.name;
    const showProgress = options.showProgress !== false;
    const overlay = showProgress ? createImportProgressOverlay(messages.importExcelTitle) : null;

    try {
        const workbookData = overlay
            ? await runWithParsingProgress(
                overlay,
                () => parseExcelFileInWorker(file),
                {
                    message: messages.parsingMessage,
                    fileName: displayName,
                    maxProgress: EXCEL_STAGE_PROGRESS.parsingEnd,
                    slowHint: messages.parsingSlowHint,
                },
            )
            : await parseExcelFileInWorker(file);

        disposeActiveWorkbook(univerAPI);

        const preparedData = await prepareWorkbookData(workbookData, {
            overlay,
            displayName,
            preparingFrom: EXCEL_STAGE_PROGRESS.parsingEnd,
            preparingTo: EXCEL_STAGE_PROGRESS.preparingEnd,
            onProgress: options.onProgress,
        });

        const success = await loadPreparedWorkbook(univer, univerAPI, preparedData, {
            overlay,
            displayName,
            batchRowSize: options.batchRowSize ?? 50,
            stage: EXCEL_STAGE_PROGRESS,
            onProgress: options.onProgress,
        });

        if (success && overlay) {
            await showImportCompleteState(overlay, messages.importComplete);
        }

        return success;
    } finally {
        overlay?.close();
    }
}

export function selectExcelFile(): Promise<File | null> {
    return new Promise((resolve) => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.xlsx,.xls,.csv,.xlsm';
        input.click();

        input.onchange = () => {
            resolve(input.files?.[0] ?? null);
        };

        input.oncancel = () => {
            resolve(null);
        };
    });
}

export type { WorkbookSnapshot };
