import type { IUniverSheetsCorePresetConfig } from '@univerjs/presets/preset-sheets-core';

/** 工具栏布局模式 */
export type SheetsToolbarRibbonType = NonNullable<IUniverSheetsCorePresetConfig['ribbonType']>;

/** 菜单项配置（key 为 command id，如 sheet.command.set-range-bold） */
export type SheetsToolbarMenuConfig = IUniverSheetsCorePresetConfig['menu'];

/**
 * 工具栏 / 顶栏配置，会映射到 UniverSheetsCorePreset 的 UI 参数。
 */
export interface SheetsToolbarConfig {
    /** 是否显示顶部工具栏，默认 true */
    show?: boolean;
    /**
     * 工具栏布局
     * - classic：默认经典模式
     * - collapsed：紧凑模式
     * - simple：平铺模式
     */
    ribbonType?: SheetsToolbarRibbonType;
    /** 是否显示顶栏（含工具栏区域），默认 true */
    header?: boolean;
    /** 是否显示右键菜单，默认 true */
    contextMenu?: boolean;
    /** 按 command id 隐藏或禁用菜单项 */
    menu?: SheetsToolbarMenuConfig;
    /**
     * 是否显示本包注册的「导入 Excel」「计算公式」按钮，默认 true
     * 为 false 时等同 enableExcelImport: false
     */
    showImportButtons?: boolean;
}

export interface ResolvedToolbarPresetConfig {
    toolbar?: boolean;
    ribbonType?: SheetsToolbarRibbonType;
    header?: boolean;
    contextMenu?: boolean;
    menu?: SheetsToolbarMenuConfig;
}

export function resolveToolbarPresetConfig(
    toolbarConfig?: SheetsToolbarConfig,
): ResolvedToolbarPresetConfig {
    if (!toolbarConfig) {
        return {};
    }

    return {
        toolbar: toolbarConfig.show ?? true,
        ribbonType: toolbarConfig.ribbonType,
        header: toolbarConfig.header,
        contextMenu: toolbarConfig.contextMenu,
        menu: toolbarConfig.menu,
    };
}

export function shouldEnableExcelImportButtons(
    toolbarConfig?: SheetsToolbarConfig,
    enableExcelImport = true,
): boolean {
    if (!enableExcelImport) {
        return false;
    }
    return toolbarConfig?.showImportButtons !== false;
}
