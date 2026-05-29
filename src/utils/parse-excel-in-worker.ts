import type { WorkbookSnapshot } from './workbook-data-optimizer';

interface ExcelParseWorkerRequest {
    type: 'parse';
    id: string;
    buffer: ArrayBuffer;
    fileName: string;
}

interface ExcelParseWorkerSuccess {
    type: 'success';
    id: string;
    data: unknown;
}

interface ExcelParseWorkerError {
    type: 'error';
    id: string;
    message: string;
}

type ExcelParseWorkerMessage = ExcelParseWorkerSuccess | ExcelParseWorkerError;

let parseWorker: Worker | null = null;
let excelParseWorkerFactory: (() => Worker) | null = null;

/**
 * 自定义 Excel 解析 Worker 工厂（Vite 等打包环境建议使用 ?worker 导入后传入）。
 */
export function configureExcelParseWorker(factory: () => Worker) {
    excelParseWorkerFactory = factory;
}

function getParseWorker(): Worker {
    if (!parseWorker) {
        if (!excelParseWorkerFactory) {
            throw new Error(
                'Excel parse worker is not configured. Pass createExcelParseWorker to createUniverSheetsCore() or call configureExcelParseWorker().',
            );
        }
        parseWorker = excelParseWorkerFactory();
    }
    return parseWorker;
}

export function disposeExcelParseWorker() {
    if (parseWorker) {
        parseWorker.terminate();
        parseWorker = null;
    }
}

export function resetExcelParseWorkerFactory() {
    disposeExcelParseWorker();
    excelParseWorkerFactory = null;
}

function createParseTaskId(): string {
    return `excel-parse-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function parseExcelFileInWorker(file: File): Promise<WorkbookSnapshot> {
    return file.arrayBuffer().then((buffer) => new Promise((resolve, reject) => {
        const worker = getParseWorker();
        const id = createParseTaskId();

        const handleMessage = (event: MessageEvent<ExcelParseWorkerMessage>) => {
            const message = event.data;
            if (message.id !== id) {
                return;
            }

            worker.removeEventListener('message', handleMessage);
            worker.removeEventListener('error', handleError);

            if (message.type === 'success') {
                resolve(message.data as WorkbookSnapshot);
                return;
            }

            reject(new Error(message.message));
        };

        const handleError = (event: ErrorEvent) => {
            worker.removeEventListener('message', handleMessage);
            worker.removeEventListener('error', handleError);
            reject(event.error ?? new Error(event.message));
        };

        worker.addEventListener('message', handleMessage);
        worker.addEventListener('error', handleError);

        const request: ExcelParseWorkerRequest = {
            type: 'parse',
            id,
            buffer,
            fileName: file.name,
        };

        worker.postMessage(request, [buffer]);
    }));
}
