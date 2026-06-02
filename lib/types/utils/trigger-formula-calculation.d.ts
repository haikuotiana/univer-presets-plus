import type { UniverAPILike } from './progressive-workbook-loader';
export interface FormulaEngineLike {
    executeCalculation: () => void;
    onCalculationResultApplied: () => Promise<void>;
}
export declare function getFormulaEngine(univerAPI: UniverAPILike): FormulaEngineLike | null;
export declare function triggerFormulaCalculation(univerAPI: UniverAPILike): Promise<boolean>;
