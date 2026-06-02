import type { Plugin, PluginCtor, Univer } from '@univerjs/presets';
import { createUniver, defaultTheme, LocaleType, mergeLocales } from '@univerjs/presets';
import { CalculationMode, UniverSheetsCorePreset, type IUniverSheetsCorePresetConfig } from '@univerjs/presets/preset-sheets-core';
export { CalculationMode, UniverSheetsCorePreset, createUniver, defaultTheme, LocaleType, mergeLocales, };
export type { Univer };
import type { PresetsPlusLocale } from './i18n/messages';
import { type ImportExcelWorkbookOptions, type ImportWorkbookDataOptions, type WorkbookSnapshot } from './utils/import-excel-workbook';
import { type DisposeSheetsCoreOptions } from './dispose';
import { type SheetsToolbarConfig } from './toolbar';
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
export declare function createUniverSheetsCore(options: CreateUniverSheetsCoreOptions): CreateUniverSheetsCoreResult;
