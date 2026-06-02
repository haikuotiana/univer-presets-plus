import { LocaleType } from '@univerjs/presets';
import type { Univer } from '@univerjs/presets';
import type { PresetsPlusLocale } from './i18n/messages';
export declare function resolveLocaleType(locale: PresetsPlusLocale): LocaleType;
export declare function getSheetsCoreLocaleBundles(): {
    zhCN: {
        [x: string]: any;
    };
    enUS: {
        [x: string]: any;
    };
};
/**
 * 运行时切换 Univer 界面语言（需初始化时已注册 zh-CN / en-US 两套 locale）。
 */
export declare function switchSheetsCoreLocale(univer: Univer, locale: PresetsPlusLocale): void;
