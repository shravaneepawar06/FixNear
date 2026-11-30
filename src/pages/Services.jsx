import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaSearch, FaBolt } from "react-icons/fa";
import ServiceCard from "../components/ServiceCard.jsx";
import services from "../data/services.js";

export default function Services() {
    const [params] = useSearchParams();
    const [query, setQuery] = useState(params.get("q") || "");
    const [category, setCategory] = useState(params.get("category") || "all");
    const [emergencyOnly, setEmergencyOnly] = useState(false);

    const q = query.trim().toLowerCase();
    const filtered = services.filter(
        (s) =>
            (category === "all" || s.id === category) &&
            (!emergencyOnly || s.emergency) &&
            (!q || s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q))
    );

    const resetFilters = () => {
        setQuery("");
        setCategory("all");
        setEmergencyOnly(false);
    };

    return (
        <>
            <section className="page-header">
                <div className="container">
                    <h1 className="mb-2">Our Services</h1>
                    <p className="mb-4" style={{ color: "#cbd5e1" }}>Choose a service, see starting prices and book in minutes.</p>
                    <div className="search-box" style={{ maxWidth: 560 }}>
                        <label className="search-field">
                            <FaSearch />
                            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search services..." aria-label="Search services" />
                        </label>
                    </div>
                </div>
            </section>

            <section className="section pt-4">
                <div className="container">
                    <div className="d-flex flex-wrap gap-2 mb-4 align-items-center">
                        <button className={`chip ${category === "all" ? "active" : ""}`} onClick={() => setCategory("all")}>All</button>
                        {services.map((s) => (
                            <button key={s.id} className={`chip ${category === s.id ? "active" : ""}`} onClick={() => setCategory(s.id)}>
                                {s.name}
                            </button>
                        ))}
                        <button className={`chip ms-lg-auto ${emergencyOnly ? "active" : ""}`}
                            style={emergencyOnly ? { background: "var(--red)", borderColor: "var(--red)" } : {}}
                            onClick={() => setEmergencyOnly(!emergencyOnly)}>
                            <FaBolt className="me-1" />Emergency available
                        </button>
                    </div>

                    <p className="text-muted small">{filtered.length} service{filtered.length !== 1 && "s"} found</p>

                    {filtered.length === 0 ? (
                        <div className="empty-state">
                            <h4 className="text-dark">No services match your search</h4>
                            <p>Try a different keyword or clear the filters.</p>
                            <button className="btn btn-primary" onClick={resetFilters}>Clear filters</button>
                        </div>
                    ) : (
                        <div className="row g-4">
                            {filtered.map((s) => (
                                <div className="col-sm-6 col-lg-3" key={s.id}><ServiceCard service={s} /></div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}