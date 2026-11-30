import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

// Password field with a show/hide button.
export default function PasswordInput({ id, name, value, onChange, placeholder, invalid, autoComplete }) {
    const [show, setShow] = useState(false);

    return (
        <div className="input-group">
            <input
                id={id}
                name={name}
                type={show ? "text" : "password"}
                className={`form-control ${invalid ? "is-invalid" : ""}`}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                autoComplete={autoComplete}
            />
            <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShow(!show)}
                aria-label={show ? "Hide password" : "Show password"}
            >
                {show ? <FaEyeSlash /> : <FaEye />}
            </button>
        </div>
    );
}