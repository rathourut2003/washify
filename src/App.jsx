
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import Booking from "./components/Booking";
import BookingStatus from "./components/BookingStatus";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Contact />
      <Footer />
    </>
  );
}

function BookingPage() {
  return (
    <>
      <Navbar />
      <Booking />
      <Footer />
    </>
  );
}

function BookingStatusPage() {
  return (
    <>
      <Navbar />
      <BookingStatus />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/booking" element={<BookingPage />} />

        <Route
          path="/booking-status"
          element={<BookingStatusPage />}
        />

        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        <Route
          path="*"
          element={
            <div className="min-h-screen bg-[#080B10] text-white flex flex-col items-center justify-center">
              <h1 className="text-6xl font-bold text-blue-500">
                404
              </h1>
              <p className="mt-4 text-gray-400">
                Page not found.
              </p>
              <a
                href="/"
                className="mt-8 rounded-xl bg-blue-600 px-7 py-3 font-semibold"
              >
                Back to Home
              </a>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
