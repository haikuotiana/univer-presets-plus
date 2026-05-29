import type { IAccessor, ICellData, IObjectMatrixPrimitiveType } from '@univerjs/presets';
import { ICommandService } from '@univerjs/presets';
import { SetRangeValuesMutation } from '@univerjs/presets/preset-sheets-core';

export interface BatchSetRangeValuesOptions {
    unitId: string;
    subUnitId: string;
    cellData: IObjectMatrixPrimitiveType<ICellData>;
    batchRowSize?: number;
    yieldToMain?: (batchIndex: number, totalBatches: number) => Promise<void>;
}

function getSortedRowKeys(cellData: IObjectMatrixPrimitiveType<ICellData>): number[] {
    return Object.keys(cellData)
        .map(Number)
        .filter((row) => !Number.isNaN(row))
        .sort((a, b) => a - b);
}

function buildRowBatch(
    cellData: IObjectMatrixPrimitiveType<ICellData>,
    rows: number[],
): IObjectMatrixPrimitiveType<ICellData> {
    const batchCellValue: IObjectMatrixPrimitiveType<ICellData> = {};

    rows.forEach((row) => {
        const rowData = cellData[row];
        if (rowData) {
            batchCellValue[row] = rowData;
        }
    });

    return batchCellValue;
}

export async function batchSetRangeValues(
    accessor: IAccessor,
    options: BatchSetRangeValuesOptions,
): Promise<{ success: boolean }> {
    const {
        unitId,
        subUnitId,
        cellData,
        batchRowSize = 50,
        yieldToMain,
    } = options;

    const commandService = accessor.get(ICommandService);
    const rowKeys = getSortedRowKeys(cellData);

    if (rowKeys.length === 0) {
        return { success: true };
    }

    const totalBatches = Math.ceil(rowKeys.length / batchRowSize);

    for (let batchIndex = 0; batchIndex < totalBatches; batchIndex++) {
        const batchRows = rowKeys.slice(batchIndex * batchRowSize, (batchIndex + 1) * batchRowSize);
        const batchCellValue = buildRowBatch(cellData, batchRows);

        const result = commandService.syncExecuteCommand(SetRangeValuesMutation.id, {
            unitId,
            subUnitId,
            cellValue: batchCellValue,
        });

        if (!result) {
            return { success: false };
        }

        if (yieldToMain) {
            await yieldToMain(batchIndex + 1, totalBatches);
        }
    }

    return { success: true };
}
