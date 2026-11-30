// Small shared helper functions (dates, booking IDs, cancel rule).

// Returns a date as "YYYY-MM-DD" using the LOCAL time zone (what <input type="date"> uses)
export const toDateInput = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
};

// addDays(0) = today, addDays(1) = tomorrow, addDays(-3) = 3 days ago
export const addDays = (n) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return toDateInput(d);
};

export const formatDate = (str) =>
    new Date(`${str}T00:00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

// Example result: FN-K3J9XQ42
export const generateBookingId = () =>
    "FN-" + Date.now().toString(36).toUpperCase().slice(-6) + Math.floor(Math.random() * 90 + 10);

// A booking can be cancelled until the provider is on the way
export const canCancel = (booking) => booking.status === "upcoming" && booking.progress < 2;

// Unique ID for reviews, complaints, messages. Example: rev-lq3k9x2abcd
export const generateId = (prefix = "id") =>
  `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;