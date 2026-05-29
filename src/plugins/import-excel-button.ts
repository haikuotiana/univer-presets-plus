import type { Univer } from '@univerjs/presets';
import { FolderIcon } from '@univerjs/icons';
import {
    CommandType,
    ICommandService,
    Inject,
    Injector,
    Plugin,
} from '@univerjs/presets';
import {
    ComponentManager,
    IMenuManagerService,
    MenuItemType,
    RibbonStartGroup,
} from '@univerjs/presets/preset-sheets-core';

import { getImportMessages } from '../i18n/messages';
import { importExcelWorkbook, selectExcelFile } from '../utils/import-excel-workbook';
import type { UniverAPILike } from '../utils/progressive-workbook-loader';

export interface IImportExcelButtonPluginConfig {
    univer: Univer;
    univerAPI: UniverAPILike;
    batchRowSize?: number;
}

class ImportExcelButtonPlugin extends Plugin {
    static override pluginName = 'import-excel-plugin';

    constructor(
        private readonly _config: IImportExcelButtonPluginConfig,
        @Inject(Injector) readonly _injector: Injector,
        @Inject(IMenuManagerService) private readonly menuManagerService: IMenuManagerService,
        @Inject(ICommandService) private readonly commandService: ICommandService,
        @Inject(ComponentManager) private readonly componentManager: ComponentManager,
    ) {
        super();
    }

    override onStarting() {
        this.disposeWithMe(
            this.componentManager.register('ImportExcelIcon', FolderIcon),
        );

        const buttonId = 'import-excel-button';
        const messages = getImportMessages();

        const command = {
            type: CommandType.OPERATION,
            id: buttonId,
            handler: () => {
                const { univer, univerAPI, batchRowSize = 50 } = this._config;
                if (!univer || !univerAPI) {
                    console.error('Import Excel plugin is not initialized');
                    return false;
                }

                return selectExcelFile()
                    .then((file) => {
                        if (!file) {
                            return false;
                        }

                        return importExcelWorkbook(univer, univerAPI, file, {
                            batchRowSize,
                        });
                    })
                    .catch((error) => {
                        console.error('[univer-presets-plus] Import Excel command failed:', error);
                        return false;
                    });
            },
        };

        const menuItemFactory = () => ({
            id: buttonId,
            title: messages.importExcelMenuTitle,
            tooltip: messages.importExcelMenuTooltip,
            icon: 'ImportExcelIcon',
            type: MenuItemType.BUTTON,
        });

        this.menuManagerService.mergeMenu({
            [RibbonStartGroup.OTHERS]: {
                [buttonId]: {
                    order: 11,
                    menuItemFactory,
                },
            },
        });

        this.commandService.registerCommand(command);
    }
}

export default ImportExcelButtonPlugin;
