import { Link } from "react-router-dom";
import { FaTools, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="fx-footer">
            <div className="container">
                <div className="row g-4">
                    <div className="col-lg-4">
                        <div className="fx-logo text-white mb-3">
                            <span className="fx-logo-icon"><FaTools /></span> Fix<span style={{ color: "#60a5fa" }}>Near</span>
                        </div>
                        <p className="small">Your Nearby Services, Just One Click Away. Trusted local professionals for every home need.</p>
                        <div>
                            <a href="#top" className="social-btn" aria-label="Facebook" onClick={(e) => e.preventDefault()}><FaFacebookF /></a>
                            <a href="#top" className="social-btn" aria-label="Twitter" onClick={(e) => e.preventDefault()}><FaTwitter /></a>
                            <a href="#top" className="social-btn" aria-label="Instagram" onClick={(e) => e.preventDefault()}><FaInstagram /></a>
                            <a href="#top" className="social-btn" aria-label="LinkedIn" onClick={(e) => e.preventDefault()}><FaLinkedinIn /></a>
                        </div>
                    </div>

                    <div className="col-6 col-lg-2">
                        <h6>Company</h6>
                        <Link to="/about">About Us</Link>
                        <Link to="/contact">Contact</Link>
                        <Link to="/guarantee">Service Guarantee</Link>
                    </div>

                    <div className="col-6 col-lg-2">
                        <h6>Explore</h6>
                        <Link to="/services">Services</Link>
                        <Link to="/providers">Providers</Link>
                        <Link to="/estimator">Price Estimator</Link>
                        <Link to="/compare">Compare</Link>
                    </div>

                    <div className="col-lg-4">
                        <h6>Contact</h6>
                        <p className="small mb-2"><FaPhoneAlt className="me-2" />+91 98765 43210</p>
                        <p className="small mb-2"><FaEnvelope className="me-2" />support@fixnear.demo</p>
                        <p className="small"><FaMapMarkerAlt className="me-2" />Andheri West, Mumbai, India</p>
                    </div>
                </div>
                <hr style={{ borderColor: "rgba(255,255,255,.1)" }} className="mt-4" />
                <p className="text-center small mb-0">© {new Date().getFullYear()} FixNear</p>
            </div>
        </footer>
    );
}