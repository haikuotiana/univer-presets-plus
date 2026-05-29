import { LocaleService, LocaleType, mergeLocales } from '@univerjs/presets';
import type { Univer } from '@univerjs/presets';
import sheetsCoreEnUS from '@univerjs/presets/preset-sheets-core/locales/en-US';
import sheetsCoreZhCN from '@univerjs/presets/preset-sheets-core/locales/zh-CN';

import type { PresetsPlusLocale } from './i18n/messages';
import { setPresetsPlusLocale } from './i18n/messages';

const LOCALE_TYPE_MAP: Record<PresetsPlusLocale, LocaleType> = {
    'zh-CN': LocaleType.ZH_CN,
    'en-US': LocaleType.EN_US,
};

export function resolveLocaleType(locale: PresetsPlusLocale): LocaleType {
    return LOCALE_TYPE_MAP[locale];
}

export function getSheetsCoreLocaleBundles() {
    return {
        zhCN: mergeLocales(sheetsCoreZhCN),
        enUS: mergeLocales(sheetsCoreEnUS),
    };
}

/**
 * 运行时切换 Univer 界面语言（需初始化时已注册 zh-CN / en-US 两套 locale）。
 */
export function switchSheetsCoreLocale(univer: Univer, locale: PresetsPlusLocale) {
    setPresetsPlusLocale(locale);
    const injector = univer.__getInjector();
    const localeService = injector.get(LocaleService);
    localeService.setLocale(resolveLocaleType(locale));
}
