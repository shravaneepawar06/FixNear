import { Link } from "react-router-dom";
import { FaBolt, FaCalendarAlt, FaClock, FaRupeeSign, FaMapMarkerAlt, FaRoute, FaTimesCircle, FaRedo, FaTrash } from "react-icons/fa";
import SafeImage from "./SafeImage.jsx";
import services from "../data/services.js";
import providers from "../data/providers.js";
import { canCancel, formatDate } from "../utils/helpers.js";

const statusText = { upcoming: "Booked", completed: "Completed", cancelled: "Cancelled" };

// onCancel: shows Cancel on active bookings.  onClear: shows Clear on cancelled bookings.
export default function BookingCard({ booking, onCancel, onClear }) {
    const service = services.find((s) => s.id === booking.serviceId);
    const provider = providers.find((p) => p.id === booking.providerId);
    const Icon = service?.icon;
    const emergency = booking.type === "emergency";
    const cancelled = booking.status === "cancelled";

    return (
        <div className={`fx-card p-4 ${emergency ? "booking-card-emergency" : ""}`} style={{ height: "auto" }}>
            <div className="d-flex flex-wrap justify-content-between gap-2 mb-3">
                <div>
                    <small className="text-muted">Booking ID</small>
                    <div className="fw-bold">{booking.id}</div>
                </div>
                <div className="d-flex flex-wrap gap-2 align-items-start">
                    {emergency && <span className="emergency-tag"><FaBolt />EMERGENCY</span>}
                    <span className={`status-badge status-${booking.status}`}>{statusText[booking.status]}</span>
                </div>
            </div>

            <div className="d-flex align-items-center gap-3 mb-3">
                {Icon && <div className="service-icon mb-0" style={{ background: service.color, width: 48, height: 48, fontSize: "1.2rem" }}><Icon /></div>}
                <div className="flex-grow-1">
                    <h5 className="mb-0">{service?.name}</h5>
                    {provider && <Link to={`/providers/${provider.id}`} className="small fw-semibold">{provider.name} • {provider.location}</Link>}
                </div>
                {provider && <SafeImage src={provider.photo} alt={provider.name} className="provider-avatar" style={{ width: 48, height: 48, borderRadius: 12 }} />}
            </div>

            <div className="row g-2 small mb-3">
                <div className="col-6"><FaCalendarAlt className="me-2 text-primary" />{formatDate(booking.date)}</div>
                <div className="col-6"><FaClock className="me-2 text-primary" />{booking.slot}</div>
                <div className="col-6"><FaRupeeSign className="me-2 text-primary" />₹{booking.estimateMin} - ₹{booking.estimateMax}</div>
                <div className="col-6"><FaClock className="me-2 text-primary" />About {booking.duration}</div>
                <div className="col-12 text-muted"><FaMapMarkerAlt className="me-2 text-primary" />{booking.address}</div>
            </div>

            <div className="d-flex flex-wrap gap-2">
                {cancelled ? (
                    onClear && (
                        <button className="btn btn-outline-danger btn-sm" onClick={() => onClear(booking)}>
                            <FaTrash className="me-1" />Clear
                        </button>
                    )
                ) : (
                    <>
                        <Link to={`/track/${booking.id}`} className="btn btn-primary btn-sm"><FaRoute className="me-1" />Track</Link>
                        <Link to={`/booking?service=${booking.serviceId}&provider=${booking.providerId}`} className="btn btn-outline-primary btn-sm">
                            <FaRedo className="me-1" />Book again
                        </Link>
                        {onCancel && canCancel(booking) && (
                            <button className="btn btn-outline-danger btn-sm" onClick={() => onCancel(booking)}>
                                <FaTimesCircle className="me-1" />Cancel
                            </button>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}