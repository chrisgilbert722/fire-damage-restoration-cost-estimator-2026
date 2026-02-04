export interface FireDamageInput {
    severity: 'minor' | 'moderate' | 'severe';
    affectedArea: 'rooms' | 'partial' | 'full';
    smokeDamage: 'no' | 'yes';
    homeSize: 'small' | 'medium' | 'large';
    region: 'low' | 'average' | 'high';
}

export interface FireDamageResult {
    repairCostLow: number;
    repairCostHigh: number;
    structuralRepair: number;
    smokeCleanup: number;
    contentsClean: number;
    rebuilding: number;
    avgClaimAmount: number;
}

export const defaultValues: FireDamageInput = {
    severity: 'moderate',
    affectedArea: 'partial',
    smokeDamage: 'yes',
    homeSize: 'medium',
    region: 'average'
};

export function calculateFireDamage(input: FireDamageInput): FireDamageResult {
    const severityCosts: Record<string, number> = { minor: 12000, moderate: 45000, severe: 120000 };
    const areaMultiplier: Record<string, number> = { rooms: 0.4, partial: 1.0, full: 2.2 };
    const sizeMultiplier: Record<string, number> = { small: 0.7, medium: 1.0, large: 1.5 };
    const regionMultiplier: Record<string, number> = { low: 0.85, average: 1.0, high: 1.30 };

    const baseCost = severityCosts[input.severity];
    const smokeAddon = input.smokeDamage === 'yes' ? 1.25 : 1.0;
    const totalMultiplier = areaMultiplier[input.affectedArea] * sizeMultiplier[input.homeSize] *
                           regionMultiplier[input.region] * smokeAddon;
    const totalCost = baseCost * totalMultiplier;

    const structuralRepair = Math.round(totalCost * 0.45);
    const smokeCleanup = input.smokeDamage === 'yes' ? Math.round(totalCost * 0.20) : 0;
    const contentsClean = Math.round(totalCost * 0.15);
    const rebuilding = Math.round(totalCost * 0.20);

    const repairCostLow = Math.round(totalCost * 0.85);
    const repairCostHigh = Math.round(totalCost * 1.15);
    const avgClaimAmount = 77000;

    return {
        repairCostLow,
        repairCostHigh,
        structuralRepair,
        smokeCleanup,
        contentsClean,
        rebuilding,
        avgClaimAmount
    };
}
