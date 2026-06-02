import type { Univer } from '@univerjs/presets';
import { type UniverAPILike } from './progressive-workbook-loader';
import { type WorkbookSnapshot } from './workbook-data-optimizer';
export interface ImportWorkbookDataOptions {
    batchRowSize?: number;
    onProgress?: (progress: number) => void;
    /** 进度浮层显示的名称，默认使用当前语言的「工作簿」 */
    displayName?: string;
    /** 是否显示导入进度浮层，默认 true */
    showProgress?: boolean;
}
export type ImportExcelWorkbookOptions = ImportWorkbookDataOptions;
/**
 * 直接传入 Univer 工作簿快照，渐进优化并写入（无需 Excel 文件解析）。
 */
export declare function importWorkbookData(univer: Univer, univerAPI: UniverAPILike, workbookData: WorkbookSnapshot, options?: ImportWorkbookDataOptions): Promise<boolean>;
export declare function importExcelWorkbook(univer: Univer, univerAPI: UniverAPILike, file: File, options?: ImportExcelWorkbookOptions): Promise<boolean>;
export declare function selectExcelFile(): Promise<File | null>;
export type { WorkbookSnapshot };
