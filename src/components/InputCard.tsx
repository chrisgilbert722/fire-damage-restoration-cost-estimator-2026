import { FireDamageInput } from '../logic/fireDamageCalculations';
interface Props { inputs: FireDamageInput; onInputChange: (inputs: Partial<FireDamageInput>) => void; }
export default function InputCard({ inputs, onInputChange }: Props) {
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Fire Damage Information</h2>
            <div className="input-grid">
                <div className="input-group">
                    <label htmlFor="severity">Fire Severity</label>
                    <select id="severity" value={inputs.severity} onChange={e => onInputChange({ severity: e.target.value as FireDamageInput['severity'] })}>
                        <option value="minor">Minor (contained)</option><option value="moderate">Moderate (spread damage)</option><option value="severe">Severe (major structural)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="affectedArea">Affected Area</label>
                    <select id="affectedArea" value={inputs.affectedArea} onChange={e => onInputChange({ affectedArea: e.target.value as FireDamageInput['affectedArea'] })}>
                        <option value="rooms">1-2 Rooms</option><option value="partial">Partial Home</option><option value="full">Full Home</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="smokeDamage">Smoke Damage</label>
                    <select id="smokeDamage" value={inputs.smokeDamage} onChange={e => onInputChange({ smokeDamage: e.target.value as FireDamageInput['smokeDamage'] })}>
                        <option value="no">No / Minimal</option><option value="yes">Yes (significant)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="homeSize">Home Size</label>
                    <select id="homeSize" value={inputs.homeSize} onChange={e => onInputChange({ homeSize: e.target.value as FireDamageInput['homeSize'] })}>
                        <option value="small">Small (under 1,500 sq ft)</option><option value="medium">Medium (1,500-2,500 sq ft)</option><option value="large">Large (2,500+ sq ft)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="region">Region</label>
                    <select id="region" value={inputs.region} onChange={e => onInputChange({ region: e.target.value as FireDamageInput['region'] })}>
                        <option value="low">Low cost area</option><option value="average">Average cost area</option><option value="high">High cost area</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
