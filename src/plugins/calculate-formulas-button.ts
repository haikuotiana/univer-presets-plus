import { FunctionIcon } from '@univerjs/icons';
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
import { triggerFormulaCalculation } from '../utils/trigger-formula-calculation';
import type { UniverAPILike } from '../utils/progressive-workbook-loader';

export interface ICalculateFormulasButtonPluginConfig {
    univerAPI: UniverAPILike;
}

class CalculateFormulasButtonPlugin extends Plugin {
    static override pluginName = 'calculate-formulas-plugin';

    constructor(
        private readonly _config: ICalculateFormulasButtonPluginConfig,
        @Inject(Injector) readonly _injector: Injector,
        @Inject(IMenuManagerService) private readonly menuManagerService: IMenuManagerService,
        @Inject(ICommandService) private readonly commandService: ICommandService,
        @Inject(ComponentManager) private readonly componentManager: ComponentManager,
    ) {
        super();
    }

    override onStarting() {
        this.disposeWithMe(
            this.componentManager.register('CalculateFormulasIcon', FunctionIcon),
        );

        const buttonId = 'calculate-formulas-button';
        const messages = getImportMessages();

        const command = {
            type: CommandType.OPERATION,
            id: buttonId,
            handler: () => {
                const { univerAPI } = this._config;
                if (!univerAPI) {
                    console.error('Calculate formulas plugin is not initialized');
                    return false;
                }

                return triggerFormulaCalculation(univerAPI);
            },
        };

        const menuItemFactory = () => ({
            id: buttonId,
            title: messages.calculateFormulasMenuTitle,
            tooltip: messages.calculateFormulasMenuTooltip,
            icon: 'CalculateFormulasIcon',
            type: MenuItemType.BUTTON,
        });

        this.menuManagerService.mergeMenu({
            [RibbonStartGroup.OTHERS]: {
                [buttonId]: {
                    order: 12,
                    menuItemFactory,
                },
            },
        });

        this.commandService.registerCommand(command);
    }
}

export default CalculateFormulasButtonPlugin;
