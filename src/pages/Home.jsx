import { Link } from "react-router-dom";
import { FaSearch, FaCalendarCheck, FaSmile, FaShieldAlt, FaTags, FaClock, FaHeadset, FaBolt, FaCheckCircle, FaQuoteLeft, FaPhoneAlt } from "react-icons/fa";
import SearchBar from "../components/SearchBar.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import ProviderCard from "../components/ProviderCard.jsx";
import RatingStars from "../components/RatingStars.jsx";
import services from "../data/services.js";
import providers from "../data/providers.js";
import { testimonials } from "../data/reviews.js";
import { calculateTrustScore } from "../utils/trustScore.js";

const steps = [
    { icon: <FaSearch />, title: "Search", text: "Tell us the service you need and your area." },
    { icon: <FaTags />, title: "Compare", text: "Check prices, ratings and trust scores." },
    { icon: <FaCalendarCheck />, title: "Book", text: "Pick a date and time slot that suits you." },
    { icon: <FaSmile />, title: "Relax", text: "Track your professional and rate the work." },
];

const reasons = [
    { icon: <FaShieldAlt />, title: "Verified Professionals", text: "Every provider is verified and given a transparent Trust Score." },
    { icon: <FaTags />, title: "Upfront Pricing", text: "Smart price estimates so there are no surprise bills." },
    { icon: <FaClock />, title: "On-Time Service", text: "Punctuality is part of every provider's Trust Score." },
    { icon: <FaHeadset />, title: "Service Guarantee", text: "Dedicated support and easy complaint resolution." },
];

export default function Home() {
    // Top 4 providers by trust score
    const featured = [...providers].sort((a, b) => calculateTrustScore(b) - calculateTrustScore(a)).slice(0, 4);
    const emergencyServices = services.filter((s) => s.emergency);

    return (
        <>
            {/* HERO */}
            <section className="hero">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7">
                            <span className="hero-badge"><FaCheckCircle /> 500+ verified professionals across Mumbai</span>
                            <h1>Find Trusted <span className="hl">Professionals</span> Near You.</h1>
                            <p className="lead mt-3 mb-4">
                                FixNear connects you with verified electricians, plumbers, cleaners and more. Compare prices,
                                book in minutes and track your service, all in one place.
                            </p>
                            <SearchBar />
                            <div className="hero-stats">
                                <div><strong>10K+</strong><small>Happy customers</small></div>
                                <div><strong>4.8★</strong><small>Average rating</small></div>
                                <div><strong>30 min</strong><small>Emergency response</small></div>
                            </div>
                        </div>
                        <div className="col-lg-5 d-none d-lg-block">
                            <div className="hero-card">
                                <p className="small text-uppercase mb-3" style={{ color: "#93c5fd", letterSpacing: ".1em" }}>Top rated this week</p>
                                {featured.slice(0, 3).map((p) => (
                                    <div key={p.id} className="d-flex justify-content-between align-items-center py-2 border-bottom border-secondary-subtle">
                                        <div>
                                            <div className="fw-semibold">{p.name}</div>
                                            <small style={{ color: "#94a3b8" }}>{services.find((s) => s.id === p.service)?.name} • {p.location}</small>
                                        </div>
                                        <span className="pill" style={{ background: "#16a34a", color: "#fff" }}>{calculateTrustScore(p)}</span>
                                    </div>
                                ))}
                                <p className="small mt-3 mb-0" style={{ color: "#94a3b8" }}>Trust Score out of 100</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* POPULAR CATEGORIES */}
            <section className="section">
                <div className="container">
                    <div className="section-title">
                        <span className="eyebrow">Popular Services</span>
                        <h2>What do you need help with?</h2>
                        <p>Choose from our most booked home services.</p>
                    </div>
                    <div className="row g-4">
                        {services.map((s) => (
                            <div className="col-sm-6 col-lg-3" key={s.id}><ServiceCard service={s} /></div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FEATURED PROVIDERS */}
            <section className="section section-alt">
                <div className="container">
                    <div className="section-title">
                        <span className="eyebrow">Featured Providers</span>
                        <h2>Highly trusted professionals</h2>
                        <p>Ranked by our Trust Score: rating, jobs done, reviews, verification and punctuality.</p>
                    </div>
                    <div className="row g-4">
                        {featured.map((p) => (
                            <div className="col-md-6 col-lg-3" key={p.id}><ProviderCard provider={p} /></div>
                        ))}
                    </div>
                    <div className="text-center mt-5">
                        <Link to="/providers" className="btn btn-primary px-4">View All Providers</Link>
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="section">
                <div className="container">
                    <div className="section-title">
                        <span className="eyebrow">How FixNear Works</span>
                        <h2>Book a service in 4 easy steps</h2>
                    </div>
                    <div className="row g-4 text-center">
                        {steps.map((s, i) => (
                            <div className="col-6 col-lg-3" key={s.title}>
                                <div className="step-num">{i + 1}</div>
                                <h5>{s.title}</h5>
                                <p className="text-muted small">{s.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* WHY CHOOSE */}
            <section className="section section-alt">
                <div className="container">
                    <div className="section-title">
                        <span className="eyebrow">Why Choose FixNear</span>
                        <h2>Home services you can rely on</h2>
                    </div>
                    <div className="row g-4">
                        {reasons.map((r) => (
                            <div className="col-sm-6 col-lg-3" key={r.title}>
                                <div className="fx-card p-4 text-center">
                                    <div className="service-icon mx-auto" style={{ background: "var(--blue)" }}>{r.icon}</div>
                                    <h5>{r.title}</h5>
                                    <p className="text-muted small mb-0">{r.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="section">
                <div className="container">
                    <div className="section-title">
                        <span className="eyebrow">Testimonials</span>
                        <h2>Loved by customers across Mumbai</h2>
                    </div>
                    <div className="row g-4">
                        {testimonials.map((t) => (
                            <div className="col-md-4" key={t.id}>
                                <div className="fx-card p-4">
                                    <FaQuoteLeft className="text-primary mb-3" size={24} />
                                    <p>{t.text}</p>
                                    <div className="d-flex align-items-center gap-3 mt-3">
                                        <span className="fx-avatar">{t.name.charAt(0)}</span>
                                        <div>
                                            <div className="fw-semibold">{t.name}</div>
                                            <small className="text-muted">{t.area}</small>
                                        </div>
                                        <div className="ms-auto"><RatingStars rating={t.rating} /></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* EMERGENCY */}
            <section className="section pt-0">
                <div className="container">
                    <div className="emergency">
                        <div className="row align-items-center g-4">
                            <div className="col-lg-8">
                                <span className="small fw-bold text-uppercase"><span className="pulse" />Emergency Service</span>
                                <h2 className="mt-2">Urgent repair? We'll be there fast.</h2>
                                <p className="opacity-75">Burst pipe or power failure? Choose Emergency when booking for priority dispatch within 30-60 minutes.</p>
                                <div>
                                    {emergencyServices.map((s) => {
                                        const Icon = s.icon;
                                        return <span className="emergency-chip" key={s.id}><Icon /> {s.name}</span>;
                                    })}
                                </div>
                            </div>
                            <div className="col-lg-4 text-lg-end">
                                <Link to="/booking?type=emergency" className="btn btn-light btn-lg text-danger fw-bold">
                                    <FaBolt className="me-2" />Book Emergency
                                </Link>
                                <div className="small mt-3 opacity-75"><FaPhoneAlt className="me-2" />Helpline: +91 98765 43210</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section pt-0">
                <div className="container">
                    <div className="cta">
                        <h2>Ready to get your home fixed?</h2>
                        <p className="opacity-75 mb-4">Join thousands of Mumbai households using FixNear.</p>
                        <Link to="/providers" className="btn btn-light btn-lg text-primary fw-bold me-2 mb-2">Find a Professional</Link>
                        <Link to="/signup" className="btn btn-outline-light btn-lg mb-2">Create Free Account</Link>
                    </div>
                </div>
            </section>
        </>
    );
}