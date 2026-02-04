import { FireDamageResult, FireDamageInput } from '../logic/fireDamageCalculations';
interface Props { result: FireDamageResult; inputs: FireDamageInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const severityLabels: Record<string, string> = { minor: 'Minor', moderate: 'Moderate', severe: 'Severe' };
    const areaLabels: Record<string, string> = { rooms: '1-2 Rooms', partial: 'Partial Home', full: 'Full Home' };
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Cost Breakdown</h2>
            <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead>
            <tbody>
                <tr><td>Fire Severity</td><td style={{ textAlign: 'right' }}>{severityLabels[inputs.severity]}</td></tr>
                <tr><td>Affected Area</td><td style={{ textAlign: 'right' }}>{areaLabels[inputs.affectedArea]}</td></tr>
                <tr><td>Smoke Damage</td><td style={{ textAlign: 'right' }}>{inputs.smokeDamage === 'yes' ? 'Yes' : 'No'}</td></tr>
                <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Structural Repair</td><td style={{ textAlign: 'right' }}>{fmt(result.structuralRepair)}</td></tr>
                {result.smokeCleanup > 0 && <tr><td>Smoke Cleanup</td><td style={{ textAlign: 'right' }}>{fmt(result.smokeCleanup)}</td></tr>}
                <tr><td>Contents Cleaning</td><td style={{ textAlign: 'right' }}>{fmt(result.contentsClean)}</td></tr>
                <tr><td>Rebuilding</td><td style={{ textAlign: 'right' }}>{fmt(result.rebuilding)}</td></tr>
                <tr style={{ fontWeight: 700, fontSize: '1.1rem', color: result.repairCostHigh <= 50000 ? 'var(--color-positive)' : 'var(--color-negative)' }}><td>Total Cost</td><td style={{ textAlign: 'right' }}>{fmt(result.repairCostLow)} – {fmt(result.repairCostHigh)}</td></tr>
            </tbody></table>
        </div>
    );
}
