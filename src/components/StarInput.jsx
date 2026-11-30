import { useState } from "react";
import { FaStar, FaRegStar } from "react-icons/fa";

// Clickable 1-5 star input (the read-only version is RatingStars).
export default function StarInput({ value, onChange, size = 30 }) {
    const [hover, setHover] = useState(0);
    const shown = hover || value;

    return (
        <div className="d-inline-flex gap-1" role="group" aria-label="Choose a rating from 1 to 5">
            {[1, 2, 3, 4, 5].map((n) => (
                <button
                    type="button"
                    key={n}
                    className="star-btn"
                    aria-label={`${n} star${n > 1 ? "s" : ""}`}
                    onClick={() => onChange(n)}
                    onMouseEnter={() => setHover(n)}
                    onMouseLeave={() => setHover(0)}
                >
                    {n <= shown ? <FaStar size={size} /> : <FaRegStar size={size} />}
                </button>
            ))}
        </div>
    );
}