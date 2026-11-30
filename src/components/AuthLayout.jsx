import { Link } from "react-router-dom";
import { FaTools, FaCheckCircle } from "react-icons/fa";

// Shared two-column layout used by Login and Signup.
export default function AuthLayout({ title, subtitle, children }) {
    return (
        <div className="auth-wrap">
            <div className="container">
                <div className="auth-card row g-0">
                    <div className="col-lg-5 auth-side d-none d-lg-flex">
                        <Link to="/" className="fx-logo text-white mb-4">
                            <span className="fx-logo-icon"><FaTools /></span> Fix<span style={{ color: "#60a5fa" }}>Near</span>
                        </Link>
                        <h3 className="mb-3">Your Nearby Services, Just One Click Away.</h3>
                        <ul className="p-0 mt-3">
                            <li><FaCheckCircle className="me-2 text-success" />Verified local professionals</li>
                            <li><FaCheckCircle className="me-2 text-success" />Transparent price estimates</li>
                            <li><FaCheckCircle className="me-2 text-success" />Live booking tracking</li>
                            <li><FaCheckCircle className="me-2 text-success" />Emergency service in 30-60 mins</li>
                        </ul>
                    </div>
                    <div className="col-lg-7 p-4 p-md-5">
                        <h2>{title}</h2>
                        <p className="text-muted mb-4">{subtitle}</p>
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}