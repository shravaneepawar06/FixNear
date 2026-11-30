import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaSearch, FaFilter, FaBalanceScale } from "react-icons/fa";
import ProviderCard from "../components/ProviderCard.jsx";
import providers from "../data/providers.js";
import services from "../data/services.js";
import { calculateTrustScore } from "../utils/trustScore.js";
import { useCompare } from "../context/CompareContext.jsx";

const areas = ["Andheri", "Borivali", "Thane", "Vasai", "Mumbai"];
const pincodes = [...new Set(providers.map((p) => p.pincode))];

// "plumber" should still match "Plumbing", so also compare the first 5 letters
const matches = (text, q) => {
    const t = text.toLowerCase();
    return t.includes(q) || (q.length >= 5 && t.includes(q.slice(0, 5)));
};

const emptyFilters = { q: "", category: "all", location: "", maxPrice: 1500, minRating: 0, minExperience: 0, availableOnly: false, sort: "trust" };

export default function Providers() {
    const [params] = useSearchParams();
    const { compareIds, maxCompare, clearCompare } = useCompare();
    const [showFilters, setShowFilters] = useState(false);

    // Home page search sends ?q=...&location=...
    const [filters, setFilters] = useState({
        ...emptyFilters,
        q: params.get("q") || "",
        category: params.get("service") || "all",
        location: params.get("location") || "",
    });
    const update = (key, value) => setFilters((f) => ({ ...f, [key]: value }));

    const q = filters.q.trim().toLowerCase();
    const loc = filters.location.trim().toLowerCase();

    const results = providers
        .filter((p) => {
            const categoryName = services.find((s) => s.id === p.service)?.name || "";
            if (q && !(matches(p.name, q) || matches(categoryName, q) || matches(p.service, q))) return false;
            if (filters.category !== "all" && p.service !== filters.category) return false;
            if (loc && loc !== "mumbai" && !p.location.toLowerCase().includes(loc) && !p.pincode.startsWith(loc)) return false;
            if (p.startingPrice > filters.maxPrice) return false;
            if (p.rating < filters.minRating) return false;
            if (p.experience < filters.minExperience) return false;
            if (filters.availableOnly && !p.available) return false;
            return true;
        })
        .sort((a, b) => {
            switch (filters.sort) {
                case "rating": return b.rating - a.rating;
                case "priceLow": return a.startingPrice - b.startingPrice;
                case "priceHigh": return b.startingPrice - a.startingPrice;
                case "experience": return b.experience - a.experience;
                default: return calculateTrustScore(b) - calculateTrustScore(a);
            }
        });

    return (
        <>
            <section className="page-header">
                <div className="container">
                    <h1 className="mb-2">Find Professionals</h1>
                    <p className="mb-0" style={{ color: "#cbd5e1" }}>Filter by area or PIN code, compare prices and pick the right expert.</p>
                </div>
            </section>

            <section className="section pt-4 pb-5">
                <div className="container">
                    <button className="btn btn-outline-primary d-lg-none mb-3 w-100" onClick={() => setShowFilters(!showFilters)}>
                        <FaFilter className="me-2" />{showFilters ? "Hide filters" : "Show filters"}
                    </button>

                    <div className="row g-4">
                        {/* FILTERS */}
                        <div className={`col-lg-3 ${showFilters ? "" : "d-none"} d-lg-block`}>
                            <div className="fx-card filter-panel filter-panel-sticky" style={{ height: "auto" }}>
                                <h5 className="mb-3">Filters</h5>

                                <label className="form-label fw-semibold small">Search</label>
                                <div className="input-group mb-3">
                                    <span className="input-group-text bg-white"><FaSearch /></span>
                                    <input className="form-control" value={filters.q} onChange={(e) => update("q", e.target.value)} placeholder="Name or service" />
                                </div>

                                <label className="form-label fw-semibold small">Service</label>
                                <select className="form-select mb-3" value={filters.category} onChange={(e) => update("category", e.target.value)}>
                                    <option value="all">All services</option>
                                    {services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                                </select>

                                <label className="form-label fw-semibold small">Area or PIN code</label>
                                <input className="form-control mb-2" list="location-options" value={filters.location}
                                    onChange={(e) => update("location", e.target.value)} placeholder="e.g. Andheri or 400053" />
                                <datalist id="location-options">
                                    {areas.map((a) => <option key={a} value={a} />)}
                                    {pincodes.map((c) => <option key={c} value={c} />)}
                                </datalist>
                                <div className="d-flex flex-wrap gap-1 mb-3">
                                    {areas.map((a) => (
                                        <button key={a} type="button" className={`chip py-1 px-2 ${filters.location === a ? "active" : ""}`}
                                            style={{ fontSize: "0.75rem" }} onClick={() => update("location", filters.location === a ? "" : a)}>
                                            {a}
                                        </button>
                                    ))}
                                </div>

                                <label className="form-label fw-semibold small">Max starting price: ₹{filters.maxPrice}</label>
                                <input type="range" className="form-range mb-3" min="300" max="1500" step="50"
                                    value={filters.maxPrice} onChange={(e) => update("maxPrice", Number(e.target.value))} />

                                <label className="form-label fw-semibold small">Minimum rating</label>
                                <select className="form-select mb-3" value={filters.minRating} onChange={(e) => update("minRating", Number(e.target.value))}>
                                    <option value={0}>Any rating</option>
                                    <option value={4}>4.0 and above</option>
                                    <option value={4.5}>4.5 and above</option>
                                    <option value={4.8}>4.8 and above</option>
                                </select>

                                <label className="form-label fw-semibold small">Minimum experience</label>
                                <select className="form-select mb-3" value={filters.minExperience} onChange={(e) => update("minExperience", Number(e.target.value))}>
                                    <option value={0}>Any experience</option>
                                    <option value={5}>5+ years</option>
                                    <option value={8}>8+ years</option>
                                    <option value={10}>10+ years</option>
                                </select>

                                <div className="form-check mb-4">
                                    <input className="form-check-input" type="checkbox" id="availableOnly" checked={filters.availableOnly}
                                        onChange={(e) => update("availableOnly", e.target.checked)} />
                                    <label className="form-check-label" htmlFor="availableOnly">Available today only</label>
                                </div>

                                <button className="btn btn-outline-primary w-100" onClick={() => setFilters(emptyFilters)}>Reset filters</button>
                            </div>
                        </div>

                        {/* RESULTS */}
                        <div className="col-lg-9">
                            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                                <p className="mb-0 text-muted">{results.length} professional{results.length !== 1 && "s"} found</p>
                                <div className="d-flex align-items-center gap-2">
                                    <label htmlFor="sort" className="small fw-semibold mb-0">Sort by</label>
                                    <select id="sort" className="form-select" style={{ width: "auto" }} value={filters.sort} onChange={(e) => update("sort", e.target.value)}>
                                        <option value="trust">Trust score</option>
                                        <option value="rating">Rating: high to low</option>
                                        <option value="priceLow">Price: low to high</option>
                                        <option value="priceHigh">Price: high to low</option>
                                        <option value="experience">Experience</option>
                                    </select>
                                </div>
                            </div>

                            {results.length === 0 ? (
                                <div className="empty-state fx-card">
                                    <h4 className="text-dark">No professionals found</h4>
                                    <p>Try a different area or loosen your filters.</p>
                                    <button className="btn btn-primary" onClick={() => setFilters(emptyFilters)}>Reset filters</button>
                                </div>
                            ) : (
                                <div className="row g-4">
                                    {results.map((p) => (
                                        <div className="col-md-6 col-xl-4" key={p.id}><ProviderCard provider={p} /></div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* COMPARE BAR */}
            {compareIds.length > 0 && (
                <div className="compare-bar">
                    <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2">
                        <span><FaBalanceScale className="me-2" />{compareIds.length} of {maxCompare} selected for comparison</span>
                        <div className="d-flex align-items-center gap-2">
                            <button className="btn btn-sm btn-outline-light" onClick={clearCompare}>Clear</button>
                            {compareIds.length >= 2 ? (
                                <Link to="/compare" className="btn btn-sm btn-primary">Compare now</Link>
                            ) : (
                                <small style={{ color: "#94a3b8" }}>Select at least 2 to compare</small>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}