import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { useAuth } from "./AuthContext.jsx";
import { generateBookingId, canCancel } from "../utils/helpers.js";

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
    const { currentUser } = useAuth();
    const [bookings, setBookings] = useLocalStorage("fixnear_bookings", []);
    const userId = currentUser?.id;

    // Only this user's real bookings (old demo sample bookings are hidden)
    const myBookings = bookings.filter((b) => b.userId === userId && !b.sample);

    const getBooking = (id) => myBookings.find((b) => b.id === id);

    // Is this provider already booked for that date and slot?
    const isSlotTaken = (providerId, date, slot) =>
        bookings.some((b) => !b.sample && b.providerId === providerId && b.date === date && b.slot === slot && b.status !== "cancelled");

    const addBooking = (data) => {
        let id = generateBookingId();
        while (bookings.some((b) => b.id === id)) id = generateBookingId();

        const booking = {
            ...data,
            id,
            userId,
            status: "upcoming",
            progress: data.type === "emergency" ? 1 : 0,
            createdAt: new Date().toISOString(),
        };
        setBookings((prev) => [...prev, booking]);
        return booking;
    };

    const cancelBooking = (id) =>
        setBookings((prev) => prev.map((b) => (b.id === id && canCancel(b) ? { ...b, status: "cancelled" } : b)));

    // Clear = permanently remove a CANCELLED booking from the list
    const removeBooking = (id) =>
        setBookings((prev) => prev.filter((b) => !(b.id === id && b.status === "cancelled")));

    return (
        <BookingContext.Provider value={{ myBookings, getBooking, isSlotTaken, addBooking, cancelBooking, removeBooking }}>
            {children}
        </BookingContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useBookings = () => useContext(BookingContext);