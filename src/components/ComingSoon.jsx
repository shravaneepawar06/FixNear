import { Link } from "react-router-dom";

// Temporary placeholder for pages that are built in later phases.
export default function ComingSoon() {
    return (
        <div className="container empty-state">
            <h2 className="text-dark">This page is coming in the next phase</h2>
            <p>We are building FixNear step by step.</p>
            <Link to="/" className="btn btn-primary">Back to Home</Link>
        </div>
    );
}