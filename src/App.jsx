import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ComingSoon from "./components/ComingSoon.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Guarantee from "./pages/Guarantee.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Services from "./pages/Services.jsx";
import Providers from "./pages/Providers.jsx";
import ProviderDetails from "./pages/ProviderDetails.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import CompareProviders from "./pages/CompareProviders.jsx";
import PriceEstimator from "./pages/PriceEstimator.jsx";
import Booking from "./pages/Booking.jsx";
import MyBookings from "./pages/MyBookings.jsx";
import TrackBooking from "./pages/TrackBooking.jsx";
import Profile from "./pages/Profile.jsx";
import Reviews from "./pages/Reviews.jsx";
import Complaints from "./pages/Complaints.jsx";

// Scrolls to top whenever the page changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main style={{ minHeight: "70vh" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/guarantee" element={<Guarantee />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/services" element={<Services />} />
          <Route path="/providers" element={<Providers />} />
          <Route path="/providers/:id" element={<ProviderDetails />} />
          <Route path="/compare" element={<CompareProviders />} />
          <Route path="/estimator" element={<PriceEstimator />} />
          <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
          <Route path="/booking" element={<ProtectedRoute><Booking /></ProtectedRoute>} />
          <Route path="/my-bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
          <Route path="/track" element={<ProtectedRoute><TrackBooking /></ProtectedRoute>} />
          <Route path="/track/:id" element={<ProtectedRoute><TrackBooking /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/reviews" element={<ProtectedRoute><Reviews /></ProtectedRoute>} />
          <Route path="/complaints" element={<ProtectedRoute><Complaints /></ProtectedRoute>} />
          {/* Any unknown address shows this placeholder (replaced by a 404 page in Phase 5) */}
          <Route path="*" element={<ComingSoon />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}