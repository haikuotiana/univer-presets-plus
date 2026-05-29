import type { ICellData, IStyleData, IWorkbookData, Nullable } from '@univerjs/presets';

export type WorkbookSnapshot = IWorkbookData;

function hashStyle(style: IStyleData): string {
    return JSON.stringify(style);
}

function yieldToMain(): Promise<void> {
    return new Promise((resolve) => {
        requestAnimationFrame(() => resolve());
    });
}

interface SheetDrawingEntry {
    source?: unknown;
    componentKey?: string;
}

interface SheetDrawingResourcePayload {
    data?: Record<string, SheetDrawingEntry>;
    order?: string[];
}

function isValidDrawingEntry(drawing: SheetDrawingEntry): boolean {
    if (drawing.componentKey === 'Chart') {
        return true;
    }

    if (!('source' in drawing)) {
        return true;
    }

    return typeof drawing.source === 'string' && drawing.source.startsWith('data:');
}

export function sanitizeWorkbookDrawingResources(workbookData: WorkbookSnapshot): WorkbookSnapshot {
    const resources = workbookData.resources;
    if (!resources?.length) {
        return workbookData;
    }

    workbookData.resources = resources.map((resource) => {
        if (resource.name !== 'SHEET_DRAWING_PLUGIN' || typeof resource.data !== 'string') {
            return resource;
        }

        let payload: Record<string, SheetDrawingResourcePayload>;
        try {
            payload = JSON.parse(resource.data) as Record<string, SheetDrawingResourcePayload>;
        } catch {
            return resource;
        }

        let changed = false;
        const nextPayload: Record<string, SheetDrawingResourcePayload> = {};

        Object.entries(payload).forEach(([sheetId, sheetDrawings]) => {
            const data = sheetDrawings?.data;
            if (!data) {
                return;
            }

            const nextData: Record<string, SheetDrawingEntry> = {};
            Object.entries(data).forEach(([drawingId, drawing]) => {
                if (isValidDrawingEntry(drawing)) {
                    nextData[drawingId] = drawing;
                } else {
                    changed = true;
                }
            });

            const order = Object.keys(nextData);
            if (!order.length) {
                changed = true;
                return;
            }

            if (order.length !== Object.keys(data).length) {
                changed = true;
            }

            nextPayload[sheetId] = {
                data: nextData,
                order,
            };
        });

        if (!changed) {
            return resource;
        }

        return {
            ...resource,
            data: JSON.stringify(nextPayload),
        };
    });

    return workbookData;
}

export function optimizeWorkbookData(workbookData: WorkbookSnapshot): WorkbookSnapshot {
    const styles: Record<string, Nullable<IStyleData>> = { ...(workbookData.styles ?? {}) };
    const styleIndex = new Map<string, string>();

    Object.entries(styles).forEach(([id, style]) => {
        if (style) {
            styleIndex.set(hashStyle(style), id);
        }
    });

    let counter = Object.keys(styles).length;

    const normalizeStyle = (cell: ICellData) => {
        if (!cell.s || typeof cell.s !== 'object') {
            return;
        }

        const hash = hashStyle(cell.s);
        let styleId = styleIndex.get(hash);

        if (!styleId) {
            styleId = `s_${counter++}`;
            styles[styleId] = cell.s;
            styleIndex.set(hash, styleId);
        }

        cell.s = styleId;
    };

    const sheetOrder = workbookData.sheetOrder ?? Object.keys(workbookData.sheets ?? {});
    sheetOrder.forEach((sheetId) => {
        const cellData = workbookData.sheets?.[sheetId]?.cellData;
        if (!cellData) {
            return;
        }

        Object.keys(cellData).forEach((rowKey) => {
            const row = cellData[rowKey as unknown as number];
            if (!row) {
                return;
            }

            Object.keys(row).forEach((colKey) => {
                const cell = row[Number(colKey)];
                if (cell) {
                    normalizeStyle(cell);
                }
            });
        });
    });

    workbookData.styles = styles;
    sanitizeWorkbookDrawingResources(workbookData);
    return workbookData;
}

const YIELD_EVERY_ROWS = 80;

export async function optimizeWorkbookDataAsync(
    workbookData: WorkbookSnapshot,
    onProgress?: (progress: number) => void,
): Promise<WorkbookSnapshot> {
    const styles: Record<string, Nullable<IStyleData>> = { ...(workbookData.styles ?? {}) };
    const styleIndex = new Map<string, string>();

    Object.entries(styles).forEach(([id, style]) => {
        if (style) {
            styleIndex.set(hashStyle(style), id);
        }
    });

    let counter = Object.keys(styles).length;
    const sheetOrder = workbookData.sheetOrder ?? Object.keys(workbookData.sheets ?? {});
    const rowJobs: Array<{ sheetId: string; rowKey: string }> = [];

    sheetOrder.forEach((sheetId) => {
        const cellData = workbookData.sheets?.[sheetId]?.cellData;
        if (!cellData) {
            return;
        }
        Object.keys(cellData).forEach((rowKey) => {
            rowJobs.push({ sheetId, rowKey });
        });
    });

    const totalRows = Math.max(rowJobs.length, 1);

    for (let index = 0; index < rowJobs.length; index++) {
        const { sheetId, rowKey } = rowJobs[index];
        const row = workbookData.sheets?.[sheetId]?.cellData?.[rowKey as unknown as number];
        if (row) {
            Object.keys(row).forEach((colKey) => {
                const cell = row[Number(colKey)];
                if (cell?.s && typeof cell.s === 'object') {
                    const hash = hashStyle(cell.s);
                    let styleId = styleIndex.get(hash);
                    if (!styleId) {
                        styleId = `s_${counter++}`;
                        styles[styleId] = cell.s;
                        styleIndex.set(hash, styleId);
                    }
                    cell.s = styleId;
                }
            });
        }

        if (index % YIELD_EVERY_ROWS === 0) {
            onProgress?.((index + 1) / totalRows);
            await yieldToMain();
        }
    }

    workbookData.styles = styles;
    sanitizeWorkbookDrawingResources(workbookData);
    onProgress?.(1);
    return workbookData;
}

export function createWorkbookShell(workbookData: WorkbookSnapshot): WorkbookSnapshot {
    const sheetOrder = workbookData.sheetOrder ?? Object.keys(workbookData.sheets ?? {});
    const sheets: NonNullable<WorkbookSnapshot['sheets']> = {};

    sheetOrder.forEach((sheetId) => {
        const sheet = workbookData.sheets?.[sheetId];
        if (sheet) {
            sheets[sheetId] = {
                ...sheet,
                cellData: {},
            };
        }
    });

    return {
        ...workbookData,
        sheetOrder,
        sheets,
    };
}
