import { pricingRules, severityLevels } from "../data/pricing.js";

// Problem / severity / size inputs shared by the Price Estimator and Booking pages.
// selection = { problemId, severityId, sizeId }
export default function EstimateFields({ serviceId, selection, onChange }) {
    const rule = pricingRules[serviceId];
    if (!rule) return null;

    const set = (key, value) => onChange({ ...selection, [key]: value });

    return (
        <>
            <div className="mb-3">
                <label className="form-label fw-semibold">Type of problem</label>
                <select className="form-select" value={selection.problemId} onChange={(e) => set("problemId", e.target.value)}>
                    {rule.problems.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                </select>
            </div>

            <div className="mb-3">
                <label className="form-label fw-semibold">Problem severity</label>
                <div className="d-flex flex-wrap gap-2">
                    {severityLevels.map((s) => (
                        <button type="button" key={s.id} className={`chip ${selection.severityId === s.id ? "active" : ""}`}
                            onClick={() => set("severityId", s.id)} title={s.note}>
                            {s.label}
                        </button>
                    ))}
                </div>
                <small className="text-muted">{severityLevels.find((s) => s.id === selection.severityId)?.note}</small>
            </div>

            <div className="mb-3">
                <label className="form-label fw-semibold">{rule.sizeLabel}</label>
                <select className="form-select" value={selection.sizeId} onChange={(e) => set("sizeId", e.target.value)}>
                    {rule.sizes.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
            </div>
        </>
    );
}