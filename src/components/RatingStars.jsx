import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";

// Read-only stars. For clickable stars (reviews page) a separate input is used later.
export default function RatingStars({ rating, size = 14 }) {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
        if (rating >= i) stars.push(<FaStar key={i} size={size} />);
        else if (rating >= i - 0.5) stars.push(<FaStarHalfAlt key={i} size={size} />);
        else stars.push(<FaRegStar key={i} size={size} />);
    }
    return <span style={{ color: "#f59e0b", display: "inline-flex", gap: 2 }}>{stars}</span>;
}