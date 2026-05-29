import { ensureWorkerDocumentShim } from './utils/worker-document-shim';

ensureWorkerDocumentShim();

type LuckyExcelDefault = typeof import('@flowkscai/luckyexcel')['default'];

let luckyExcelModule: Promise<LuckyExcelDefault> | null = null;

function loadLuckyExcel(): Promise<LuckyExcelDefault> {
    if (!luckyExcelModule) {
        luckyExcelModule = import('@flowkscai/luckyexcel').then((module) => module.default);
    }
    return luckyExcelModule;
}

self.onmessage = (event: MessageEvent<{
    type: 'parse';
    id: string;
    buffer: ArrayBuffer;
    fileName: string;
}>) => {
    const message = event.data;
    if (message.type !== 'parse') {
        return;
    }

    const respond = (response: { type: 'success' | 'error'; id: string; data?: unknown; message?: string }) => {
        self.postMessage(response);
    };

    void loadLuckyExcel().then((LuckyExcel) => {
        try {
            const file = new File([message.buffer], message.fileName);
            LuckyExcel.transformExcelToUniver(
                file,
                (workbookData) => {
                    console.log('workbookData', workbookData);
                    respond({
                        type: 'success',
                        id: message.id,
                        data: workbookData,
                    });
                },
                (error) => {
                    respond({
                        type: 'error',
                        id: message.id,
                        message: error?.message ?? String(error),
                    });
                },
            );
        } catch (error) {
            respond({
                type: 'error',
                id: message.id,
                message: error instanceof Error ? error.message : String(error),
            });
        }
    }).catch((error) => {
        respond({
            type: 'error',
            id: message.id,
            message: error instanceof Error ? error.message : String(error),
        });
    });
};
