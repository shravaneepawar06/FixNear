import { useState } from "react";

// Shows an image, and falls back to the person's initials if it fails to load,
// so the UI never shows a broken image.
export default function SafeImage({ src, alt, className = "", style = {} }) {
    const [failed, setFailed] = useState(false);
    const initials = (alt || "?").split(" ").map((w) => w[0]).slice(0, 2).join("");

    if (failed || !src) {
        return <div className={`avatar-fallback ${className}`} style={style}>{initials}</div>;
    }
    return <img src={src} alt={alt} className={className} style={style} onError={() => setFailed(true)} loading="lazy" />;
}