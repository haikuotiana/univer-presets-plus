/**
 * 基于 import.meta.url 解析包内 excel-parse.worker（与 lib/es/index.js 同目录）。
 * 不使用 `new Worker(new URL(...))`，避免库构建时被 vite:worker-import-meta-url 拦截。
 */
export function createDefaultExcelParseWorker(): Worker {
    const baseUrl = import.meta.url.replace(/\/[^/]*$/, '/');
    return new Worker(`${baseUrl}excel-parse.worker.js`, { type: 'module' });
}
