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

const MESSAGES: Record<PresetsPlusLocale, ImportMessages> = {
    'zh-CN': {
        importWorkbookTitle: '加载工作簿',
        workbookDefaultName: '工作簿',
        importExcelTitle: '导入 Excel',
        parsingMessage: '正在加载 Excel 文件...',
        parsingSlowHint: '大文件解析中，请稍候...',
        preparingMessage: '正在优化并准备工作簿...',
        preparingDetail: (sheetCount) => `共 ${sheetCount} 个工作表`,
        loadingMessage: '正在写入单元格数据...',
        sheetProgress: (sheetIndex, totalSheets, sheetName) =>
            `工作表 ${sheetIndex}/${totalSheets}${sheetName ? ` · ${sheetName}` : ''}`,
        batchProgress: (batchIndex, totalBatches) => `批次 ${batchIndex}/${totalBatches}`,
        importComplete: '导入完成，可点击「计算公式」刷新公式结果',
        calculateFormulasTitle: '计算公式',
        calculatingMessage: '正在计算公式，请稍候...',
        calculateComplete: '公式计算完成',
        importExcelMenuTitle: '导入 Excel',
        importExcelMenuTooltip: '导入 Excel 文件',
        calculateFormulasMenuTitle: '计算公式',
        calculateFormulasMenuTooltip: '手动触发全量公式计算',
        stageParsing: '解析',
        stagePreparing: '准备',
        stageLoading: '写入',
        stageComplete: '完成',
    },
    'en-US': {
        importWorkbookTitle: 'Load Workbook',
        workbookDefaultName: 'Workbook',
        importExcelTitle: 'Import Excel',
        parsingMessage: 'Loading Excel file...',
        parsingSlowHint: 'Parsing large file, please wait...',
        preparingMessage: 'Optimizing and preparing workbook...',
        preparingDetail: (sheetCount) => `${sheetCount} sheet(s)`,
        loadingMessage: 'Writing cell data...',
        sheetProgress: (sheetIndex, totalSheets, sheetName) =>
            `Sheet ${sheetIndex}/${totalSheets}${sheetName ? ` · ${sheetName}` : ''}`,
        batchProgress: (batchIndex, totalBatches) => `Batch ${batchIndex}/${totalBatches}`,
        importComplete: 'Import complete. Click "Calculate Formulas" to refresh results.',
        calculateFormulasTitle: 'Calculate Formulas',
        calculatingMessage: 'Calculating formulas, please wait...',
        calculateComplete: 'Formula calculation complete',
        importExcelMenuTitle: 'Import Excel',
        importExcelMenuTooltip: 'Import an Excel file',
        calculateFormulasMenuTitle: 'Calculate Formulas',
        calculateFormulasMenuTooltip: 'Run full formula calculation',
        stageParsing: 'Parse',
        stagePreparing: 'Prepare',
        stageLoading: 'Load',
        stageComplete: 'Done',
    },
};

let currentLocale: PresetsPlusLocale = 'zh-CN';

export function setPresetsPlusLocale(locale: PresetsPlusLocale) {
    currentLocale = locale;
}

export function getPresetsPlusLocale(): PresetsPlusLocale {
    return currentLocale;
}

export function getImportMessages(locale?: PresetsPlusLocale): ImportMessages {
    return MESSAGES[locale ?? currentLocale];
}
