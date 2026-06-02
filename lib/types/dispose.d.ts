import type { Univer } from '@univerjs/presets';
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
    univerAPI?: UniverAPILike & {
        dispose?: () => void;
    };
    container?: string | HTMLElement;
    formulaWorker?: Worker | null;
    options?: DisposeSheetsCoreOptions;
}
declare function resolveContainerElement(container?: string | HTMLElement): HTMLElement | null;
declare function extractWorkerInstance(workerURL?: string | URL | Worker): Worker | null;
/**
 * 销毁 Univer Sheets Core 实例并释放相关资源（Worker、进度浮层、DOM 等）。
 * 可重复调用，后续调用会被忽略。
 */
export declare function disposeSheetsCore(params: DisposeSheetsCoreParams): boolean;
export { extractWorkerInstance, resolveContainerElement };
