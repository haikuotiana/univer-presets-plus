import type { IAccessor, ICellData, IObjectMatrixPrimitiveType } from '@univerjs/presets';
export interface BatchSetRangeValuesOptions {
    unitId: string;
    subUnitId: string;
    cellData: IObjectMatrixPrimitiveType<ICellData>;
    batchRowSize?: number;
    yieldToMain?: (batchIndex: number, totalBatches: number) => Promise<void>;
}
export declare function batchSetRangeValues(accessor: IAccessor, options: BatchSetRangeValuesOptions): Promise<{
    success: boolean;
}>;
