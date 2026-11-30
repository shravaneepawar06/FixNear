import { Link, useParams } from "react-router-dom";
import { FaArrowLeft, FaCheckCircle, FaMapMarkerAlt, FaHeart, FaRegHeart, FaBalanceScale, FaCalendarCheck, FaBriefcase, FaClock } from "react-icons/fa";
import SafeImage from "../components/SafeImage.jsx";
import RatingStars from "../components/RatingStars.jsx";
import BeforeAfter from "../components/BeforeAfter.jsx";
import providers from "../data/providers.js";
import services from "../data/services.js";
import sampleReviews from "../data/reviews.js";
import { servicesOffered, gallery, timeSlots } from "../data/Providerextras.js";
import { calculateTrustScore, getTrustBreakdown } from "../utils/trustScore.js";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useCompare } from "../context/CompareContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import useLocalStorage from "../hooks/useLocalStorage.js";

export default function ProviderDetails() {
    const { id } = useParams();
    const { isFavourite, toggleFavourite } = useWishlist();
    const { isComparing, toggleCompare } = useCompare();
    const { showToast } = useToast();
    // Reviews written by users (Phase 4 saves them here)
    const [savedReviews] = useLocalStorage("fixnear_reviews", []);

    const provider = providers.find((p) => p.id === Number(id));

    if (!provider) {
        return (
            <div className="container empty-state">
                <h2 className="text-dark">Provider not found</h2>
                <p>This professional may have been removed.</p>
                <Link to="/providers" className="btn btn-primary">Browse providers</Link>
            </div>
        );
    }

    const category = services.find((s) => s.id === provider.service);
    const fav = isFavourite(provider.id);
    const comparing = isComparing(provider.id);
    const trust = calculateTrustScore(provider);
    const offered = servicesOffered[provider.service] || [];
    const work = gallery[provider.service] || [];
    const reviews = [...sampleReviews, ...savedReviews]
        .filter((r) => r.providerId === provider.id)
        .sort((a, b) => b.date.localeCompare(a.date));

    const handleFavourite = () => {
        toggleFavourite(provider.id);
        showToast(fav ? "Removed from favourites." : "Added to favourites.", fav ? "info" : "success");
    };
    const handleCompare = () => {
        const result = toggleCompare(provider.id);
        showToast(result.message, result.ok ? "success" : "error");
    };

    const about = `${provider.name} is a ${provider.verified ? "verified " : ""}${category?.name.toLowerCase()} professional based in ${provider.location}, Mumbai, with ${provider.experience} years of experience and ${provider.completedJobs}+ completed jobs. Customers value ${provider.name.split(" ")[0]}'s punctuality, arriving on time ${provider.punctuality}% of the time, and clear, upfront pricing.`;

    return (
        <div className="container py-4">
            <Link to="/providers" className="text-muted small d-inline-block mb-3"><FaArrowLeft className="me-1" />Back to providers</Link>

            {/* HEADER */}
            <div className="fx-card p-4 mb-4" style={{ height: "auto" }}>
                <div className="row align-items-center g-4">
                    <div className="col-md-auto">
                        <SafeImage src={provider.photo} alt={provider.name} className="provider-avatar" style={{ width: 120, height: 120, borderRadius: 24 }} />
                    </div>
                    <div className="col-md">
                        <h2 className="mb-1">{provider.name}</h2>
                        <div className="text-primary fw-semibold mb-2">{category?.name}</div>
                        <div className="d-flex align-items-center gap-2 mb-2">
                            <RatingStars rating={provider.rating} size={16} />
                            <span className="fw-semibold">{provider.rating}</span>
                            <span className="text-muted small">({provider.reviewCount} reviews)</span>
                        </div>
                        <div className="d-flex flex-wrap gap-2">
                            {provider.verified && <span className="badge-verified"><FaCheckCircle className="me-1" />Verified</span>}
                            <span className={`pill ${provider.available ? "badge-available" : "badge-busy"}`}>{provider.available ? "Available Today" : "Busy Today"}</span>
                            <span className="pill" style={{ background: "#f1f5f9" }}><FaMapMarkerAlt className="me-1" />{provider.location}, {provider.pincode}</span>
                            <span className="pill" style={{ background: "#f1f5f9" }}><FaBriefcase className="me-1" />{provider.experience} yrs</span>
                        </div>
                    </div>
                    <div className="col-md-auto text-md-end">
                        <div className="text-muted small">Starting from</div>
                        <div className="fs-2 fw-bold mb-2">₹{provider.startingPrice}</div>
                        <div className="d-flex gap-2 justify-content-md-end">
                            <Link to={`/booking?service=${provider.service}&provider=${provider.id}`} className="btn btn-primary">
                                <FaCalendarCheck className="me-2" />Book Now
                            </Link>
                            <button className={`icon-btn ${comparing ? "compare-active" : ""}`} onClick={handleCompare} title="Compare" aria-label="Compare provider"><FaBalanceScale /></button>
                            <button className={`icon-btn ${fav ? "active" : ""}`} onClick={handleFavourite} title="Favourite" aria-label="Toggle favourite">
                                {fav ? <FaHeart /> : <FaRegHeart />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4">
                <div className="col-lg-8">
                    {/* ABOUT */}
                    <div className="fx-card p-4 mb-4" style={{ height: "auto" }}>
                        <h4>About</h4>
                        <p className="text-muted mb-0">{about}</p>
                    </div>

                    {/* SERVICES + PRICE */}
                    <div className="fx-card p-4 mb-4" style={{ height: "auto" }}>
                        <h4>Services &amp; Price Details</h4>
                        <div className="table-responsive">
                            <table className="table align-middle mb-2">
                                <thead><tr><th>Service</th><th className="text-end">Price</th></tr></thead>
                                <tbody>
                                    {offered.map((o) => (
                                        <tr key={o.name}>
                                            <td>{o.name}</td>
                                            <td className="text-end fw-semibold">₹{Math.round((provider.startingPrice * o.factor) / 10) * 10}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <small className="text-muted"><FaClock className="me-1" />Typical duration: {category?.duration}. Prices are estimates and the final charge may differ after inspection.</small>
                    </div>

                    {/* BEFORE / AFTER */}
                    <div className="mb-4">
                        <h4 className="mb-3">Previous Work: Before &amp; After</h4>
                        <div className="row g-4">
                            {work.map((w) => (
                                <div className="col-md-6" key={w.seed}><BeforeAfter title={w.title} image={w.image} seed={w.seed} /></div>
                            ))}
                        </div>
                        <small className="text-muted d-block mt-2">Left side shows before, right side shows after.</small>
                    </div>

                    {/* REVIEWS */}
                    <div className="fx-card p-4" style={{ height: "auto" }}>
                        <h4 className="mb-3">Customer Reviews</h4>
                        {reviews.length === 0 ? (
                            <p className="text-muted mb-0">No written reviews yet. Complete a booking to be the first to review.</p>
                        ) : (
                            reviews.map((r) => (
                                <div key={r.id} className="d-flex gap-3 py-3 border-bottom">
                                    <span className="fx-avatar flex-shrink-0">{r.name.charAt(0)}</span>
                                    <div>
                                        <div className="d-flex flex-wrap align-items-center gap-2">
                                            <strong>{r.name}</strong>
                                            <RatingStars rating={r.rating} />
                                            <small className="text-muted">{new Date(r.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</small>
                                        </div>
                                        <p className="mb-0 mt-1 text-muted">{r.comment}</p>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* SIDEBAR */}
                <div className="col-lg-4">
                    <div className="fx-card p-4 mb-4" style={{ height: "auto" }}>
                        <div className="d-flex align-items-center gap-3 mb-3">
                            <div className="trust-big">{trust}</div>
                            <div>
                                <h5 className="mb-0">Trust Score</h5>
                                <small className="text-muted">out of 100</small>
                            </div>
                        </div>
                        {getTrustBreakdown(provider).map((item) => (
                            <div className="mb-3" key={item.label}>
                                <div className="d-flex justify-content-between small mb-1">
                                    <span>{item.label}</span>
                                    <span className="text-muted">{item.value.toFixed(1)} / {item.max}</span>
                                </div>
                                <div className="fx-progress"><div style={{ width: `${(item.value / item.max) * 100}%` }} /></div>
                            </div>
                        ))}
                    </div>

                    <div className="fx-card p-4 mb-4" style={{ height: "auto" }}>
                        <h5>Availability</h5>
                        <p className="small text-muted">Mon - Sat, 9:00 AM - 8:00 PM. Emergency calls accepted for urgent services.</p>
                        <div className="mb-2">{timeSlots.map((t) => <span className="slot-chip" key={t}>{t}</span>)}</div>
                        <small className="text-muted">Pick your exact date and slot while booking.</small>
                    </div>

                    <div className="fx-card p-4" style={{ height: "auto" }}>
                        <h5>Quick facts</h5>
                        <ul className="list-unstyled small mb-0">
                            <li className="d-flex justify-content-between py-1"><span className="text-muted">Completed jobs</span><strong>{provider.completedJobs}+</strong></li>
                            <li className="d-flex justify-content-between py-1"><span className="text-muted">On-time arrivals</span><strong>{provider.punctuality}%</strong></li>
                            <li className="d-flex justify-content-between py-1"><span className="text-muted">Experience</span><strong>{provider.experience} years</strong></li>
                            <li className="d-flex justify-content-between py-1"><span className="text-muted">Typical duration</span><strong>{category?.duration}</strong></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}