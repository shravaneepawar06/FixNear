import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaSignOutAlt, FaTrash, FaPlus } from "react-icons/fa";
import { useAuth } from "../context/AuthContext.jsx";
import { useBookings } from "../context/BookingContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

export default function Profile() {
    const { currentUser, updateProfile, logout } = useAuth();
    const { myBookings } = useBookings();
    const { showToast } = useToast();
    const navigate = useNavigate();

    const [newAddress, setNewAddress] = useState("");
    const [addressError, setAddressError] = useState("");

    const addresses = currentUser.addresses || [];

    const addAddress = (e) => {
        e.preventDefault();
        const value = newAddress.trim();
        if (value.length < 10) { setAddressError("Please enter a full address (at least 10 characters)."); return; }
        if (addresses.includes(value)) { setAddressError("This address is already saved."); return; }
        updateProfile({ addresses: [...addresses, value] });
        setNewAddress("");
        setAddressError("");
        showToast("Address saved.");
    };

    const removeAddress = (address) => {
        updateProfile({ addresses: addresses.filter((a) => a !== address) });
        showToast("Address removed.", "info");
    };

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    const active = myBookings.filter((b) => b.status !== "cancelled").length;
    const cancelled = myBookings.filter((b) => b.status === "cancelled").length;

    return (
        <>
            <section className="page-header">
                <div className="container d-flex flex-wrap align-items-center gap-3">
                    <span className="fx-avatar" style={{ width: 64, height: 64, fontSize: "1.6rem" }}>{currentUser.name.charAt(0).toUpperCase()}</span>
                    <div>
                        <h1 className="mb-0">{currentUser.name}</h1>
                        <p className="mb-0" style={{ color: "#cbd5e1" }}>{currentUser.email}</p>
                    </div>
                </div>
            </section>

            <section className="section pt-4">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-lg-7">
                            {/* DETAILS */}
                            <div className="fx-card p-4 mb-4" style={{ height: "auto" }}>
                                <h4 className="mb-3">Personal details</h4>
                                <ul className="list-unstyled mb-0">
                                    <li className="py-2 border-bottom"><FaUser className="me-3 text-primary" /><span className="text-muted">Name:</span> <strong>{currentUser.name}</strong></li>
                                    <li className="py-2 border-bottom"><FaEnvelope className="me-3 text-primary" /><span className="text-muted">Email:</span> <strong>{currentUser.email}</strong></li>
                                    <li className="py-2"><FaPhoneAlt className="me-3 text-primary" /><span className="text-muted">Phone:</span> <strong>{currentUser.phone}</strong></li>
                                </ul>
                            </div>

                            {/* ADDRESSES */}
                            <div className="fx-card p-4" style={{ height: "auto" }}>
                                <h4 className="mb-3">Saved addresses</h4>
                                {addresses.length === 0 ? (
                                    <p className="text-muted">No saved addresses yet. Add one below to speed up booking.</p>
                                ) : (
                                    addresses.map((a) => (
                                        <div key={a} className="d-flex justify-content-between align-items-center gap-2 py-2 border-bottom">
                                            <span><FaMapMarkerAlt className="me-2 text-primary" />{a}</span>
                                            <button className="icon-btn flex-shrink-0" onClick={() => removeAddress(a)} aria-label="Remove address" title="Remove address"><FaTrash size={13} /></button>
                                        </div>
                                    ))
                                )}
                                <form onSubmit={addAddress} className="mt-3" noValidate>
                                    <label className="form-label fw-semibold">Add a new address</label>
                                    <div className="input-group">
                                        <input className={`form-control ${addressError ? "is-invalid" : ""}`} value={newAddress}
                                            onChange={(e) => { setNewAddress(e.target.value); setAddressError(""); }} placeholder="Flat / building, street, area, PIN code" />
                                        <button type="submit" className="btn btn-primary"><FaPlus className="me-1" />Add</button>
                                    </div>
                                    {addressError && <div className="text-danger small mt-1">{addressError}</div>}
                                </form>
                            </div>
                        </div>

                        <div className="col-lg-5">
                            <div className="fx-card p-4 mb-4" style={{ height: "auto" }}>
                                <h5 className="mb-3">Your activity</h5>
                                <div className="row text-center g-2">
                                    <div className="col-6"><div className="stat-big">{active}</div><small className="text-muted">Bookings</small></div>
                                    <div className="col-6"><div className="stat-big">{cancelled}</div><small className="text-muted">Cancelled</small></div>
                                </div>
                            </div>

                            <div className="fx-card p-4" style={{ height: "auto" }}>
                                <h5 className="mb-3">Quick links</h5>
                                <div className="d-grid gap-2">
                                    <Link to="/my-bookings" className="btn btn-outline-primary">My Bookings</Link>
                                    <Link to="/wishlist" className="btn btn-outline-primary">Wishlist</Link>
                                    <Link to="/complaints" className="btn btn-outline-primary">Complaints</Link>
                                    <button className="btn btn-outline-danger mt-2" onClick={handleLogout}><FaSignOutAlt className="me-2" />Logout</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}