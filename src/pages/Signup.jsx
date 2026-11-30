import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import PasswordInput from "../components/PasswordInput.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Signup() {
    const { currentUser, signup } = useAuth();
    const { showToast } = useToast();

    const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [loading, setLoading] = useState(false);

    if (currentUser) return <Navigate to="/" replace />;

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const validate = () => {
        const e = {};
        if (form.name.trim().length < 2) e.name = "Please enter your full name.";
        if (!emailRegex.test(form.email.trim())) e.email = "Enter a valid email address.";
        if (!/^[6-9]\d{9}$/.test(form.phone.trim())) e.phone = "Enter a valid 10-digit mobile number.";
        if (form.password.length < 6) e.password = "Password must be at least 6 characters.";
        if (form.confirm !== form.password) e.confirm = "Passwords do not match.";
        return e;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setServerError("");
        const errs = validate();
        setErrors(errs);
        if (Object.keys(errs).length > 0) return;

        setLoading(true);
        setTimeout(() => {
            const result = signup({
                name: form.name.trim(),
                email: form.email.trim(),
                phone: form.phone.trim(),
                password: form.password,
            });
            setLoading(false);
            if (!result.ok) setServerError(result.message);
            else showToast("Account created. Welcome to FixNear!");
        }, 600);
    };

    return (
        <AuthLayout title="Create your account" subtitle="Join FixNear to book trusted professionals.">
            {serverError && <div className="alert alert-danger py-2">{serverError}</div>}

            <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                    <label htmlFor="name" className="form-label fw-semibold">Full name</label>
                    <input id="name" name="name" className={`form-control ${errors.name ? "is-invalid" : ""}`}
                        value={form.name} onChange={handleChange} placeholder="e.g. Priya Mehta" autoComplete="name" />
                    {errors.name && <div className="text-danger small mt-1">{errors.name}</div>}
                </div>

                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label htmlFor="email" className="form-label fw-semibold">Email</label>
                        <input id="email" name="email" type="email" className={`form-control ${errors.email ? "is-invalid" : ""}`}
                            value={form.email} onChange={handleChange} placeholder="you@example.com" autoComplete="email" />
                        {errors.email && <div className="text-danger small mt-1">{errors.email}</div>}
                    </div>
                    <div className="col-md-6 mb-3">
                        <label htmlFor="phone" className="form-label fw-semibold">Phone</label>
                        <input id="phone" name="phone" inputMode="numeric" maxLength={10}
                            className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                            value={form.phone} onChange={handleChange} placeholder="10-digit mobile" autoComplete="tel" />
                        {errors.phone && <div className="text-danger small mt-1">{errors.phone}</div>}
                    </div>
                </div>

                <div className="mb-3">
                    <label htmlFor="password" className="form-label fw-semibold">Password</label>
                    <PasswordInput id="password" name="password" value={form.password} onChange={handleChange}
                        placeholder="At least 6 characters" invalid={!!errors.password} autoComplete="new-password" />
                    {errors.password && <div className="text-danger small mt-1">{errors.password}</div>}
                </div>

                <div className="mb-4">
                    <label htmlFor="confirm" className="form-label fw-semibold">Confirm password</label>
                    <PasswordInput id="confirm" name="confirm" value={form.confirm} onChange={handleChange}
                        placeholder="Re-enter password" invalid={!!errors.confirm} autoComplete="new-password" />
                    {errors.confirm && <div className="text-danger small mt-1">{errors.confirm}</div>}
                </div>

                <button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
                    {loading ? "Creating account..." : "Sign Up"}
                </button>
            </form>

            <p className="text-center mt-4 mb-0">
                Already have an account? <Link to="/login" className="fw-semibold">Login</Link>
            </p>
        </AuthLayout>
    );
}