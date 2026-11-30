import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import ProviderCard from "../components/ProviderCard.jsx";
import providers from "../data/providers.js";
import { useWishlist } from "../context/WishlistContext.jsx";

export default function Wishlist() {
    const { wishlist } = useWishlist();
    const saved = providers.filter((p) => wishlist.includes(p.id));

    return (
        <>
            <section className="page-header">
                <div className="container">
                    <h1 className="mb-2"><FaHeart className="me-2" />My Wishlist</h1>
                    <p className="mb-0" style={{ color: "#cbd5e1" }}>Professionals you saved for later.</p>
                </div>
            </section>

            <section className="section pt-4">
                <div className="container">
                    {saved.length === 0 ? (
                        <div className="empty-state fx-card">
                            <h4 className="text-dark">Your wishlist is empty</h4>
                            <p>Tap the heart on any provider to save them here.</p>
                            <Link to="/providers" className="btn btn-primary">Browse providers</Link>
                        </div>
                    ) : (
                        <>
                            <p className="text-muted">{saved.length} saved provider{saved.length !== 1 && "s"}. Click the heart to remove one.</p>
                            <div className="row g-4">
                                {saved.map((p) => (
                                    <div className="col-md-6 col-lg-4 col-xl-3" key={p.id}><ProviderCard provider={p} /></div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </section>
        </>
    );
}