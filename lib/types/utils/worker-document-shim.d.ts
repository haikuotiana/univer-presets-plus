/**
 * LuckyExcel 解析 WMF/嵌入图片时会访问 document（createElement('canvas') 等）。
 * Web Worker 无 DOM，用 OffscreenCanvas 等做最小垫片。
 */
export declare function ensureWorkerDocumentShim(): void;
