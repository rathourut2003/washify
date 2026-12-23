
import { useEffect, useState } from "react";
import {
  LayoutDashboard, CalendarDays, Clock, CheckCircle, XCircle,
  LogOut, RefreshCw, Car, Bike, LoaderCircle, MapPin, Phone,
  User, ShieldCheck, UserPlus, Truck
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const [partnerForms, setPartnerForms] = useState({});
  const [partnerData, setPartnerData] = useState({});
  const [partnerErrors, setPartnerErrors] = useState({});

  const token = localStorage.getItem("washifyAdminToken");
  const admin = JSON.parse(localStorage.getItem("washifyAdmin") || "{}");

  const fetchBookings = async () => {
    if (!token) {
      setError("Please login as admin first.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/bookings/admin/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem("washifyAdminToken");
          localStorage.removeItem("washifyAdmin");
          window.location.href = "/admin-login";
          return;
        }
        throw new Error(data.message || "Unable to load bookings.");
      }

      setBookings(data.bookings || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleApproval = async (bookingId, status) => {
    let confirmedDate = null;
    let confirmedTime = null;

    if (status === "Accepted") {
      confirmedDate = window.prompt("Enter confirmed date (YYYY-MM-DD):");
      if (!confirmedDate) return;

      if (
        !/^\d{4}-\d{2}-\d{2}$/.test(confirmedDate) ||
        Number.isNaN(Date.parse(confirmedDate))
      ) {
        alert("Please enter a valid date in YYYY-MM-DD format.");
        return;
      }

      confirmedTime = window.prompt(
        "Enter confirmed time (example: 11 AM - 1 PM):"
      );

      if (!confirmedTime?.trim()) return;
    }

    const message =
      status === "Accepted"
        ? "Are you sure you want to accept this booking?"
        : "Are you sure you want to reject this booking?";

    if (!window.confirm(message)) return;

    try {
      setProcessing(bookingId);

      const response = await fetch(
        `${API_URL}/bookings/admin/${bookingId}/approval`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status, confirmedDate, confirmedTime }),
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Approval failed.");

      alert(data.message);
      await fetchBookings();
    } catch (err) {
      alert(err.message);
    } finally {
      setProcessing("");
    }
  };

  const handlePartnerInput = (bookingId, field, value) => {
    setPartnerForms((prev) => ({
      ...prev,
      [bookingId]: {
        ...prev[bookingId],
        [field]: value,
      },
    }));
  };

  const handleAssignPartner = async (bookingId) => {
    const form = partnerForms[bookingId] || {};
    const partnerName = form.partnerName?.trim() || "";
    const partnerPhone = form.partnerPhone?.trim() || "";

    if (!partnerName) {
      setPartnerErrors((prev) => ({
        ...prev,
        [bookingId]: "Please enter the partner's name.",
      }));
      return;
    }

    if (!/^\d{10}$/.test(partnerPhone)) {
      setPartnerErrors((prev) => ({
        ...prev,
        [bookingId]: "Enter a valid 10-digit phone number.",
      }));
      return;
    }

    if (!window.confirm(`Assign ${partnerName} to this booking?`)) return;

    try {
      setProcessing(bookingId);

      setPartnerErrors((prev) => ({
        ...prev,
        [bookingId]: "",
      }));

      const response = await fetch(
        `${API_URL}/bookings/admin/${bookingId}/assign-partner`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ partnerName, partnerPhone }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to assign partner.");
      }

      alert(data.message || "Partner assigned successfully!");
      setPartnerForms((prev) => ({ ...prev, [bookingId]: {} }));
      await fetchBookings();
    } catch (err) {
      setPartnerErrors((prev) => ({
        ...prev,
        [bookingId]: err.message,
      }));
    } finally {
      setProcessing("");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("washifyAdminToken");
    localStorage.removeItem("washifyAdmin");
    window.location.href = "/admin-login";
  };

  const stats = [
    {
      label: "Total Bookings",
      value: bookings.length,
      icon: CalendarDays,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Pending Requests",
      value: bookings.filter((b) => b.status === "Pending").length,
      icon: Clock,
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
    },
    {
      label: "Accepted",
      value: bookings.filter((b) =>
        ["Accepted", "Partner Assigned", "On The Way", "In Progress"].includes(b.status)
      ).length,
      icon: CheckCircle,
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
    {
      label: "Completed",
      value: bookings.filter((b) => b.status === "Completed").length,
      icon: Car,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
  ];

  const filteredBookings =
    selectedStatus === "All"
      ? bookings
      : bookings.filter((b) => b.status === selectedStatus);

  const statusStyle = (status) => {
    const styles = {
      Pending: "bg-yellow-500/10 text-yellow-400",
      Accepted: "bg-green-500/10 text-green-400",
      Rejected: "bg-red-500/10 text-red-400",
      "Partner Assigned": "bg-blue-500/10 text-blue-400",
      "On The Way": "bg-cyan-500/10 text-cyan-400",
      "In Progress": "bg-indigo-500/10 text-indigo-400",
      Completed: "bg-purple-500/10 text-purple-400",
    };

    return styles[status] || "bg-gray-500/10 text-gray-400";
  };

  return (
    <div className="min-h-screen bg-[#080B10] text-white">
      <aside className="fixed left-0 top-0 z-20 hidden h-screen w-64 border-r border-white/10 bg-[#0B1019] p-6 lg:block">
        <h1 className="text-2xl font-black tracking-widest">
          WASH<span className="text-blue-500">IFY</span>
        </h1>

        <p className="mt-2 text-xs tracking-widest text-gray-500">
          ADMIN CONTROL CENTER
        </p>

        <div className="mt-12 rounded-xl bg-blue-600/10 p-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-blue-400" />
            <div>
              <p className="text-sm font-semibold">Administrator</p>
              <p className="text-xs text-gray-500">Secure Dashboard</p>
            </div>
          </div>
        </div>

        <nav className="mt-8 space-y-3">
          <div className="flex items-center gap-3 rounded-xl bg-blue-600/15 px-4 py-3 text-blue-400">
            <LayoutDashboard size={19} />
            Dashboard
          </div>

          <div className="flex items-center gap-3 px-4 py-3 text-gray-400">
            <CalendarDays size={19} />
            Bookings
          </div>
        </nav>

        <button
          onClick={handleLogout}
          className="absolute bottom-8 flex items-center gap-3 text-red-400 hover:text-red-300"
        >
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      <main className="p-5 lg:ml-64 lg:p-10">
        <header className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-xs tracking-widest text-blue-400">
              WASHIFY / ADMIN
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              Dashboard Overview
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Welcome back, {admin.name || "Administrator"}
            </p>
          </div>

          <button
            onClick={fetchBookings}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm transition hover:bg-white/5"
          >
            <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </header>

        <section className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-[#0D1420] p-6 transition hover:border-blue-500/30"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-400">{stat.label}</p>
                  <div className={`rounded-xl p-3 ${stat.bg}`}>
                    <Icon size={21} className={stat.color} />
                  </div>
                </div>

                <h3 className="mt-5 text-4xl font-bold">{stat.value}</h3>
              </div>
            );
          })}
        </section>

        <section className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold">Customer Bookings</h3>
              <p className="mt-2 text-sm text-gray-500">
                Review and manage customer service requests.
              </p>
            </div>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#0D1420] px-4 py-3 text-sm text-white outline-none"
            >
              <option value="All">All Bookings</option>
              <option value="Pending">Pending</option>
              <option value="Accepted">Accepted</option>
              <option value="Rejected">Rejected</option>
              <option value="Partner Assigned">Partner Assigned</option>
              <option value="On The Way">On The Way</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-3 py-20 text-gray-400">
              <LoaderCircle className="animate-spin" />
              Loading bookings...
            </div>
          ) : error ? (
            <div className="mt-8 rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-red-400">
              {error}
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-white/10 bg-[#0D1420] p-12 text-center">
              <CalendarDays className="mx-auto text-gray-500" size={40} />
              <p className="mt-4 font-semibold">No bookings found</p>
              <p className="mt-2 text-sm text-gray-500">
                Customer requests will appear here.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid gap-5">
              {filteredBookings.map((booking) => (
                <article
                  key={booking._id}
                  className="rounded-2xl border border-white/10 bg-[#0D1420] p-6 transition hover:border-blue-500/30"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                        <User size={23} />
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold">
                          {booking.customerName}
                        </h4>
                        <p className="mt-1 text-xs text-gray-500">
                          ID: {booking._id}
                        </p>
                      </div>
                    </div>

                    <span className={`rounded-full px-4 py-2 text-xs font-medium ${statusStyle(booking.status)}`}>
                      {booking.status}
                    </span>
                  </div>

                  <div className="mt-7 grid gap-5 border-t border-white/10 pt-6 text-sm sm:grid-cols-2 lg:grid-cols-3">
                    <p className="flex items-center gap-3 text-gray-300">
                      <Phone size={17} className="text-blue-400" />
                      {booking.phone}
                    </p>

                    <p className="flex items-center gap-3 text-gray-300">
                      {booking.vehicle === "Bike" ? (
                        <Bike size={18} className="text-blue-400" />
                      ) : (
                        <Car size={18} className="text-blue-400" />
                      )}
                      {booking.vehicle}
                    </p>

                    <p className="flex items-center gap-3 text-gray-300">
                      <CalendarDays size={17} className="text-blue-400" />
                      {booking.preferredDate
                        ? new Date(booking.preferredDate).toLocaleDateString("en-IN")
                        : "Date not available"}
                    </p>

                    <p className="flex items-center gap-3 text-gray-300">
                      <Clock size={17} className="text-blue-400" />
                      {booking.preferredTime}
                    </p>

                    <p className="flex items-center gap-3 text-gray-300">
                      <CheckCircle size={17} className="text-blue-400" />
                      {booking.service}
                    </p>

                    <p className="flex items-center gap-3 text-gray-300 sm:col-span-2">
                      <MapPin size={17} className="shrink-0 text-blue-400" />
                      {booking.address}
                    </p>
                  </div>

                  {booking.instructions && (
                    <p className="mt-5 rounded-xl bg-white/5 p-4 text-sm text-gray-400">
                      Instructions: {booking.instructions}
                    </p>
                  )}

                  {booking.status === "Accepted" && (
                    <div className="mt-5 rounded-xl border border-green-500/20 bg-green-500/5 p-4">
                      <p className="font-semibold text-green-400">
                        Booking Confirmed
                      </p>

                      <p className="mt-2 text-sm text-gray-300">
                        Date: {booking.confirmedDate
                          ? new Date(booking.confirmedDate).toLocaleDateString("en-IN")
                          : "Not set"}
                      </p>

                      <p className="mt-1 text-sm text-gray-300">
                        Time: {booking.confirmedTime || "Not set"}
                      </p>
                    </div>
                  )}

                  {booking.partner?.name && (
                    <div className="mt-5 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
                      <div className="flex items-center gap-2 font-semibold text-blue-400">
                        <Truck size={18} />
                        Assigned Cleaning Partner
                      </div>

                      <p className="mt-3 text-sm text-gray-300">
                        Name: {booking.partner.name}
                      </p>
                      <p className="mt-1 text-sm text-gray-300">
                        Phone: {booking.partner.phone}
                      </p>
                    </div>
                  )}

                  {booking.status === "Pending" && (
                    <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                      <button
                        onClick={() => handleApproval(booking._id, "Accepted")}
                        disabled={processing === booking._id}
                        className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold transition hover:bg-green-500 disabled:opacity-50"
                      >
                        <CheckCircle size={17} />
                        {processing === booking._id ? "Processing..." : "Accept Booking"}
                      </button>

                      <button
                        onClick={() => handleApproval(booking._id, "Rejected")}
                        disabled={processing === booking._id}
                        className="flex items-center gap-2 rounded-xl border border-red-500/30 px-5 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                      >
                        <XCircle size={17} />
                        Reject Booking
                      </button>
                    </div>
                  )}

                  {booking.status === "Accepted" && (
                    <div className="mt-7 border-t border-white/10 pt-6">
                      <h5 className="mb-4 flex items-center gap-2 font-semibold">
                        <UserPlus size={18} className="text-blue-400" />
                        Assign Cleaning Partner
                      </h5>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <input
                          type="text"
                          placeholder="Partner full name"
                          value={partnerForms[booking._id]?.partnerName || ""}
                          onChange={(e) =>
                            handlePartnerInput(booking._id, "partnerName", e.target.value)
                          }
                          className="rounded-xl border border-white/10 bg-[#080B10] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                        />

                        <input
                          type="tel"
                          maxLength={10}
                          placeholder="10-digit phone number"
                          value={partnerForms[booking._id]?.partnerPhone || ""}
                          onChange={(e) =>
                            handlePartnerInput(
                              booking._id,
                              "partnerPhone",
                              e.target.value.replace(/\D/g, "").slice(0, 10)
                            )
                          }
                          className="rounded-xl border border-white/10 bg-[#080B10] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                        />
                      </div>

                      {partnerErrors[booking._id] && (
                        <p className="mt-3 text-sm text-red-400">
                          {partnerErrors[booking._id]}
                        </p>
                      )}

                      <button
                        onClick={() => handleAssignPartner(booking._id)}
                        disabled={processing === booking._id}
                        className="mt-4 flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500 disabled:opacity-50"
                      >
                        {processing === booking._id ? (
                          <LoaderCircle size={17} className="animate-spin" />
                        ) : (
                          <UserPlus size={17} />
                        )}
                        {processing === booking._id ? "Assigning..." : "Assign Partner"}
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="mt-16 border-t border-white/10 pt-6 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} WASHIFY ADMIN CONTROL CENTER
        </footer>
      </main>
    </div>
  );
}
