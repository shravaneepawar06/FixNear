import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaCalculator, FaClock, FaBolt, FaInfoCircle } from "react-icons/fa";
import EstimateFields from "../components/EstimateFields.jsx";
import services from "../data/services.js";
import { defaultSelection, calculateEstimate, EMERGENCY_MULTIPLIER } from "../data/pricing.js";

export default function PriceEstimator() {
    const [params] = useSearchParams();
    const startId = services.some((s) => s.id === params.get("service")) ? params.get("service") : "electrician";

    const [serviceId, setServiceId] = useState(startId);
    const [selection, setSelection] = useState(() => defaultSelection(startId));
    const [emergency, setEmergency] = useState(false);

    const service = services.find((s) => s.id === serviceId);
    const emergencyOn = emergency && service.emergency;
    const est = calculateEstimate(serviceId, selection, emergencyOn);

    const chooseService = (id) => {
        setServiceId(id);
        setSelection(defaultSelection(id)); // reset the dropdowns for the new service
    };

    const bookLink =
        `/booking?service=${serviceId}&problem=${selection.problemId}&severity=${selection.severityId}&size=${selection.sizeId}` +
        (emergencyOn ? "&type=emergency" : "");

    return (
        <>
            <section className="page-header">
                <div className="container">
                    <h1 className="mb-2"><FaCalculator className="me-2" />Smart Price Estimator</h1>
                    <p className="mb-0" style={{ color: "#cbd5e1" }}>Get an instant price range and duration before you book.</p>
                </div>
            </section>

            <section className="section pt-4">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-lg-7">
                            <div className="fx-card p-4" style={{ height: "auto" }}>
                                <h5 className="mb-3">1. Choose a service</h5>
                                <div className="d-flex flex-wrap gap-2 mb-4">
                                    {services.map((s) => {
                                        const Icon = s.icon;
                                        return (
                                            <button key={s.id} type="button" className={`chip ${serviceId === s.id ? "active" : ""}`} onClick={() => chooseService(s.id)}>
                                                <Icon className="me-1" />{s.name}
                                            </button>
                                        );
                                    })}
                                </div>

                                <h5 className="mb-3">2. Describe the work</h5>
                                <EstimateFields serviceId={serviceId} selection={selection} onChange={setSelection} />

                                <div className="form-check form-switch mt-4">
                                    <input className="form-check-input" type="checkbox" id="emergency" disabled={!service.emergency}
                                        checked={emergencyOn} onChange={(e) => setEmergency(e.target.checked)} />
                                    <label className="form-check-label" htmlFor="emergency">
                                        <FaBolt className="text-danger me-1" />Emergency service (priority, +{Math.round((EMERGENCY_MULTIPLIER - 1) * 100)}%)
                                    </label>
                                    {!service.emergency && <div className="small text-muted">Emergency is not available for {service.name}.</div>}
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-5">
                            <div className="sticky-lg">
                                <div className={`estimate-box ${emergencyOn ? "is-emergency" : ""}`}>
                                    {emergencyOn && <span className="emergency-tag mb-2" style={{ background: "#fff", color: "var(--red)" }}><FaBolt />EMERGENCY RATE</span>}
                                    <div className="small text-uppercase" style={{ opacity: 0.75, letterSpacing: ".1em" }}>Estimated price</div>
                                    <div className="estimate-price">₹{est.min} - ₹{est.max}</div>
                                    <div className="mt-2"><FaClock className="me-2" />Estimated duration: <strong>{est.duration}</strong></div>

                                    <hr style={{ borderColor: "rgba(255,255,255,.25)" }} />
                                    <ul className="list-unstyled small mb-3">
                                        <li className="d-flex justify-content-between py-1"><span style={{ opacity: 0.75 }}>Service</span><strong>{service.name}</strong></li>
                                        <li className="d-flex justify-content-between py-1"><span style={{ opacity: 0.75 }}>Problem</span><strong>{est.problem.label}</strong></li>
                                        <li className="d-flex justify-content-between py-1"><span style={{ opacity: 0.75 }}>Severity</span><strong>{est.severity.label}</strong></li>
                                        <li className="d-flex justify-content-between py-1"><span style={{ opacity: 0.75 }}>Scope</span><strong>{est.size.label}</strong></li>
                                        <li className="d-flex justify-content-between py-1"><span style={{ opacity: 0.75 }}>Type</span><strong>{emergencyOn ? "Emergency" : "Normal"}</strong></li>
                                    </ul>

                                    <div className="d-grid gap-2">
                                        <Link to={bookLink} className="btn btn-light fw-bold text-primary">Book this service</Link>
                                        <Link to={`/providers?service=${serviceId}`} className="btn btn-outline-light">Find {service.name} providers</Link>
                                    </div>
                                </div>
                                <p className="small text-muted mt-3"><FaInfoCircle className="me-1" />These prices are estimates only. The actual charge may differ after the professional inspects the work.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}