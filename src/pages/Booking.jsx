import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaBolt, FaCheckCircle, FaClock, FaShieldAlt, FaMapMarkerAlt } from "react-icons/fa";
import EstimateFields from "../components/EstimateFields.jsx";
import RatingStars from "../components/RatingStars.jsx";
import services from "../data/services.js";
import providers from "../data/providers.js";
import { timeSlots } from "../data/providerExtras.js";
import { pricingRules, defaultSelection, calculateEstimate } from "../data/pricing.js";
import { calculateTrustScore } from "../utils/trustScore.js";
import { addDays, formatDate } from "../utils/helpers.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useBookings } from "../context/BookingContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

// Start hour of each slot, used to disable slots that have already passed today
const slotStartHour = { "9 AM - 12 PM": 9, "12 PM - 3 PM": 12, "3 PM - 6 PM": 15, "6 PM - 8 PM": 18 };

// Builds the first form values from the URL (?service=..&provider=..&type=emergency, etc.)
function buildInitialForm(params) {
    const providerParam = providers.find((p) => p.id === Number(params.get("provider")));
    const serviceParam = params.get("service");
    const serviceId = services.some((s) => s.id === serviceParam) ? serviceParam : providerParam?.service || "";
    const providerId = providerParam && providerParam.service === serviceId ? providerParam.id : "";

    let selection = { problemId: "", severityId: "minor", sizeId: "" };
    if (serviceId) {
        const rule = pricingRules[serviceId];
        const base = defaultSelection(serviceId);
        const pick = (list, value, fallback) => (list.some((x) => x.id === value) ? value : fallback);
        selection = {
            problemId: pick(rule.problems, params.get("problem"), base.problemId),
            severityId: ["minor", "moderate", "major"].includes(params.get("severity")) ? params.get("severity") : "minor",
            sizeId: pick(rule.sizes, params.get("size"), base.sizeId),
        };
    }

    return {
        serviceId, providerId, selection,
        date: "", slot: "", address: "", instructions: "", saveAddress: false,
        type: params.get("type") === "emergency" ? "emergency" : "normal",
    };
}

export default function Booking() {
    const [params] = useSearchParams();
    const { currentUser, updateProfile } = useAuth();
    const { addBooking, isSlotTaken } = useBookings();
    const { showToast } = useToast();

    const [form, setForm] = useState(() => buildInitialForm(params));
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [confirmed, setConfirmed] = useState(null);

    const service = services.find((s) => s.id === form.serviceId);
    const provider = providers.find((p) => p.id === form.providerId);
    const providerOptions = providers.filter((p) => p.service === form.serviceId);
    const savedAddresses = currentUser?.addresses || [];

    // Emergency only works for urgent services and providers who are available today
    const emergencyAllowed = !service || (service.emergency && (!provider || provider.available));
    const isEmergency = form.type === "emergency" && emergencyAllowed;
    const minDate = provider && !provider.available ? addDays(1) : addDays(0);
    const maxDate = addDays(60);
    const estimate = service ? calculateEstimate(form.serviceId, form.selection, isEmergency) : null;

    const setField = (key, value) => {
        setForm((f) => ({ ...f, [key]: value }));
        setErrors((e) => ({ ...e, [key]: undefined }));
    };

    const changeService = (id) => {
        setForm((f) => ({ ...f, serviceId: id, providerId: "", slot: "", selection: id ? defaultSelection(id) : f.selection }));
        setErrors((e) => ({ ...e, serviceId: undefined, providerId: undefined }));
    };

    const slotDisabled = (slot) =>
        isSlotTaken(provider.id, form.date, slot) || (form.date === addDays(0) && slotStartHour[slot] <= new Date().getHours());

    const validate = () => {
        const e = {};
        if (!form.serviceId) e.serviceId = "Please select a service.";
        if (form.serviceId && !form.providerId) e.providerId = "Please select a provider.";
        if (form.type === "emergency" && !emergencyAllowed) e.type = "Emergency booking is not available for this choice.";
        if (!isEmergency) {
            if (!form.date) e.date = "Please choose a date.";
            else if (form.date < minDate || form.date > maxDate) e.date = provider && !provider.available ? "This provider is busy today. Choose a later date." : "Choose a date within the next 60 days.";
            if (!form.slot) e.slot = "Please choose a time slot.";
            else if (provider && form.date && slotDisabled(form.slot)) e.slot = "That slot is no longer available.";
        }
        if (form.address.trim().length < 10) e.address = "Please enter your full address (at least 10 characters).";
        return e;
    };

    const handleSubmit = (ev) => {
        ev.preventDefault();
        const errs = validate();
        setErrors(errs);
        if (Object.keys(errs).length > 0) {
            showToast("Please fix the highlighted fields.", "error");
            return;
        }

        setSubmitting(true);
        setTimeout(() => {
            const address = form.address.trim();
            const booking = addBooking({
                serviceId: form.serviceId,
                providerId: form.providerId,
                date: isEmergency ? addDays(0) : form.date,
                slot: isEmergency ? "ASAP (30-60 mins)" : form.slot,
                address,
                instructions: form.instructions.trim(),
                type: isEmergency ? "emergency" : "normal",
                problemId: form.selection.problemId,
                severityId: form.selection.severityId,
                sizeId: form.selection.sizeId,
                estimateMin: estimate.min,
                estimateMax: estimate.max,
                duration: estimate.duration,
            });
            if (form.saveAddress && !savedAddresses.includes(address)) {
                updateProfile({ addresses: [...savedAddresses, address] });
            }
            setSubmitting(false);
            setConfirmed(booking);
            showToast("Booking confirmed!");
        }, 700);
    };

    /* ---------- SUCCESS SCREEN ---------- */
    if (confirmed) {
        return (
            <div className="container py-5" style={{ maxWidth: 640 }}>
                <div className="fx-card p-5 text-center" style={{ height: "auto" }}>
                    <FaCheckCircle size={56} className="text-success mb-3" />
                    <h2>Booking Confirmed!</h2>
                    {confirmed.type === "emergency" && <span className="emergency-tag mb-2"><FaBolt />EMERGENCY REQUEST</span>}
                    <p className="text-muted">Your booking ID is</p>
                    <div className="fs-3 fw-bold text-primary mb-3">{confirmed.id}</div>
                    <p className="small text-muted">
                        {service?.name} with {providers.find((p) => p.id === confirmed.providerId)?.name}<br />
                        {formatDate(confirmed.date)} • {confirmed.slot}<br />
                        Estimated: ₹{confirmed.estimateMin} - ₹{confirmed.estimateMax}
                    </p>
                    <div className="d-flex flex-wrap gap-2 justify-content-center mt-4">
                        <Link to={`/track/${confirmed.id}`} className="btn btn-primary">Track Booking</Link>
                        <Link to="/my-bookings" className="btn btn-outline-primary">My Bookings</Link>
                        <Link to="/services" className="btn btn-outline-secondary">Book another service</Link>
                    </div>
                </div>
            </div>
        );
    }

    const err = (key) => errors[key] && <div className="text-danger small mt-1">{errors[key]}</div>;

    /* ---------- BOOKING FORM ---------- */
    return (
        <>
            <section className="page-header">
                <div className="container">
                    <h1 className="mb-2">Book a Service</h1>
                    <p className="mb-0" style={{ color: "#cbd5e1" }}>Fill in the details and confirm your booking in under a minute.</p>
                </div>
            </section>

            <section className="section pt-4">
                <div className="container">
                    <form onSubmit={handleSubmit} noValidate>
                        <div className="row g-4">
                            <div className="col-lg-8">
                                {/* SERVICE + PROVIDER */}
                                <div className="fx-card p-4 mb-4" style={{ height: "auto" }}>
                                    <h5 className="mb-3">1. Service &amp; provider</h5>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">Service</label>
                                            <select className={`form-select ${errors.serviceId ? "is-invalid" : ""}`} value={form.serviceId} onChange={(e) => changeService(e.target.value)}>
                                                <option value="">Select a service</option>
                                                {services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                                            </select>
                                            {err("serviceId")}
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold">Provider</label>
                                            <select className={`form-select ${errors.providerId ? "is-invalid" : ""}`} value={form.providerId} disabled={!form.serviceId}
                                                onChange={(e) => { setField("providerId", e.target.value ? Number(e.target.value) : ""); setField("slot", ""); }}>
                                                <option value="">{form.serviceId ? "Select a provider" : "Choose a service first"}</option>
                                                {providerOptions.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.location}) {p.available ? "" : "- Busy today"}</option>)}
                                            </select>
                                            {err("providerId")}
                                        </div>
                                    </div>

                                    {provider && (
                                        <div className="d-flex flex-wrap align-items-center gap-3 mt-3 p-3 rounded-3" style={{ background: "var(--bg)" }}>
                                            <div className="flex-grow-1">
                                                <strong>{provider.name}</strong> <RatingStars rating={provider.rating} /> <small className="text-muted">{provider.rating}</small>
                                                <div className="small text-muted"><FaMapMarkerAlt className="me-1" />{provider.location}, Mumbai • {provider.experience} yrs</div>
                                            </div>
                                            <span className="pill trust-chip"><FaShieldAlt className="me-1" />Trust {calculateTrustScore(provider)}/100</span>
                                            <Link to={`/providers/${provider.id}`} className="small fw-semibold">View profile</Link>
                                        </div>
                                    )}
                                </div>

                                {/* WORK DETAILS */}
                                {service && (
                                    <div className="fx-card p-4 mb-4" style={{ height: "auto" }}>
                                        <h5 className="mb-3">2. Work details</h5>
                                        <EstimateFields serviceId={form.serviceId} selection={form.selection} onChange={(s) => setField("selection", s)} />
                                    </div>
                                )}

                                {/* TYPE */}
                                <div className="fx-card p-4 mb-4" style={{ height: "auto" }}>
                                    <h5 className="mb-3">3. Service type</h5>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label className={`type-card ${!isEmergency ? "active" : ""}`}>
                                                <input type="radio" name="type" checked={!isEmergency} onChange={() => setField("type", "normal")} />
                                                <div className="fw-bold"><FaClock className="me-2 text-primary" />Normal</div>
                                                <small className="text-muted">Pick your own date and time slot.</small>
                                            </label>
                                        </div>
                                        <div className="col-md-6">
                                            <label className={`type-card emergency ${isEmergency ? "active" : ""} ${!emergencyAllowed ? "disabled" : ""}`}>
                                                <input type="radio" name="type" disabled={!emergencyAllowed} checked={isEmergency} onChange={() => setField("type", "emergency")} />
                                                <div className="fw-bold text-danger"><FaBolt className="me-2" />Emergency (+50%)</div>
                                                <small className="text-muted">Priority dispatch in 30-60 minutes, today.</small>
                                            </label>
                                        </div>
                                    </div>
                                    {!emergencyAllowed && (
                                        <div className="small text-muted mt-2">
                                            {service && !service.emergency ? `Emergency is not offered for ${service.name}.` : "This provider is busy today, so emergency is unavailable."}
                                        </div>
                                    )}
                                    {err("type")}
                                </div>

                                {/* DATE + SLOT */}
                                {!isEmergency && (
                                    <div className="fx-card p-4 mb-4" style={{ height: "auto" }}>
                                        <h5 className="mb-3">4. Date &amp; time</h5>
                                        <div className="mb-3" style={{ maxWidth: 260 }}>
                                            <label className="form-label fw-semibold">Booking date</label>
                                            <input type="date" className={`form-control ${errors.date ? "is-invalid" : ""}`} value={form.date} min={minDate} max={maxDate}
                                                onChange={(e) => { setField("date", e.target.value); setField("slot", ""); }} />
                                            {err("date")}
                                        </div>
                                        <label className="form-label fw-semibold">Time slot</label>
                                        {provider && form.date ? (
                                            <div className="d-flex flex-wrap gap-2">
                                                {timeSlots.map((slot) => (
                                                    <button type="button" key={slot} disabled={slotDisabled(slot)} className={`chip ${form.slot === slot ? "active" : ""}`} onClick={() => setField("slot", slot)}>
                                                        {slot}
                                                    </button>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="small text-muted">Choose a provider and a date to see available slots.</div>
                                        )}
                                        <small className="text-muted d-block mt-2">Crossed-out slots are already taken or have passed.</small>
                                        {err("slot")}
                                    </div>
                                )}

                                {/* ADDRESS */}
                                <div className="fx-card p-4" style={{ height: "auto" }}>
                                    <h5 className="mb-3">{isEmergency ? "4" : "5"}. Address &amp; instructions</h5>
                                    {savedAddresses.length > 0 && (
                                        <select className="form-select mb-3" value="" onChange={(e) => e.target.value && setField("address", e.target.value)}>
                                            <option value="">Use a saved address...</option>
                                            {savedAddresses.map((a) => <option key={a} value={a}>{a}</option>)}
                                        </select>
                                    )}
                                    <label className="form-label fw-semibold">Full address</label>
                                    <textarea className={`form-control ${errors.address ? "is-invalid" : ""}`} rows={3} value={form.address}
                                        onChange={(e) => setField("address", e.target.value)} placeholder="Flat / building, street, area, PIN code" />
                                    {err("address")}
                                    <div className="form-check mt-2 mb-3">
                                        <input className="form-check-input" type="checkbox" id="saveAddress" checked={form.saveAddress} onChange={(e) => setField("saveAddress", e.target.checked)} />
                                        <label className="form-check-label small" htmlFor="saveAddress">Save this address to my profile</label>
                                    </div>
                                    <label className="form-label fw-semibold">Additional instructions (optional)</label>
                                    <textarea className="form-control" rows={2} value={form.instructions} onChange={(e) => setField("instructions", e.target.value)}
                                        placeholder="e.g. Please call before arriving. Gate code is 1234." />
                                </div>
                            </div>

                            {/* SUMMARY */}
                            <div className="col-lg-4">
                                <div className="sticky-lg">
                                    <div className={`estimate-box ${isEmergency ? "is-emergency" : ""}`}>
                                        {isEmergency && <span className="emergency-tag mb-2" style={{ background: "#fff", color: "var(--red)" }}><FaBolt />EMERGENCY REQUEST</span>}
                                        <h5 className="mb-3">Booking summary</h5>
                                        <ul className="list-unstyled small mb-3">
                                            <li className="d-flex justify-content-between py-1"><span style={{ opacity: 0.75 }}>Service</span><strong>{service?.name || "-"}</strong></li>
                                            <li className="d-flex justify-content-between py-1"><span style={{ opacity: 0.75 }}>Provider</span><strong>{provider?.name || "-"}</strong></li>
                                            <li className="d-flex justify-content-between py-1"><span style={{ opacity: 0.75 }}>When</span><strong>{isEmergency ? "ASAP, today" : form.date && form.slot ? `${formatDate(form.date)}, ${form.slot}` : "-"}</strong></li>
                                            <li className="d-flex justify-content-between py-1"><span style={{ opacity: 0.75 }}>Duration</span><strong>{estimate?.duration || "-"}</strong></li>
                                        </ul>
                                        <div className="small" style={{ opacity: 0.75 }}>Estimated price</div>
                                        <div className="estimate-price mb-3">{estimate ? `₹${estimate.min} - ₹${estimate.max}` : "₹ --"}</div>
                                        <button type="submit" className="btn btn-light w-100 fw-bold text-primary py-2" disabled={submitting}>
                                            {submitting ? "Confirming..." : "Confirm Booking"}
                                        </button>
                                    </div>
                                    <p className="small text-muted mt-3 mb-0">Prices are estimates. The final charge may differ after inspection. You can cancel free of charge until the provider is on the way.</p>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </section>
        </>
    );
}