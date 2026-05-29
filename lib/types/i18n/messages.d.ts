export type PresetsPlusLocale = 'zh-CN' | 'en-US';
export interface ImportMessages {
    importWorkbookTitle: string;
    workbookDefaultName: string;
    importExcelTitle: string;
    parsingMessage: string;
    parsingSlowHint: string;
    preparingMessage: string;
    preparingDetail: (sheetCount: number) => string;
    loadingMessage: string;
    sheetProgress: (sheetIndex: number, totalSheets: number, sheetName?: string) => string;
    batchProgress: (batchIndex: number, totalBatches: number) => string;
    importComplete: string;
    calculateFormulasTitle: string;
    calculatingMessage: string;
    calculateComplete: string;
    importExcelMenuTitle: string;
    importExcelMenuTooltip: string;
    calculateFormulasMenuTitle: string;
    calculateFormulasMenuTooltip: string;
    stageParsing: string;
    stagePreparing: string;
    stageLoading: string;
    stageComplete: string;
}
export declare function setPresetsPlusLocale(locale: PresetsPlusLocale): void;
export declare function getPresetsPlusLocale(): PresetsPlusLocale;
export declare function getImportMessages(locale?: PresetsPlusLocale): ImportMessages;
