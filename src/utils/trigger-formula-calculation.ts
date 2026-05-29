import { getImportMessages } from '../i18n/messages';
import {
    createImportProgressOverlay,
    runWithCalculatingProgress,
} from './import-progress-overlay';
import type { UniverAPILike } from './progressive-workbook-loader';

export interface FormulaEngineLike {
    executeCalculation: () => void;
    onCalculationResultApplied: () => Promise<void>;
}

export function getFormulaEngine(univerAPI: UniverAPILike): FormulaEngineLike | null {
    const formulaEngine = univerAPI.getFormula?.();
    if (!formulaEngine?.executeCalculation || !formulaEngine.onCalculationResultApplied) {
        return null;
    }

    return formulaEngine as FormulaEngineLike;
}

export async function triggerFormulaCalculation(
    univerAPI: UniverAPILike,
): Promise<boolean> {
    const formulaEngine = getFormulaEngine(univerAPI);
    if (!formulaEngine) {
        console.error('Formula engine is not available');
        return false;
    }

    const messages = getImportMessages();
    const overlay = createImportProgressOverlay(messages.calculateFormulasTitle);

    try {
        await runWithCalculatingProgress(
            overlay,
            async () => {
                formulaEngine.executeCalculation();
                await formulaEngine.onCalculationResultApplied();
            },
            {
                message: messages.calculatingMessage,
                completeMessage: messages.calculateComplete,
            },
        );
        return true;
    } finally {
        overlay.close();
    }
}
