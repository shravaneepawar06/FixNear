import { useState } from "react";

export default function BeforeAfter({ title, image, seed }) {
    const [failed, setFailed] = useState(false);
    const src = image || `https://picsum.photos/seed/${seed}/700/450`;

    return (
        <div className="fx-card overflow-hidden">
            <div className="ba-wrap">
                {failed ? (
                    <div className="ba-fallback">Photo unavailable</div>
                ) : (
                    <img src={src} alt={`${title} before and after`} className="ba-img" onError={() => setFailed(true)} loading="lazy" />
                )}
                <span className="ba-tag ba-tag-before">Before</span>
                <span className="ba-tag ba-tag-after">After</span>
            </div>
            <div className="p-3">
                <h6 className="mb-0">{title}</h6>
            </div>
        </div>
    );
}