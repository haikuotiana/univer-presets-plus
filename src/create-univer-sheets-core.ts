import type { Plugin, PluginCtor, Univer } from '@univerjs/presets';
import {
    createUniver,
    defaultTheme,
    LocaleType,
    mergeLocales,
} from '@univerjs/presets';
import {
    CalculationMode,
    UniverSheetsCorePreset,
    type IUniverSheetsCorePresetConfig,
} from '@univerjs/presets/preset-sheets-core';

export {
    CalculationMode,
    UniverSheetsCorePreset,
    createUniver,
    defaultTheme,
    LocaleType,
    mergeLocales,
};
export type { Univer };

import type { PresetsPlusLocale } from './i18n/messages';
import { setPresetsPlusLocale } from './i18n/messages';
import {
    getSheetsCoreLocaleBundles,
    resolveLocaleType,
    switchSheetsCoreLocale,
} from './locale';
import CalculateFormulasButtonPlugin, { type ICalculateFormulasButtonPluginConfig } from './plugins/calculate-formulas-button';
import ImportExcelButtonPlugin, { type IImportExcelButtonPluginConfig } from './plugins/import-excel-button';
import { createDefaultExcelParseWorker } from './default-excel-parse-worker';
import { configureExcelParseWorker } from './utils/parse-excel-in-worker';
import {
    importExcelWorkbook,
    importWorkbookData,
    type ImportExcelWorkbookOptions,
    type ImportWorkbookDataOptions,
    type WorkbookSnapshot,
} from './utils/import-excel-workbook';
import type { UniverAPILike } from './utils/progressive-workbook-loader';
import {
    disposeSheetsCore as disposeSheetsCoreResources,
    extractWorkerInstance,
    type DisposeSheetsCoreOptions,
} from './dispose';
import {
    resolveToolbarPresetConfig,
    shouldEnableExcelImportButtons,
    type SheetsToolbarConfig,
} from './toolbar';

export type { DisposeSheetsCoreOptions };

export interface CreateUniverSheetsCoreOptions extends Omit<Partial<IUniverSheetsCorePresetConfig>, 'toolbar' | 'ribbonType' | 'header' | 'contextMenu' | 'menu'> {
    /** 工具栏 / 顶栏 / 菜单项配置 */
    toolbar?: SheetsToolbarConfig;
    /** 界面语言，默认 zh-CN；初始化时会同时注册中英文资源，可用 switchSheetsCoreLocale 切换 */
    locale?: PresetsPlusLocale;
    /** 公式计算 Worker（推荐传入 new Worker(new URL('univer-presets-plus/worker', import.meta.url), { type: 'module' })） */
    workerURL: IUniverSheetsCorePresetConfig['workerURL'];
    /** 直接传入 Excel 文件，创建后自动渐进导入（无需再调起文件选择） */
    file?: File;
    /** 与 file 配合的导入选项 */
    importExcelOptions?: ImportExcelWorkbookOptions;
    /** 直接传入 Univer 工作簿快照，创建后自动渐进加载（无需 Excel 解析） */
    workbookData?: WorkbookSnapshot;
    /** 与 workbookData 配合的加载选项 */
    importWorkbookDataOptions?: ImportWorkbookDataOptions;
    /** 是否注册「导入 Excel」「计算公式」工具栏按钮 */
    enableExcelImport?: boolean;
    /** Excel 渐进写入每批行数 */
    batchRowSize?: number;
    /**
     * 自定义 Excel 解析 Worker 工厂。
     * 不传则使用包内 `excel-parse.worker`（`createDefaultExcelParseWorker`）。
     */
    createExcelParseWorker?: () => Worker;
    /** 额外插件 */
    plugins?: Array<PluginCtor<Plugin> | [PluginCtor<Plugin>, ConstructorParameters<PluginCtor<Plugin>>[0]]>;
    /** 额外 preset（在 sheets-core 之后合并） */
    presets?: Parameters<typeof createUniver>[0]['presets'];
}

export interface CreateUniverSheetsCoreResult {
    univer: Univer;
    univerAPI: ReturnType<typeof createUniver>['univerAPI'];
    /** 传入 File 执行 Excel 渐进导入 */
    importExcel: (file: File, options?: ImportExcelWorkbookOptions) => Promise<boolean>;
    /** 创建时若传入 file，对应该次导入的 Promise */
    importExcelTask?: Promise<boolean>;
    /** 传入工作簿快照渐进加载 */
    loadWorkbookData: (data: WorkbookSnapshot, options?: ImportWorkbookDataOptions) => Promise<boolean>;
    /** 创建时若传入 workbookData，对应该次加载的 Promise */
    loadWorkbookDataTask?: Promise<boolean>;
    /** 切换为英文 */
    switchToEnglish: () => void;
    /** 切换为中文 */
    switchToChinese: () => void;
    /** 是否已销毁 */
    disposed: boolean;
    /**
     * 销毁实例并释放内存（Univer、Worker、进度浮层、容器 DOM 等）。
     * 组件卸载时务必调用，例如 Vue onUnmounted / React useEffect cleanup。
     */
    dispose: (options?: DisposeSheetsCoreOptions) => void;
}

/**
 * 创建带 Sheets Core 能力的 Univer 实例（含大文件 Excel 渐进导入能力）。
 */
export function createUniverSheetsCore(options: CreateUniverSheetsCoreOptions): CreateUniverSheetsCoreResult {
    const {
        locale = 'zh-CN',
        workerURL,
        file,
        importExcelOptions,
        workbookData,
        importWorkbookDataOptions,
        enableExcelImport: enableExcelImportOption = true,
        toolbar: toolbarConfig,
        batchRowSize = 50,
        createExcelParseWorker,
        plugins: extraPlugins = [],
        presets: extraPresets = [],
        container = 'app',
        sheets,
        formula,
        disableTextFormatAlert = true,
        disableTextFormatMark = true,
        ...restPresetConfig
    } = options;

    const enableExcelImport = shouldEnableExcelImportButtons(toolbarConfig, enableExcelImportOption);
    const toolbarPresetConfig = resolveToolbarPresetConfig(toolbarConfig);

    setPresetsPlusLocale(locale);

    configureExcelParseWorker(createExcelParseWorker ?? createDefaultExcelParseWorker);

    const localeBundles = getSheetsCoreLocaleBundles();
    const importExcelPluginConfig: IImportExcelButtonPluginConfig = {
        univer: undefined!,
        univerAPI: undefined!,
        batchRowSize,
    };
    const calculateFormulasPluginConfig: ICalculateFormulasButtonPluginConfig = {
        univerAPI: undefined!,
    };

    const plugins: CreateUniverSheetsCoreOptions['plugins'] = [...extraPlugins];

    if (enableExcelImport) {
        plugins.push(
            [ImportExcelButtonPlugin, importExcelPluginConfig],
            [CalculateFormulasButtonPlugin, calculateFormulasPluginConfig],
        );
    }

    const { univer, univerAPI } = createUniver({
        locale: resolveLocaleType(locale),
        locales: localeBundles,
        theme: defaultTheme,
        presets: [
            UniverSheetsCorePreset({
                container,
                workerURL,
                disableTextFormatAlert,
                disableTextFormatMark,
                ...toolbarPresetConfig,
                sheets: {
                    maxAutoHeightCount: 500,
                    ...sheets,
                },
                formula: {
                    initialFormulaComputing: CalculationMode.NO_CALCULATION,
                    ...formula,
                },
                ...restPresetConfig,
            }),
            ...extraPresets,
        ],
        plugins,
    });

    if (enableExcelImport) {
        importExcelPluginConfig.univer = univer;
        importExcelPluginConfig.univerAPI = univerAPI as UniverAPILike;
        calculateFormulasPluginConfig.univerAPI = univerAPI as UniverAPILike;
    }

    const formulaWorker = extractWorkerInstance(workerURL);
    let disposed = false;

    const importExcel = (targetFile: File, options?: ImportExcelWorkbookOptions) => {
        if (disposed) {
            console.warn('[univer-presets-plus] importExcel ignored: instance already disposed');
            return Promise.resolve(false);
        }
        return importExcelWorkbook(univer, univerAPI as UniverAPILike, targetFile, {
            batchRowSize,
            ...options,
        });
    };

    const importExcelTask = file
        ? importExcel(file, importExcelOptions)
        : undefined;

    const loadWorkbookData = (data: WorkbookSnapshot, loadOptions?: ImportWorkbookDataOptions) => {
        if (disposed) {
            console.warn('[univer-presets-plus] loadWorkbookData ignored: instance already disposed');
            return Promise.resolve(false);
        }
        return importWorkbookData(univer, univerAPI as UniverAPILike, data, {
            batchRowSize,
            ...loadOptions,
        });
    };

    const loadWorkbookDataTask = workbookData
        ? loadWorkbookData(workbookData, importWorkbookDataOptions)
        : undefined;

    const dispose = (disposeOptions?: DisposeSheetsCoreOptions) => {
        if (disposed) {
            return;
        }
        disposed = true;
        disposeSheetsCoreResources({
            univer,
            univerAPI: univerAPI as UniverAPILike & { dispose?: () => void },
            container,
            formulaWorker,
            options: disposeOptions,
        });
    };

    return {
        univer,
        univerAPI,
        importExcel,
        importExcelTask,
        loadWorkbookData,
        loadWorkbookDataTask,
        dispose,
        get disposed() {
            return disposed;
        },
        switchToEnglish: () => {
            if (disposed) {
                return;
            }
            switchSheetsCoreLocale(univer, 'en-US');
        },
        switchToChinese: () => {
            if (disposed) {
                return;
            }
            switchSheetsCoreLocale(univer, 'zh-CN');
        },
    };
}
