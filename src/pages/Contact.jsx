import { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import { useToast } from "../context/ToastContext.jsx";
import useLocalStorage from "../hooks/useLocalStorage.js";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const info = [
    { icon: <FaPhoneAlt />, title: "Call us", text: "+91 98765 43210" },
    { icon: <FaEnvelope />, title: "Email us", text: "support@fixnear.demo" },
    { icon: <FaMapMarkerAlt />, title: "Visit us", text: "Andheri West, Mumbai, India" },
    { icon: <FaClock />, title: "Support hours", text: "Mon - Sat, 9 AM - 8 PM" },
];

export default function Contact() {
    const { showToast } = useToast();
    const [messages, setMessages] = useLocalStorage("fixnear_messages", []);

    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: undefined });
        setSent(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = {};
        if (form.name.trim().length < 2) errs.name = "Please enter your name.";
        if (!emailRegex.test(form.email.trim())) errs.email = "Enter a valid email address.";
        if (form.subject.trim().length < 3) errs.subject = "Please add a subject.";
        if (form.message.trim().length < 10) errs.message = "Message must be at least 10 characters.";
        setErrors(errs);
        if (Object.keys(errs).length > 0) return;

        setMessages([...messages, { id: Date.now(), ...form, date: new Date().toISOString() }]);
        setForm({ name: "", email: "", subject: "", message: "" });
        setSent(true);
        showToast("Message sent. We'll get back to you soon (demo).");
    };

    return (
        <>
            <section className="page-header">
                <div className="container">
                    <h1 className="mb-2">Contact Us</h1>
                    <p className="mb-0" style={{ color: "#cbd5e1" }}>Questions, feedback or need help? We'd love to hear from you.</p>
                </div>
            </section>

            <section className="section pt-4">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-lg-5">
                            <div className="fx-card p-4" style={{ height: "auto" }}>
                                <h4 className="mb-4">Get in touch</h4>
                                {info.map((i) => (
                                    <div className="info-tile mb-4" key={i.title}>
                                        <div className="service-icon" style={{ background: "var(--blue)" }}>{i.icon}</div>
                                        <div><div className="fw-bold">{i.title}</div><div className="text-muted">{i.text}</div></div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="col-lg-7">
                            <div className="fx-card p-4" style={{ height: "auto" }}>
                                <h4 className="mb-3">Send us a message</h4>
                                {sent && <div className="alert alert-success py-2">Thank you! Your message was saved. Our team will reply soon.</div>}
                                <form onSubmit={handleSubmit} noValidate>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label fw-semibold">Name</label>
                                            <input name="name" className={`form-control ${errors.name ? "is-invalid" : ""}`} value={form.name} onChange={handleChange} />
                                            {errors.name && <div className="text-danger small mt-1">{errors.name}</div>}
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label fw-semibold">Email</label>
                                            <input name="email" type="email" className={`form-control ${errors.email ? "is-invalid" : ""}`} value={form.email} onChange={handleChange} />
                                            {errors.email && <div className="text-danger small mt-1">{errors.email}</div>}
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Subject</label>
                                        <input name="subject" className={`form-control ${errors.subject ? "is-invalid" : ""}`} value={form.subject} onChange={handleChange} />
                                        {errors.subject && <div className="text-danger small mt-1">{errors.subject}</div>}
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Message</label>
                                        <textarea name="message" rows={5} className={`form-control ${errors.message ? "is-invalid" : ""}`} value={form.message} onChange={handleChange} />
                                        {errors.message && <div className="text-danger small mt-1">{errors.message}</div>}
                                    </div>
                                    <button type="submit" className="btn btn-primary px-4">Send message</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}