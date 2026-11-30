import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaTools, FaUser, FaClipboardList, FaHeart, FaSignOutAlt, FaBars, FaTimes, FaBalanceScale, FaRoute } from "react-icons/fa";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
    const [open, setOpen] = useState(false);       // mobile menu
    const [menuOpen, setMenuOpen] = useState(false); // profile dropdown
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    const closeAll = () => { setOpen(false); setMenuOpen(false); };

    const handleLogout = () => {
        logout();
        closeAll();
        navigate("/");
    };

    const linkClass = ({ isActive }) => `fx-link ${isActive ? "active" : ""}`;

    return (
        <nav className="fx-nav">
            <div className="container d-flex align-items-center justify-content-between py-2">
                <Link to="/" className="fx-logo" onClick={closeAll}>
                    <span className="fx-logo-icon"><FaTools /></span>
                    Fix<span>Near</span>
                </Link>

                <button className="btn d-lg-none border-0 fs-4" onClick={() => setOpen(!open)} aria-label="Toggle menu">
                    {open ? <FaTimes /> : <FaBars />}
                </button>

                <div className={`${open ? "d-flex" : "d-none"} d-lg-flex flex-column flex-lg-row align-items-lg-center gap-2 gap-lg-3 position-absolute position-lg-static bg-white bg-lg-transparent p-3 p-lg-0 w-100 w-lg-auto start-0`}
                    style={open ? { top: "100%", boxShadow: "var(--shadow)" } : {}}>
                    <div className="d-flex flex-column flex-lg-row gap-1 mx-lg-auto">
                        <NavLink to="/" end className={linkClass} onClick={closeAll}>Home</NavLink>
                        <NavLink to="/services" className={linkClass} onClick={closeAll}>Services</NavLink>
                        <NavLink to="/providers" className={linkClass} onClick={closeAll}>Providers</NavLink>
                        <NavLink to="/estimator" className={linkClass} onClick={closeAll}>Price Estimator</NavLink>
                        <NavLink to="/about" className={linkClass} onClick={closeAll}>About Us</NavLink>
                        <NavLink to="/contact" className={linkClass} onClick={closeAll}>Contact</NavLink>
                    </div>

                    {!currentUser ? (
                        <div className="d-flex gap-2">
                            <Link to="/login" className="btn btn-outline-primary" onClick={closeAll}>Login</Link>
                            <Link to="/signup" className="btn btn-primary" onClick={closeAll}>Sign Up</Link>
                        </div>
                    ) : (
                        <div className="position-relative">
                            <button className="btn p-0 d-flex align-items-center gap-2 border-0" onClick={() => setMenuOpen(!menuOpen)}>
                                <span className="fx-avatar">{currentUser.name.charAt(0).toUpperCase()}</span>
                                <span className="fw-semibold">{currentUser.name.split(" ")[0]}</span>
                            </button>
                            {menuOpen && (
                                <div className="fx-dropdown">
                                    <Link to="/profile" onClick={closeAll}><FaUser /> My Profile</Link>
                                    <Link to="/my-bookings" onClick={closeAll}><FaClipboardList /> My Bookings</Link>
                                    <Link to="/track" onClick={closeAll}><FaRoute /> Track Booking</Link>
                                    <Link to="/wishlist" onClick={closeAll}><FaHeart /> Wishlist</Link>
                                    <Link to="/compare" onClick={closeAll}><FaBalanceScale /> Compare</Link>
                                    <button onClick={handleLogout}><FaSignOutAlt /> Logout</button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}