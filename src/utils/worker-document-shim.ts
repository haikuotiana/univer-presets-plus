/**
 * LuckyExcel 解析 WMF/嵌入图片时会访问 document（createElement('canvas') 等）。
 * Web Worker 无 DOM，用 OffscreenCanvas 等做最小垫片。
 */
export function ensureWorkerDocumentShim(): void {
    if (typeof document !== 'undefined') {
        return;
    }

    const doc = {
        createElement(tagName: string): HTMLElement | OffscreenCanvas {
            if (tagName === 'canvas') {
                if (typeof OffscreenCanvas === 'undefined') {
                    throw new Error('OffscreenCanvas is not available in this environment');
                }
                return new OffscreenCanvas(1, 1) as unknown as HTMLElement;
            }
            if (tagName === 'a') {
                return {
                    href: '',
                    download: '',
                    click: () => {},
                    addEventListener: () => {},
                    remove: () => {},
                } as unknown as HTMLElement;
            }
            return {} as HTMLElement;
        },
        body: {
            appendChild: () => {},
        },
    };

    Object.defineProperty(globalThis, 'document', {
        value: doc,
        configurable: true,
        writable: true,
    });
}
