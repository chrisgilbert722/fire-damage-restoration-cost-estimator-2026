import { FireDamageResult } from '../logic/fireDamageCalculations';
interface ResultsPanelProps { result: FireDamageResult; }
export default function ResultsPanel({ result }: ResultsPanelProps) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const bg = result.repairCostHigh <= 50000 ? 'var(--color-positive)' : 'var(--color-negative)';
    return (
        <div className="results-panel" style={{ background: bg }}>
            <h2>Estimated Fire Damage Restoration Cost</h2>
            <div className="hero-number">{fmt(result.repairCostLow)} – {fmt(result.repairCostHigh)}</div>
            <div className="hero-label">total estimated restoration cost</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.structuralRepair)}</div><div className="stat-label">Structural</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.smokeCleanup)}</div><div className="stat-label">Smoke Cleanup</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.avgClaimAmount)}</div><div className="stat-label">Avg Claim</div></div>
            </div>
        </div>
    );
}
