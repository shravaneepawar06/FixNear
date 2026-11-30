import { Link, useParams } from "react-router-dom";
import { FaReceipt, FaArrowLeft, FaBolt } from "react-icons/fa";
import BookingCard from "../components/BookingCard.jsx";
import services from "../data/services.js";
import providers from "../data/providers.js";
import { formatDate } from "../utils/helpers.js";
import { useBookings } from "../context/BookingContext.jsx";

const statusText = { upcoming: "Upcoming", completed: "Completed", cancelled: "Cancelled" };

export default function TrackBooking() {
    const { id } = useParams();
    const { myBookings, getBooking } = useBookings();

    const header = (
        <section className="page-header">
            <div className="container">
                <h1 className="mb-2"><FaReceipt className="me-2" />Booking Receipt</h1>
                <p className="mb-0" style={{ color: "#cbd5e1" }}>Your booking details in one place.</p>
            </div>
        </section>
    );

    /* track (no ID): pick a booking */
    if (!id) {
        return (
            <>
                {header}
                <div className="container py-4">
                    {myBookings.length === 0 ? (
                        <div className="empty-state fx-card">
                            <h4 className="text-dark">No bookings yet</h4>
                            <p>Book a service and your receipt will appear here.</p>
                            <Link to="/services" className="btn btn-primary">Book a service</Link>
                        </div>
                    ) : (
                        <>
                            <p className="text-muted">Choose a booking to view its receipt:</p>
                            <div className="row g-4">
                                {myBookings.map((b) => <div className="col-lg-6" key={b.id}><BookingCard booking={b} /></div>)}
                            </div>
                        </>
                    )}
                </div>
            </>
        );
    }

    /* /track/:id */
    const booking = getBooking(id);

    if (!booking) {
        return (
            <>
                {header}
                <div className="container py-4">
                    <div className="empty-state fx-card">
                        <h4 className="text-dark">Booking not found</h4>
                        <p>We couldn't find a booking with ID {id} on your account.</p>
                        <Link to="/my-bookings" className="btn btn-primary">Go to My Bookings</Link>
                    </div>
                </div>
            </>
        );
    }

    const service = services.find((s) => s.id === booking.serviceId);
    const provider = providers.find((p) => p.id === booking.providerId);

    return (
        <>
            {header}
            <section className="section pt-4">
                <div className="container" style={{ maxWidth: 720 }}>
                    <Link to="/my-bookings" className="text-muted small d-inline-block mb-3"><FaArrowLeft className="me-1" />Back to My Bookings</Link>

                    <div className="fx-card p-4" style={{ height: "auto" }}>
                        <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
                            <div>
                                <small className="text-muted">Booking ID</small>
                                <div className="fw-bold fs-4 text-primary">{booking.id}</div>
                            </div>
                            <div className="d-flex flex-wrap gap-2">
                                {booking.type === "emergency" && <span className="emergency-tag"><FaBolt />EMERGENCY</span>}
                                <span className={`status-badge status-${booking.status}`}>{statusText[booking.status]}</span>
                            </div>
                        </div>

                        <ul className="list-unstyled mb-0">
                            <li className="d-flex justify-content-between py-2 border-bottom"><span className="text-muted">Service</span><strong>{service?.name}</strong></li>
                            <li className="d-flex justify-content-between py-2 border-bottom"><span className="text-muted">Provider</span><strong>{provider?.name}</strong></li>
                            <li className="d-flex justify-content-between py-2 border-bottom"><span className="text-muted">Location</span><strong>{provider?.location}</strong></li>
                            <li className="d-flex justify-content-between py-2 border-bottom"><span className="text-muted">Date</span><strong>{formatDate(booking.date)}</strong></li>
                            <li className="d-flex justify-content-between py-2 border-bottom"><span className="text-muted">Time</span><strong>{booking.slot}</strong></li>
                            <li className="d-flex justify-content-between py-2 border-bottom"><span className="text-muted">Estimated price</span><strong>₹{booking.estimateMin} - ₹{booking.estimateMax}</strong></li>
                            <li className="d-flex justify-content-between py-2 border-bottom"><span className="text-muted">Estimated duration</span><strong>{booking.duration}</strong></li>
                            <li className="py-2 border-bottom"><span className="text-muted d-block">Address</span><strong>{booking.address}</strong></li>
                            {booking.instructions && (
                                <li className="py-2 border-bottom"><span className="text-muted d-block">Instructions</span><strong>{booking.instructions}</strong></li>
                            )}
                            <li className="py-2"><span className="text-muted d-block">Booked on</span><strong>{new Date(booking.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</strong></li>
                        </ul>

                    </div>
                </div>
            </section>
        </>
    );
}