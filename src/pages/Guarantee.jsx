import { useState } from "react";
import { Link } from "react-router-dom";
import { FaShieldAlt, FaUndo, FaHeadset, FaLock, FaChevronDown, FaChevronUp, FaPhoneAlt, FaEnvelope, FaExclamationCircle } from "react-icons/fa";

const promises = [
    { icon: <FaShieldAlt />, title: "Verified professionals", text: "Providers are verified and rated by real customers." },
    { icon: <FaUndo />, title: "30-day work guarantee", text: "If the same issue returns within 30 days, we arrange a free re-visit." },
    { icon: <FaLock />, title: "Transparent pricing", text: "Get an estimate before you book. No hidden charges." },
    { icon: <FaHeadset />, title: "Dedicated support", text: "Our team helps you from booking to complaint resolution." },
];

const steps = [
    { n: 1, title: "Report the issue", text: "Raise a complaint against your booking, with a photo if you have one." },
    { n: 2, title: "We review it", text: "Our support team checks the details and contacts the professional." },
    { n: 3, title: "We resolve it", text: "You get a free re-visit, a partial refund or another fair solution." },
];

const faqs = [
    { q: "What does the Service Guarantee cover?", a: "Poor workmanship, repeat issues within 30 days, late arrival and overcharging compared to the agreed estimate." },
    { q: "How long does complaint resolution take?", a: "Most complaints are reviewed within 24 hours and resolved within 3 working days." },
    { q: "Can I cancel a booking?", a: "Yes. You can cancel free of charge until the professional is on the way. Open My Bookings and choose Cancel." },
    { q: "Are prices fixed?", a: "Prices shown are estimates. The final charge can differ after the professional inspects the work, and any change is explained first." },
    { q: "Is this a real service?", a: "No. FixNear is a demo project, so the guarantee, refunds and support described here are for illustration only." },
];

export default function Guarantee() {
    const [open, setOpen] = useState(0);

    return (
        <>
            <section className="page-header">
                <div className="container">
                    <h1 className="mb-2"><FaShieldAlt className="me-2" />Service Guarantee</h1>
                    <p className="mb-0" style={{ color: "#cbd5e1" }}>Book with confidence. We stand behind every job.</p>
                </div>
            </section>

            <section className="section pb-0">
                <div className="container">
                    <div className="row g-4">
                        {promises.map((p) => (
                            <div className="col-sm-6 col-lg-3" key={p.title}>
                                <div className="fx-card p-4 text-center">
                                    <div className="service-icon mx-auto" style={{ background: "var(--green)" }}>{p.icon}</div>
                                    <h5>{p.title}</h5>
                                    <p className="text-muted small mb-0">{p.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="section-title">
                        <span className="eyebrow">Complaint resolution</span>
                        <h2>How we make things right</h2>
                    </div>
                    <div className="row g-4 text-center">
                        {steps.map((s) => (
                            <div className="col-md-4" key={s.n}>
                                <div className="step-num">{s.n}</div>
                                <h5>{s.title}</h5>
                                <p className="text-muted small">{s.text}</p>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-4">
                        <Link to="/complaints" className="btn btn-primary"><FaExclamationCircle className="me-2" />Raise a complaint</Link>
                    </div>
                </div>
            </section>

            <section className="section section-alt">
                <div className="container">
                    <div className="row g-5">
                        <div className="col-lg-7">
                            <h3 className="mb-4">Frequently asked questions</h3>
                            {faqs.map((f, i) => (
                                <div className="faq-item" key={f.q}>
                                    <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                                        {f.q}{open === i ? <FaChevronUp /> : <FaChevronDown />}
                                    </button>
                                    {open === i && <div className="faq-a">{f.a}</div>}
                                </div>
                            ))}
                        </div>
                        <div className="col-lg-5">
                            <div className="fx-card p-4" style={{ height: "auto" }}>
                                <h4 className="mb-3">Customer support</h4>
                                <p className="text-muted">Need help right now? Reach our support team.</p>
                                <p className="mb-2"><FaPhoneAlt className="me-2 text-primary" />+91 98765 43210</p>
                                <p className="mb-4"><FaEnvelope className="me-2 text-primary" />support@fixnear.demo</p>
                                <div className="d-grid gap-2">
                                    <Link to="/contact" className="btn btn-outline-primary">Send us a message</Link>
                                    <Link to="/complaints" className="btn btn-primary">View my complaints</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}