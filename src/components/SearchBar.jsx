import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch, FaMapMarkerAlt } from "react-icons/fa";

export default function SearchBar() {
    const [service, setService] = useState("");
    const [location, setLocation] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (service.trim()) params.set("q", service.trim());
        if (location.trim()) params.set("location", location.trim());
        navigate(`/providers?${params.toString()}`);
    };

    return (
        <form className="search-box" onSubmit={handleSubmit} role="search">
            <label className="search-field">
                <FaSearch />
                <input value={service} onChange={(e) => setService(e.target.value)} placeholder="What service do you need?" aria-label="Service" />
            </label>
            <label className="search-field">
                <FaMapMarkerAlt />
                <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Area or PIN code (e.g. Andheri)" aria-label="Location" />
            </label>
            <button type="submit" className="btn btn-primary px-4">Search</button>
        </form>
    );
}