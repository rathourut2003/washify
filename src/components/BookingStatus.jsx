
import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock3,
  Car,
  Bike,
  MapPin,
  CalendarDays,
  UserRound,
  Phone,
  ShieldCheck,
  Sparkles,
  ClipboardList,
  ArrowLeft,
  XCircle,
  LoaderCircle,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

const steps = [
  {
    title: "Request Submitted",
    description: "Your booking request has been received.",
  },
  {
    title: "Admin Approval",
    description: "Your booking is reviewed by the Washify admin.",
  },
  {
    title: "Partner Assigned",
    description: "Your cleaning partner will be assigned.",
  },
  {
    title: "Service Completed",
    description: "Your vehicle cleaning service is completed.",
  },
];

export default function BookingStatus() {
  const location = useLocation();

  const [booking, setBooking] = useState(
    location.state?.booking || null
  );

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get the real MongoDB booking ID
  const bookingId =
    booking?._id ||
    booking?.id ||
    localStorage.getItem("washifyBookingId");

  // Fetch latest booking status from MongoDB
  useEffect(() => {
    if (!bookingId) {
      setLoading(false);
      return;
    }

    localStorage.setItem("washifyBookingId", bookingId);

    let active = true;

    const fetchBooking = async () => {
      try {
        const response = await fetch(
          `${API_URL}/bookings/${bookingId}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to fetch booking."
          );
        }

        if (active) {
          setBooking(data.booking);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchBooking();

    // Automatically refresh status every 5 seconds
    const interval = setInterval(fetchBooking, 5000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [bookingId]);

  if (loading) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-[#080B10] text-white">
        <div className="text-center">
          <LoaderCircle
            className="mx-auto animate-spin text-blue-500"
            size={42}
          />
          <p className="mt-5 text-gray-400">
            Loading your booking...
          </p>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#080B10] px-6 text-center text-white">
        <ClipboardList size={45} className="text-blue-400" />

        <h2 className="mt-6 text-3xl font-black">
          No Booking Found
        </h2>

        <p className="mt-3 max-w-md text-gray-400">
          You haven't submitted a booking request yet.
          Start by selecting your vehicle and service.
        </p>

        <Link
          to="/booking"
          className="mt-7 rounded-xl bg-blue-600 px-6 py-3 font-semibold"
        >
          Book a Service
        </Link>
      </div>
    );
  }

  const isBike = booking.vehicle === "Bike";
  const VehicleIcon = isBike ? Bike : Car;

  const status = booking.status || "Pending";

  const isRejected = status === "Rejected";
  const isAccepted = [
    "Accepted",
    "Partner Assigned",
    "On The Way",
    "In Progress",
    "Completed",
  ].includes(status);

  const progress = {
    Pending: 1,
    Accepted: 2,
    "Partner Assigned": 3,
    "On The Way": 3,
    "In Progress": 3,
    Completed: 4,
  };

  const currentStep = progress[status] || 1;

  const formatDate = (date) => {
    if (!date) return "Not specified";

    const dateOnly = String(date).slice(0, 10);
    const parsedDate = new Date(`${dateOnly}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not specified";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const customerName =
    booking.customerName || booking.name || "Customer";

  const preferredDate = formatDate(
    booking.preferredDate || booking.date
  );

  const confirmedDate = formatDate(booking.confirmedDate);

  const partner = booking.partner;

  const statusColors = {
    Pending: "border-yellow-500/20 bg-yellow-500/10 text-yellow-400",
    Accepted: "border-green-500/20 bg-green-500/10 text-green-400",
    Rejected: "border-red-500/20 bg-red-500/10 text-red-400",
    "Partner Assigned": "border-blue-500/20 bg-blue-500/10 text-blue-400",
    "On The Way": "border-cyan-500/20 bg-cyan-500/10 text-cyan-400",
    "In Progress": "border-indigo-500/20 bg-indigo-500/10 text-indigo-400",
    Completed: "border-purple-500/20 bg-purple-500/10 text-purple-400",
  };

  const statusMessages = {
    Pending: "Your request has been submitted successfully. The admin will review your preferred date and time.",
    Accepted: "Great news! Your booking has been approved by the Washify admin.",
    Rejected: "Unfortunately, your booking request has been rejected. Please contact our team for assistance.",
    "Partner Assigned": "Your booking is confirmed and a cleaning partner has been assigned.",
    "On The Way": "Your cleaning partner is on the way to your location.",
    "In Progress": "Your vehicle cleaning service is currently in progress.",
    Completed: "Your vehicle cleaning service has been completed. Thank you for choosing Washify!",
  };

  return (
    <div className="min-h-screen bg-[#080B10] px-6 pb-24 pt-32 text-white">
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-500">
            Booking Dashboard
          </span>

          <h1 className="mt-4 text-4xl font-black sm:text-5xl">
            Track Your{" "}
            <span className="text-blue-500">Booking.</span>
          </h1>

          <p className="mt-4 text-gray-400">
            Your Washify booking request details and status.
          </p>
        </motion.div>

        {/* Error message */}
        {error && (
          <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            Unable to refresh booking: {error}
          </div>
        )}

        {/* Status Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className={`mt-10 rounded-3xl border p-7 ${
            isRejected
              ? "border-red-500/20 bg-red-500/[0.06]"
              : status === "Pending"
              ? "border-yellow-500/20 bg-yellow-500/[0.06]"
              : "border-green-500/20 bg-green-500/[0.06]"
          }`}
        >
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm text-gray-400">
                Booking ID
              </p>

              <h2 className="mt-2 break-all text-xl font-bold sm:text-2xl">
                {booking._id || booking.id}
              </h2>
            </div>

            <span
              className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${
                statusColors[status] || statusColors.Pending
              }`}
            >
              {isRejected ? (
                <XCircle size={17} />
              ) : status === "Pending" ? (
                <Clock3 size={17} />
              ) : (
                <CheckCircle2 size={17} />
              )}

              {status === "Pending"
                ? "Pending Approval"
                : status}
            </span>
          </div>

          <p className="mt-5 text-sm leading-7 text-gray-400">
            {statusMessages[status] || statusMessages.Pending}
          </p>

          {isAccepted && (
            <div className="mt-5 rounded-xl border border-green-500/20 bg-green-500/10 p-4">
              <h4 className="font-semibold text-green-400">
                Confirmed Appointment
              </h4>

              <p className="mt-2 text-sm text-gray-300">
                Date: {confirmedDate}
              </p>

              <p className="mt-1 text-sm text-gray-300">
                Time: {booking.confirmedTime || "Not specified"}
              </p>
            </div>
          )}
        </motion.div>

        {/* Details and Timeline */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">

          {/* Booking Details */}
          <div className="rounded-3xl border border-white/10 bg-[#111722] p-7">
            <div className="flex items-center gap-3">
              <ClipboardList className="text-blue-500" />
              <h3 className="text-xl font-bold">
                Booking Details
              </h3>
            </div>

            <div className="mt-8 space-y-6">

              <div className="flex gap-4">
                <UserRound className="shrink-0 text-blue-400" />
                <div>
                  <p className="text-sm text-gray-500">
                    Customer Name
                  </p>
                  <p className="mt-1 font-medium">
                    {customerName}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="shrink-0 text-blue-400" />
                <div>
                  <p className="text-sm text-gray-500">
                    Phone Number
                  </p>
                  <p className="mt-1 font-medium">
                    {booking.phone}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <VehicleIcon className="shrink-0 text-blue-400" />
                <div>
                  <p className="text-sm text-gray-500">
                    Vehicle
                  </p>
                  <p className="mt-1 font-medium">
                    {booking.vehicle}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Sparkles className="shrink-0 text-blue-400" />
                <div>
                  <p className="text-sm text-gray-500">
                    Selected Service
                  </p>
                  <p className="mt-1 font-medium">
                    {booking.service}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <CalendarDays className="shrink-0 text-blue-400" />
                <div>
                  <p className="text-sm text-gray-500">
                    Preferred Date & Time
                  </p>
                  <p className="mt-1 font-medium">
                    {preferredDate}
                  </p>
                  <p className="mt-1 text-sm text-blue-400">
                    {booking.preferredTime || booking.time}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin className="shrink-0 text-blue-400" />
                <div>
                  <p className="text-sm text-gray-500">
                    Service Address
                  </p>
                  <p className="mt-1 font-medium leading-6">
                    {booking.address}
                  </p>
                </div>
              </div>

              {booking.instructions && (
                <div>
                  <p className="text-sm text-gray-500">
                    Additional Instructions
                  </p>
                  <p className="mt-2 leading-6 text-gray-300">
                    {booking.instructions}
                  </p>
                </div>
              )}

            </div>
          </div>

          {/* Progress Timeline */}
          <div className="rounded-3xl border border-white/10 bg-[#111722] p-7">
            <h3 className="text-xl font-bold">
              Booking Progress
            </h3>

            {isRejected ? (
              <div className="mt-8 rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
                <XCircle size={35} className="text-red-400" />
                <h4 className="mt-4 font-semibold text-red-400">
                  Request Rejected
                </h4>
                <p className="mt-2 text-sm leading-6 text-gray-400">
                  Your booking could not be approved. Please contact Washify for further assistance.
                </p>
              </div>
            ) : (
              <div className="mt-8 space-y-7">
                {steps.map((step, index) => {
                  const stepNumber = index + 1;
                  const completed = stepNumber <= currentStep;
                  const active = stepNumber === currentStep;

                  return (
                    <div
                      key={step.title}
                      className="flex gap-4"
                    >
                      <div className="flex flex-col items-center">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${
                            completed
                              ? "border-blue-500 bg-blue-600 text-white"
                              : "border-white/10 bg-white/5 text-gray-500"
                          }`}
                        >
                          {completed ? (
                            <CheckCircle2 size={20} />
                          ) : (
                            stepNumber
                          )}
                        </div>

                        {index !== steps.length - 1 && (
                          <div className="mt-2 h-9 w-px bg-white/10" />
                        )}
                      </div>

                      <div className="pt-1">
                        <h4
                          className={`font-semibold ${
                            active
                              ? "text-blue-400"
                              : completed
                              ? "text-green-400"
                              : "text-gray-500"
                          }`}
                        >
                          {step.title}
                        </h4>

                        <p className="mt-1 text-sm leading-6 text-gray-500">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

        {/* Partner Information */}
        <div className="mt-8 rounded-3xl border border-white/10 bg-[#111722] p-7">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-blue-500" />
            <h3 className="text-xl font-bold">
              Your Cleaning Partner
            </h3>
          </div>

          {partner?.name ? (
            <div className="mt-6 rounded-2xl border border-green-500/20 bg-green-500/5 p-6">
              <h4 className="font-semibold text-green-400">
                {partner.name}
              </h4>

              {partner.phone && (
                <p className="mt-2 text-sm text-gray-300">
                  Contact: {partner.phone}
                </p>
              )}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-8 text-center">
              <UserRound
                className="mx-auto text-gray-500"
                size={35}
              />

              <h4 className="mt-4 font-semibold text-gray-300">
                Partner Not Assigned Yet
              </h4>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                Your partner's name and contact information
                will appear here after assignment.
              </p>
            </div>
          )}
        </div>

        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 transition hover:text-blue-400"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
}
