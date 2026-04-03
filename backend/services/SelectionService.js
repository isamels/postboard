import { SelectionQuery, SelectionRule } from "../models/SelectionRules.js"

export const buildSelectionTree = (data, validMCols, validSCols) => {
    if (data.column) // leaf
        return new SelectionRule(data.column, data.value, data.logic, validMCols, validSCols);

    const composite = new SelectionQuery(data.logic);
    if (data.children && Array.isArray(data.children)) {
        data.children.forEach(child => {
            composite.add(buildSelectionTree(child, validMCols, validSCols));
        });
    }
    return composite;
}