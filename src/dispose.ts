import type { Univer } from '@univerjs/presets';

import { closeImportProgressOverlay } from './utils/import-progress-overlay';
import { resetExcelParseWorkerFactory } from './utils/parse-excel-in-worker';
import type { UniverAPILike } from './utils/progressive-workbook-loader';

export interface DisposeSheetsCoreOptions {
    /** 是否清空挂载容器 DOM，默认 true */
    clearContainer?: boolean;
    /** 挂载容器，与 createUniverSheetsCore 的 container 一致；不传则尝试清空创建时的容器 */
    container?: string | HTMLElement;
    /** 是否终止 Excel 解析 Worker，默认 true */
    terminateExcelParseWorker?: boolean;
    /** 是否终止公式计算 Worker（仅当 workerURL 传入 Worker 实例时生效），默认 true */
    terminateFormulaWorker?: boolean;
    /** 是否移除导入进度浮层样式节点，默认 false */
    removeImportOverlayStyles?: boolean;
}

export interface DisposeSheetsCoreParams {
    univer: Univer;
    univerAPI?: UniverAPILike & { dispose?: () => void };
    container?: string | HTMLElement;
    formulaWorker?: Worker | null;
    options?: DisposeSheetsCoreOptions;
}

function resolveContainerElement(container?: string | HTMLElement): HTMLElement | null {
    if (!container) {
        return null;
    }
    if (typeof container === 'string') {
        return document.getElementById(container) ?? document.querySelector<HTMLElement>(container);
    }
    return container;
}

function extractWorkerInstance(workerURL?: string | URL | Worker): Worker | null {
    return workerURL instanceof Worker ? workerURL : null;
}

function disposeAllWorkbooks(univerAPI?: UniverAPILike) {
    const unitId = univerAPI?.getActiveWorkbook?.()?.getId?.();
    if (unitId) {
        univerAPI?.disposeUnit?.(unitId);
    }
}

/**
 * 销毁 Univer Sheets Core 实例并释放相关资源（Worker、进度浮层、DOM 等）。
 * 可重复调用，后续调用会被忽略。
 */
export function disposeSheetsCore(params: DisposeSheetsCoreParams): boolean {
    const {
        univer,
        univerAPI,
        container,
        formulaWorker,
        options = {},
    } = params;

    const {
        clearContainer = true,
        terminateExcelParseWorker = true,
        terminateFormulaWorker = true,
        removeImportOverlayStyles = false,
    } = options;

    const targetContainer = resolveContainerElement(options.container ?? container);

    closeImportProgressOverlay(removeImportOverlayStyles);

    if (terminateExcelParseWorker) {
        resetExcelParseWorkerFactory();
    }

    if (terminateFormulaWorker && formulaWorker) {
        formulaWorker.terminate();
    }

    disposeAllWorkbooks(univerAPI);

    univerAPI?.dispose?.();
    univer.dispose();

    if (clearContainer && targetContainer) {
        targetContainer.replaceChildren();
    }

    return true;
}

export { extractWorkerInstance, resolveContainerElement };
