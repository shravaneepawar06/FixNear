import { Link } from "react-router-dom";
import { FaShieldAlt, FaHandshake, FaBolt, FaHeart } from "react-icons/fa";

const values = [
    { icon: <FaShieldAlt />, title: "Trust first", text: "Every provider has a transparent Trust Score built from ratings, jobs, reviews, verification and punctuality." },
    { icon: <FaHandshake />, title: "Fair pricing", text: "Upfront estimates and price comparison so you always know what to expect." },
    { icon: <FaBolt />, title: "Speed when it matters", text: "Emergency booking sends help within 30-60 minutes for urgent repairs." },
    { icon: <FaHeart />, title: "Care for customers", text: "Easy complaints, quick support and a guarantee on the work done." },
];

export default function About() {
    return (
        <>
            <section className="page-header">
                <div className="container">
                    <h1 className="mb-2">About FixNear</h1>
                    <p className="mb-0" style={{ color: "#cbd5e1" }}>Your Nearby Services, Just One Click Away.</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="row g-5 align-items-center">
                        <div className="col-lg-6">
                            <span className="text-primary fw-bold small text-uppercase">Our story</span>
                            <h2 className="mt-2">Home repairs shouldn't be a gamble</h2>
                            <p className="text-muted">Finding a reliable electrician or plumber used to mean asking neighbours, haggling over prices and hoping they'd turn up. FixNear was created to make local home services simple, transparent and trustworthy.</p>
                            <p className="text-muted">We bring verified professionals, honest price estimates, easy booking and live tracking into one place, so you can fix problems faster and with confidence across Mumbai.</p>
                            <Link to="/providers" className="btn btn-primary">Meet our professionals</Link>
                        </div>
                        <div className="col-lg-6">
                            <div className="row g-3 text-center">
                                {[["500+", "Verified professionals"], ["10K+", "Happy customers"], ["8", "Service categories"], ["4.8★", "Average rating"]].map(([n, l]) => (
                                    <div className="col-6" key={l}>
                                        <div className="fx-card p-4"><div className="stat-big">{n}</div><div className="text-muted small">{l}</div></div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section section-alt">
                <div className="container">
                    <div className="section-title">
                        <span className="eyebrow">What we believe</span>
                        <h2>Our values</h2>
                    </div>
                    <div className="row g-4">
                        {values.map((v) => (
                            <div className="col-sm-6 col-lg-3" key={v.title}>
                                <div className="fx-card p-4 text-center">
                                    <div className="service-icon mx-auto" style={{ background: "var(--blue)" }}>{v.icon}</div>
                                    <h5>{v.title}</h5>
                                    <p className="text-muted small mb-0">{v.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="cta">
                        <h2>Ready to try FixNear?</h2>
                        <p className="opacity-75 mb-4">Find a trusted professional in your area today.</p>
                        <Link to="/services" className="btn btn-light btn-lg text-primary fw-bold me-2 mb-2">Explore services</Link>
                        <Link to="/contact" className="btn btn-outline-light btn-lg mb-2">Contact us</Link>
                    </div>
                </div>
            </section>
        </>
    );
}