import { Link } from "react-router-dom";
import { FaClock, FaArrowRight } from "react-icons/fa";

export default function ServiceCard({ service }) {
    const Icon = service.icon;
    return (
        <div className="fx-card p-4 d-flex flex-column">
            <div className="service-icon" style={{ background: service.color }}>
                <Icon />
            </div>
            <h5 className="mb-1">{service.name}</h5>
            <p className="text-muted small flex-grow-1">{service.description}</p>
            <div className="d-flex justify-content-between small mb-3">
                <span className="fw-bold text-primary">From ₹{service.startingPrice}</span>
                <span className="text-muted"><FaClock className="me-1" />{service.duration}</span>
            </div>
            <Link to={`/booking?service=${service.id}`} className="btn btn-outline-primary w-100">
                Book Now <FaArrowRight className="ms-1" size={12} />
            </Link>
        </div>
    );
}