import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart, FaMapMarkerAlt, FaCheckCircle, FaBalanceScale, FaShieldAlt } from "react-icons/fa";
import SafeImage from "./SafeImage.jsx";
import RatingStars from "./RatingStars.jsx";
import services from "../data/services.js";
import { calculateTrustScore } from "../utils/trustScore.js";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useCompare } from "../context/CompareContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

export default function ProviderCard({ provider }) {
    const { isFavourite, toggleFavourite } = useWishlist();
    const { isComparing, toggleCompare } = useCompare();
    const { showToast } = useToast();

    const category = services.find((s) => s.id === provider.service);
    const fav = isFavourite(provider.id);
    const comparing = isComparing(provider.id);

    const handleFavourite = () => {
        toggleFavourite(provider.id);
        showToast(fav ? "Removed from favourites." : "Added to favourites.", fav ? "info" : "success");
    };

    const handleCompare = () => {
        const result = toggleCompare(provider.id);
        showToast(result.message, result.ok ? "success" : "error");
    };

    return (
        <div className="fx-card p-4 d-flex flex-column">
            <div className="d-flex gap-3 mb-3">
                <SafeImage src={provider.photo} alt={provider.name} className="provider-avatar" style={{ width: 72, height: 72 }} />
                <div className="flex-grow-1">
                    <h5 className="mb-0">{provider.name}</h5>
                    <div className="text-primary small fw-semibold">{category?.name}</div>
                    <div className="d-flex align-items-center gap-2 mt-1">
                        <RatingStars rating={provider.rating} />
                        <small className="text-muted">{provider.rating} ({provider.reviewCount})</small>
                    </div>
                </div>
            </div>

            <div className="d-flex flex-wrap gap-2 mb-3">
                {provider.verified && <span className="badge-verified"><FaCheckCircle className="me-1" />Verified</span>}
                <span className={`pill ${provider.available ? "badge-available" : "badge-busy"}`}>
                    {provider.available ? "Available Today" : "Busy"}
                </span>
                <span className="pill trust-chip"><FaShieldAlt className="me-1" />Trust {calculateTrustScore(provider)}/100</span>
            </div>

            <div className="small text-muted mb-1"><FaMapMarkerAlt className="me-1" />{provider.location}, Mumbai • {provider.experience} yrs experience</div>
            <div className="fw-bold fs-5 mb-3">₹{provider.startingPrice}<small className="text-muted fw-normal"> onwards</small></div>

            <div className="d-flex gap-2 mt-auto">
                <Link to={`/providers/${provider.id}`} className="btn btn-primary flex-grow-1">View Profile</Link>
                <button
                    className={`icon-btn ${comparing ? "compare-active" : ""}`}
                    title={comparing ? "Remove from compare" : "Add to compare"}
                    aria-label="Compare provider"
                    onClick={handleCompare}
                >
                    <FaBalanceScale />
                </button>
                <button
                    className={`icon-btn ${fav ? "active" : ""}`}
                    title={fav ? "Remove from favourites" : "Add to favourites"}
                    aria-label="Toggle favourite"
                    onClick={handleFavourite}
                >
                    {fav ? <FaHeart /> : <FaRegHeart />}
                </button>
            </div>
        </div>
    );
}