import type { WorkbookSnapshot } from './workbook-data-optimizer';
/**
 * 自定义 Excel 解析 Worker 工厂（Vite 等打包环境建议使用 ?worker 导入后传入）。
 */
export declare function configureExcelParseWorker(factory: () => Worker): void;
export declare function disposeExcelParseWorker(): void;
export declare function resetExcelParseWorkerFactory(): void;
export declare function parseExcelFileInWorker(file: File): Promise<WorkbookSnapshot>;
