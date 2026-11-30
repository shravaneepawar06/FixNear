import { Link } from "react-router-dom";
import { FaBalanceScale, FaTimes, FaPlus } from "react-icons/fa";
import SafeImage from "../components/SafeImage.jsx";
import RatingStars from "../components/RatingStars.jsx";
import providers from "../data/providers.js";
import services from "../data/services.js";
import { calculateTrustScore } from "../utils/trustScore.js";
import { useCompare } from "../context/CompareContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

export default function CompareProviders() {
    const { compareIds, maxCompare, toggleCompare, clearCompare } = useCompare();
    const { showToast } = useToast();

    // Ignore IDs that no longer exist
    const selected = compareIds.map((id) => providers.find((p) => p.id === id)).filter(Boolean);

    const handleRemove = (id) => {
        toggleCompare(id);
        showToast("Removed from compare list.", "info");
    };

    const header = (
        <section className="page-header">
            <div className="container">
                <h1 className="mb-2"><FaBalanceScale className="me-2" />Compare Providers</h1>
                <p className="mb-0" style={{ color: "#cbd5e1" }}>Compare up to {maxCompare} professionals side by side.</p>
            </div>
        </section>
    );

    if (selected.length < 2) {
        return (
            <>
                {header}
                <div className="container py-5">
                    <div className="empty-state fx-card">
                        <h4 className="text-dark">Select at least 2 providers to compare</h4>
                        <p>You have {selected.length} selected. Use the scale icon on any provider card to add one.</p>
                        <Link to="/providers" className="btn btn-primary">Browse providers</Link>
                    </div>
                </div>
            </>
        );
    }

    // Values used for highlighting (ties are all highlighted)
    const bestRating = Math.max(...selected.map((p) => p.rating));
    const lowestPrice = Math.min(...selected.map((p) => p.startingPrice));
    const bestTrust = Math.max(...selected.map(calculateTrustScore));
    const mostJobs = Math.max(...selected.map((p) => p.completedJobs));
    const mostExperience = Math.max(...selected.map((p) => p.experience));

    // Each row: label, what to show, and whether the cell is the best one
    const rows = [
        { label: "Service", show: (p) => services.find((s) => s.id === p.service)?.name },
        { label: "Starting price", show: (p) => `₹${p.startingPrice}`, best: (p) => p.startingPrice === lowestPrice, tag: "Most affordable" },
        { label: "Rating", show: (p) => (<><RatingStars rating={p.rating} /> <strong>{p.rating}</strong> <small className="text-muted">({p.reviewCount})</small></>), best: (p) => p.rating === bestRating, tag: "Best rated" },
        { label: "Experience", show: (p) => `${p.experience} years`, best: (p) => p.experience === mostExperience },
        { label: "Completed jobs", show: (p) => `${p.completedJobs}+`, best: (p) => p.completedJobs === mostJobs },
        { label: "Location", show: (p) => `${p.location}, ${p.pincode}` },
        { label: "Availability", show: (p) => (<span className={`pill ${p.available ? "badge-available" : "badge-busy"}`}>{p.available ? "Available Today" : "Busy Today"}</span>) },
        { label: "Trust score", show: (p) => <strong>{calculateTrustScore(p)} / 100</strong>, best: (p) => calculateTrustScore(p) === bestTrust, tag: "Highest trust" },
    ];

    return (
        <>
            {header}
            <section className="section pt-4">
                <div className="container">
                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                        <p className="text-muted mb-0">Green cells show the best value in each row. You choose the provider, nothing is selected for you.</p>
                        <div className="d-flex gap-2">
                            {selected.length < maxCompare && <Link to="/providers" className="btn btn-outline-primary btn-sm"><FaPlus className="me-1" />Add another</Link>}
                            <button className="btn btn-outline-danger btn-sm" onClick={() => { clearCompare(); showToast("Compare list cleared.", "info"); }}>Clear all</button>
                        </div>
                    </div>

                    <div className="fx-card table-responsive" style={{ height: "auto" }}>
                        <table className="table cmp-table mb-0">
                            <thead>
                                <tr>
                                    <th className="cmp-label"></th>
                                    {selected.map((p) => (
                                        <th key={p.id} className="text-center">
                                            <button className="icon-btn ms-auto mb-2" onClick={() => handleRemove(p.id)} aria-label={`Remove ${p.name}`}><FaTimes /></button>
                                            <SafeImage src={p.photo} alt={p.name} className="provider-avatar mx-auto d-block" style={{ width: 72, height: 72 }} />
                                            <div className="mt-2">{p.name}</div>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row) => (
                                    <tr key={row.label}>
                                        <th scope="row" className="cmp-label">{row.label}</th>
                                        {selected.map((p) => {
                                            const isBest = row.best && row.best(p);
                                            return (
                                                <td key={p.id} className={`text-center ${isBest ? "cmp-best" : ""}`}>
                                                    {row.show(p)}
                                                    {isBest && row.tag && <span className="cmp-tag">★ {row.tag}</span>}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                                <tr>
                                    <th scope="row" className="cmp-label"></th>
                                    {selected.map((p) => (
                                        <td key={p.id} className="text-center">
                                            <div className="d-grid gap-2">
                                                <Link to={`/providers/${p.id}`} className="btn btn-outline-primary btn-sm">View Profile</Link>
                                                <Link to={`/booking?service=${p.service}&provider=${p.id}`} className="btn btn-primary btn-sm">Book Now</Link>
                                            </div>
                                        </td>
                                    ))}
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </>
    );
}