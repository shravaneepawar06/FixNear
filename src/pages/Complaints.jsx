import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaExclamationCircle, FaTrash } from "react-icons/fa";
import services from "../data/services.js";
import providers from "../data/providers.js";
import { formatDate, generateId } from "../utils/helpers.js";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useBookings } from "../context/BookingContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const categories = ["Late arrival", "Poor quality of work", "Overcharged", "Unprofessional behaviour", "Damage during service", "Other"];
const statuses = [
    { label: "Submitted", css: "status-submitted", note: "We have received your complaint." },
    { label: "Under Review", css: "status-review", note: "Our support team is looking into it." },
    { label: "Resolved", css: "status-resolved", note: "The issue has been resolved." },
];
const MAX_IMAGE_KB = 500;

export default function Complaints() {
    const [params] = useSearchParams();
    const { currentUser } = useAuth();
    const { myBookings } = useBookings();
    const { showToast } = useToast();
    const [allComplaints, setAllComplaints] = useLocalStorage("fixnear_complaints", []);

    const myComplaints = allComplaints
        .filter((c) => c.userId === currentUser.id)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const usableBookings = myBookings.filter((b) => b.status !== "cancelled");

    const preset = params.get("booking");
    const [form, setForm] = useState({
        bookingId: usableBookings.some((b) => b.id === preset) ? preset : "",
        category: "",
        description: "",
    });
    const [image, setImage] = useState("");
    const [fileKey, setFileKey] = useState(0); // changing this clears the file input
    const [errors, setErrors] = useState({});

    const setField = (key, value) => {
        setForm((f) => ({ ...f, [key]: value }));
        setErrors((e) => ({ ...e, [key]: undefined }));
    };

    const handleFile = (e) => {
        const file = e.target.files[0];
        setErrors((x) => ({ ...x, image: undefined }));
        if (!file) { setImage(""); return; }

        let problem = "";
        if (!file.type.startsWith("image/")) problem = "Please choose an image file (JPG, PNG, etc.).";
        else if (file.size > MAX_IMAGE_KB * 1024) problem = `Image must be smaller than ${MAX_IMAGE_KB} KB.`;
        if (problem) {
            setErrors((x) => ({ ...x, image: problem }));
            setImage("");
            setFileKey((k) => k + 1);
            return;
        }

        const reader = new FileReader();
        reader.onload = () => setImage(reader.result);
        reader.readAsDataURL(file);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = {};
        if (!form.bookingId) errs.bookingId = "Please select a booking.";
        if (!form.category) errs.category = "Please select a category.";
        if (form.description.trim().length < 20) errs.description = "Please describe the issue in at least 20 characters.";
        if (errors.image) errs.image = errors.image;
        setErrors(errs);
        if (Object.keys(errs).length > 0) {
            showToast("Please fix the highlighted fields.", "error");
            return;
        }

        const complaint = {
            id: generateId("CMP").toUpperCase(),
            userId: currentUser.id,
            bookingId: form.bookingId,
            category: form.category,
            description: form.description.trim(),
            image,
            statusIndex: 0,
            createdAt: new Date().toISOString(),
        };
        setAllComplaints((prev) => [complaint, ...prev]);
        setForm({ bookingId: "", category: "", description: "" });
        setImage("");
        setFileKey((k) => k + 1);
        showToast(`Complaint ${complaint.id} submitted.`);
    };

    const remove = (id) => {
        if (window.confirm("Delete this complaint from your history?")) {
            setAllComplaints((prev) => prev.filter((c) => c.id !== id));
            showToast("Complaint deleted.", "info");
        }
    };

    return (
        <>
            <section className="page-header">
                <div className="container">
                    <h1 className="mb-2"><FaExclamationCircle className="me-2" />Complaints</h1>
                    <p className="mb-0" style={{ color: "#cbd5e1" }}>Something not right? Tell us and we'll help resolve it. See our <Link to="/guarantee" className="text-white text-decoration-underline">Service Guarantee</Link>.</p>
                </div>
            </section>

            <section className="section pt-4">
                <div className="container">
                    <div className="row g-4">
                        {/* FORM */}
                        <div className="col-lg-5">
                            <div className="fx-card p-4" style={{ height: "auto" }}>
                                <h4 className="mb-3">Submit a complaint</h4>
                                {usableBookings.length === 0 ? (
                                    <div className="empty-state py-4">
                                        <p>You need a booking before you can raise a complaint.</p>
                                        <Link to="/services" className="btn btn-primary">Book a service</Link>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} noValidate>
                                        <label className="form-label fw-semibold">Booking ID</label>
                                        <select className={`form-select ${errors.bookingId ? "is-invalid" : ""}`} value={form.bookingId} onChange={(e) => setField("bookingId", e.target.value)}>
                                            <option value="">Select a booking</option>
                                            {usableBookings.map((b) => (
                                                <option key={b.id} value={b.id}>{b.id} - {services.find((s) => s.id === b.serviceId)?.name} ({formatDate(b.date)})</option>
                                            ))}
                                        </select>
                                        {errors.bookingId && <div className="text-danger small mt-1">{errors.bookingId}</div>}

                                        <label className="form-label fw-semibold mt-3">Category</label>
                                        <select className={`form-select ${errors.category ? "is-invalid" : ""}`} value={form.category} onChange={(e) => setField("category", e.target.value)}>
                                            <option value="">Select a category</option>
                                            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                        {errors.category && <div className="text-danger small mt-1">{errors.category}</div>}

                                        <label className="form-label fw-semibold mt-3">Describe the issue</label>
                                        <textarea className={`form-control ${errors.description ? "is-invalid" : ""}`} rows={4} maxLength={600} value={form.description}
                                            onChange={(e) => setField("description", e.target.value)} placeholder="What happened? Please include as much detail as you can." />
                                        <div className="d-flex justify-content-between small text-muted mt-1">
                                            <span className="text-danger">{errors.description}</span>
                                            <span>{form.description.length}/600</span>
                                        </div>

                                        <label className="form-label fw-semibold mt-3">Photo (optional)</label>
                                        <input key={fileKey} type="file" accept="image/*" className={`form-control ${errors.image ? "is-invalid" : ""}`} onChange={handleFile} />
                                        {errors.image && <div className="text-danger small mt-1">{errors.image}</div>}
                                        {image && <img src={image} alt="Attachment preview" className="complaint-thumb mt-2" />}
                                        <div className="small text-muted mt-1">Max {MAX_IMAGE_KB} KB.</div>

                                        <button type="submit" className="btn btn-primary w-100 mt-4">Submit complaint</button>
                                    </form>
                                )}
                            </div>
                        </div>

                        {/* HISTORY */}
                        <div className="col-lg-7">
                            <h4 className="mb-3">Complaint history ({myComplaints.length})</h4>
                            {myComplaints.length === 0 ? (
                                <div className="empty-state fx-card py-4"><p className="mb-0">No complaints submitted. We hope it stays that way!</p></div>
                            ) : (
                                myComplaints.map((c) => {
                                    const booking = myBookings.find((b) => b.id === c.bookingId);
                                    const service = services.find((s) => s.id === booking?.serviceId);
                                    const provider = providers.find((p) => p.id === booking?.providerId);
                                    const st = statuses[c.statusIndex];
                                    return (
                                        <div className="fx-card p-4 mb-3" style={{ height: "auto" }} key={c.id}>
                                            <div className="d-flex flex-wrap justify-content-between gap-2 mb-2">
                                                <div>
                                                    <div className="fw-bold">{c.id}</div>
                                                    <small className="text-muted">Booking {c.bookingId} {service && `• ${service.name}`} {provider && `• ${provider.name}`}</small>
                                                </div>
                                                <span className={`status-badge ${st.css} align-self-start`}>{st.label}</span>
                                            </div>
                                            <div className="fw-semibold small mb-1">{c.category}</div>
                                            <p className="text-muted small mb-2">{c.description}</p>
                                            {c.image && <img src={c.image} alt="Complaint attachment" className="complaint-thumb mb-2" />}

                                            <div className={`mini-steps mb-1 ${c.statusIndex === 2 ? "resolved" : ""}`}>
                                                {statuses.map((s, i) => <span key={s.label} className={i <= c.statusIndex ? "on" : ""} />)}
                                            </div>
                                            <small className="text-muted d-block mb-2">{st.note} Filed on {new Date(c.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}.</small>

                                            <div className="d-flex gap-2">
                                                <button className="btn btn-outline-danger btn-sm" onClick={() => remove(c.id)}><FaTrash className="me-1" />Delete</button>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}