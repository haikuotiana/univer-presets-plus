import type { Univer } from '@univerjs/presets';
import { ICommandService, Injector, Plugin } from '@univerjs/presets';
import { ComponentManager, IMenuManagerService } from '@univerjs/presets/preset-sheets-core';
import type { UniverAPILike } from '../utils/progressive-workbook-loader';
export interface IImportExcelButtonPluginConfig {
    univer: Univer;
    univerAPI: UniverAPILike;
    batchRowSize?: number;
}
declare class ImportExcelButtonPlugin extends Plugin {
    private readonly _config;
    readonly _injector: Injector;
    private readonly menuManagerService;
    private readonly commandService;
    private readonly componentManager;
    static pluginName: string;
    constructor(_config: IImportExcelButtonPluginConfig, _injector: Injector, menuManagerService: IMenuManagerService, commandService: ICommandService, componentManager: ComponentManager);
    onStarting(): void;
}
export default ImportExcelButtonPlugin;
