import { FaCheckCircle, FaUserCheck, FaTruck, FaTools, FaCheckDouble } from "react-icons/fa";
import { addDays } from "../utils/helpers.js";
import { defaultSelection, calculateEstimate } from "./pricing.js";

// The 5 stages shown on the Track Booking page (progress = 0 to 4)
export const trackingSteps = [
    { label: "Booking Confirmed", icon: FaCheckCircle, text: "Your booking has been received and confirmed." },
    { label: "Provider Assigned", icon: FaUserCheck, text: "A verified professional has accepted your job." },
    { label: "Provider on the Way", icon: FaTruck, text: "Your professional is heading to your address." },
    { label: "Service Started", icon: FaTools, text: "The work has begun at your location." },
    { label: "Service Completed", icon: FaCheckDouble, text: "The job is done. Thank you for choosing FixNear!" },
];

export const getStatusLabel = (booking) => {
    if (booking.status === "completed") return "Completed";
    if (booking.status === "cancelled") return "Cancelled";
    return trackingSteps[booking.progress].label;
};

// Builds 3 demo bookings (upcoming, completed, cancelled) for a new user
export function createSampleBookings(userId) {
    const make = (n, serviceId, providerId, dayOffset, slot, status, progress, problemId, severityId) => {
        const selection = { ...defaultSelection(serviceId), problemId, severityId };
        const est = calculateEstimate(serviceId, selection, false);
        return {
            id: `FN-D${String(userId).slice(-5)}-${n}`,
            userId,
            serviceId,
            providerId,
            date: addDays(dayOffset),
            slot,
            address: "Flat 402, Sunrise Heights, Andheri West, Mumbai 400053",
            instructions: "",
            type: "normal",
            problemId: selection.problemId,
            severityId: selection.severityId,
            sizeId: selection.sizeId,
            estimateMin: est.min,
            estimateMax: est.max,
            duration: est.duration,
            status,
            progress,
            createdAt: new Date().toISOString(),
            sample: true,
        };
    };

    return [
        make(1, "ac-repair", 3, 2, "12 PM - 3 PM", "upcoming", 0, "cooling", "moderate"),
        make(2, "electrician", 1, -10, "9 AM - 12 PM", "completed", 4, "switch", "minor"),
        make(3, "plumbing", 2, -3, "3 PM - 6 PM", "cancelled", 0, "leak", "minor"),
    ];
}