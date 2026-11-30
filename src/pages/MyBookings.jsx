import { useState } from "react";
import { Link } from "react-router-dom";
import { FaClipboardList } from "react-icons/fa";
import BookingCard from "../components/BookingCard.jsx";
import { useBookings } from "../context/BookingContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

export default function MyBookings() {
    const { myBookings, cancelBooking, removeBooking } = useBookings();
    const { showToast } = useToast();
    const [tab, setTab] = useState("all");

    const activeBookings = myBookings.filter((b) => b.status !== "cancelled");
    const cancelledBookings = myBookings.filter((b) => b.status === "cancelled");

    // Newest booking first
    const list = (tab === "all" ? activeBookings : cancelledBookings)
        .slice()
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    const handleCancel = (booking) => {
        if (window.confirm(`Cancel booking ${booking.id}?`)) {
            cancelBooking(booking.id);
            showToast("Booking cancelled.", "info");
        }
    };

    const handleClear = (booking) => {
        removeBooking(booking.id);
        showToast("Booking cleared.", "info");
    };

    return (
        <>
            <section className="page-header">
                <div className="container">
                    <h1 className="mb-2"><FaClipboardList className="me-2" />My Bookings</h1>
                    <p className="mb-0" style={{ color: "#cbd5e1" }}>View and manage your service bookings.</p>
                </div>
            </section>

            <section className="section pt-4">
                <div className="container">
                    <div className="d-flex flex-wrap gap-2 mb-4">
                        <button className={`chip ${tab === "all" ? "active" : ""}`} onClick={() => setTab("all")}>
                            All Bookings ({activeBookings.length})
                        </button>
                        <button className={`chip ${tab === "cancelled" ? "active" : ""}`} onClick={() => setTab("cancelled")}>
                            Cancelled ({cancelledBookings.length})
                        </button>
                    </div>

                    {list.length === 0 ? (
                        <div className="empty-state fx-card">
                            <h4 className="text-dark">{tab === "all" ? "No bookings yet" : "No cancelled bookings"}</h4>
                            <p>{tab === "all" ? "Ready to get something fixed?" : "Bookings you cancel will appear here."}</p>
                            {tab === "all" && <Link to="/services" className="btn btn-primary">Book a service</Link>}
                        </div>
                    ) : (
                        <div className="row g-4">
                            {list.map((b) => (
                                <div className="col-lg-6" key={b.id}>
                                    <BookingCard booking={b} onCancel={handleCancel} onClear={handleClear} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}