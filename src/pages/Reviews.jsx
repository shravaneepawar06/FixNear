import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaStar, FaTrash } from "react-icons/fa";
import StarInput from "../components/StarInput.jsx";
import RatingStars from "../components/RatingStars.jsx";
import services from "../data/services.js";
import providers from "../data/providers.js";
import { formatDate, toDateInput, generateId } from "../utils/helpers.js";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useBookings } from "../context/BookingContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const ratingText = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

export default function Reviews() {
    const [params] = useSearchParams();
    const { currentUser } = useAuth();
    const { myBookings } = useBookings();
    const { showToast } = useToast();
    // Same storage key the Provider Details page reads from
    const [allReviews, setAllReviews] = useLocalStorage("fixnear_reviews", []);

    const myReviews = allReviews.filter((r) => r.userId === currentUser.id);
    const reviewedIds = myReviews.map((r) => r.bookingId);
    // Only completed bookings that have not been reviewed yet
    const pending = myBookings.filter((b) => b.status === "completed" && !reviewedIds.includes(b.id));

    const [chosenId, setChosenId] = useState(params.get("booking") || "");
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [errors, setErrors] = useState({});

    const bookingId = pending.some((b) => b.id === chosenId) ? chosenId : pending[0]?.id || "";
    const booking = pending.find((b) => b.id === bookingId);
    const provider = booking && providers.find((p) => p.id === booking.providerId);
    const service = booking && services.find((s) => s.id === booking.serviceId);

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = {};
        if (!booking) errs.booking = "Please choose a completed booking.";
        if (rating < 1) errs.rating = "Please select a star rating.";
        if (comment.trim().length < 10) errs.comment = "Please write at least 10 characters.";
        setErrors(errs);
        if (Object.keys(errs).length > 0) return;

        const review = {
            id: generateId("rev"),
            userId: currentUser.id,
            bookingId: booking.id,
            providerId: booking.providerId,
            name: currentUser.name,
            rating,
            comment: comment.trim(),
            date: toDateInput(new Date()),
        };
        setAllReviews((prev) => [review, ...prev]);
        setRating(0);
        setComment("");
        showToast("Thank you! Your review has been submitted.");
    };

    const handleDelete = (id) => {
        if (window.confirm("Delete this review?")) {
            setAllReviews((prev) => prev.filter((r) => r.id !== id));
            showToast("Review deleted.", "info");
        }
    };

    return (
        <>
            <section className="page-header">
                <div className="container">
                    <h1 className="mb-2"><FaStar className="me-2" />Reviews &amp; Ratings</h1>
                    <p className="mb-0" style={{ color: "#cbd5e1" }}>Share your experience and help others choose the right professional.</p>
                </div>
            </section>

            <section className="section pt-4">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-lg-6">
                            <div className="fx-card p-4" style={{ height: "auto" }}>
                                <h4 className="mb-3">Write a review</h4>

                                {pending.length === 0 ? (
                                    <div className="empty-state py-4">
                                        <h5 className="text-dark">No bookings waiting for a review</h5>
                                        <p className="mb-3">You can review a service once the booking is completed. Use the demo button on the Track page to complete one.</p>
                                        <Link to="/my-bookings" className="btn btn-primary">Go to My Bookings</Link>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} noValidate>
                                        <label className="form-label fw-semibold">Completed booking</label>
                                        <select className={`form-select mb-1 ${errors.booking ? "is-invalid" : ""}`} value={bookingId} onChange={(e) => setChosenId(e.target.value)}>
                                            {pending.map((b) => (
                                                <option key={b.id} value={b.id}>
                                                    {b.id} - {services.find((s) => s.id === b.serviceId)?.name} ({formatDate(b.date)})
                                                </option>
                                            ))}
                                        </select>
                                        {provider && <div className="small text-muted mb-3">{service?.name} by <strong>{provider.name}</strong></div>}

                                        <label className="form-label fw-semibold d-block">Your rating</label>
                                        <StarInput value={rating} onChange={(n) => { setRating(n); setErrors((x) => ({ ...x, rating: undefined })); }} />
                                        {rating > 0 && <span className="ms-2 fw-semibold text-muted">{ratingText[rating]}</span>}
                                        {errors.rating && <div className="text-danger small mt-1">{errors.rating}</div>}

                                        <label className="form-label fw-semibold d-block mt-3">Your feedback</label>
                                        <textarea className={`form-control ${errors.comment ? "is-invalid" : ""}`} rows={4} value={comment} maxLength={500}
                                            onChange={(e) => setComment(e.target.value)} placeholder="How was the service? Was the professional on time and polite?" />
                                        <div className="d-flex justify-content-between small text-muted mt-1">
                                            <span className="text-danger">{errors.comment}</span>
                                            <span>{comment.length}/500</span>
                                        </div>

                                        <button type="submit" className="btn btn-primary w-100 mt-3">Submit review</button>
                                    </form>
                                )}
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <h4 className="mb-3">My reviews ({myReviews.length})</h4>
                            {myReviews.length === 0 ? (
                                <div className="empty-state fx-card py-4">
                                    <p className="mb-0">You haven't written any reviews yet.</p>
                                </div>
                            ) : (
                                myReviews.map((r) => {
                                    const p = providers.find((x) => x.id === r.providerId);
                                    return (
                                        <div className="fx-card p-3 mb-3" style={{ height: "auto" }} key={r.id}>
                                            <div className="d-flex justify-content-between align-items-start gap-2">
                                                <div>
                                                    {p && <Link to={`/providers/${p.id}`} className="fw-bold">{p.name}</Link>}
                                                    <div><RatingStars rating={r.rating} /> <small className="text-muted ms-1">{formatDate(r.date)}</small></div>
                                                </div>
                                                <button className="icon-btn" onClick={() => handleDelete(r.id)} aria-label="Delete review" title="Delete review"><FaTrash size={13} /></button>
                                            </div>
                                            <p className="mb-0 mt-2 text-muted">{r.comment}</p>
                                            <small className="text-muted">Booking {r.bookingId}. Visible on the provider's profile.</small>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}