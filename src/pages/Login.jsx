import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { FaEnvelope } from "react-icons/fa";
import AuthLayout from "../components/AuthLayout.jsx";
import PasswordInput from "../components/PasswordInput.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
    const { currentUser, login } = useAuth();
    const { showToast } = useToast();
    const location = useLocation();
    const from = location.state?.from || "/"; // where to go after login

    const [form, setForm] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [loading, setLoading] = useState(false);

    // Already logged in? Go straight to the destination.
    if (currentUser) return <Navigate to={from} replace />;

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const validate = () => {
        const e = {};
        if (!emailRegex.test(form.email.trim())) e.email = "Enter a valid email address.";
        if (!form.password) e.password = "Password is required.";
        return e;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setServerError("");
        const errs = validate();
        setErrors(errs);
        if (Object.keys(errs).length > 0) return;

        setLoading(true);
        // Small delay to show a loading state (demo only)
        setTimeout(() => {
            const result = login(form.email.trim(), form.password);
            setLoading(false);
            if (!result.ok) setServerError(result.message);
            else showToast("Welcome back to FixNear!");
        }, 600);
    };

    return (
        <AuthLayout title="Welcome back" subtitle="Login to book and track your services.">
            {from !== "/" && <div className="alert alert-info py-2">Please login to continue.</div>}
            {serverError && <div className="alert alert-danger py-2">{serverError}</div>}

            <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-semibold">Email</label>
                    <div className="input-group">
                        <span className="input-group-text bg-white"><FaEnvelope /></span>
                        <input id="email" name="email" type="email" autoComplete="email"
                            className={`form-control ${errors.email ? "is-invalid" : ""}`}
                            value={form.email} onChange={handleChange} placeholder="you@example.com" />
                    </div>
                    {errors.email && <div className="text-danger small mt-1">{errors.email}</div>}
                </div>

                <div className="mb-4">
                    <label htmlFor="password" className="form-label fw-semibold">Password</label>
                    <PasswordInput id="password" name="password" value={form.password} onChange={handleChange}
                        placeholder="Enter your password" invalid={!!errors.password} autoComplete="current-password" />
                    {errors.password && <div className="text-danger small mt-1">{errors.password}</div>}
                </div>

                <button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>

            <p className="text-center mt-4 mb-0">
                New to FixNear? <Link to="/signup" className="fw-semibold">Create an account</Link>
            </p>
        </AuthLayout>
    );
}