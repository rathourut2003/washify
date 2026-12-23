
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Car,
  Bike,
  CalendarDays,
  MapPin,
  User,
  Phone,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Clock,
  LoaderCircle,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

const carServices = [
  "Exterior Car Wash",
  "Interior Cleaning",
  "Ceramic Coating",
  "Full Car Detailing",
  "Premium Wash",
];

const bikeServices = ["Bike Wash"];

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#0B1019] px-4 py-3.5 text-white placeholder:text-gray-500 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20";

export default function Booking() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    vehicle: "Car",
    service: "",
    date: "",
    time: "",
    address: "",
    instructions: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const today = new Date();

  const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const availableServices =
    form.vehicle === "Car" ? carServices : bikeServices;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit booking to MongoDB backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const bookingData = {
        customerName: form.name.trim(),
        phone: form.phone,
        vehicle: form.vehicle,
        service: form.service,
        preferredDate: form.date,
        preferredTime: form.time,
        address: form.address.trim(),
        instructions: form.instructions.trim(),
      };

      const response = await fetch(`${API_URL}/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to submit booking."
        );
      }

      // Use the actual MongoDB booking ID
      navigate("/booking-status", {
        state: {
          booking: {
            ...data.booking,
            id: data.booking._id,
          },
        },
      });
    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#080B10] text-white">

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-16 pt-28 sm:pt-36">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(37,99,235,0.16),transparent_35%)]" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
              <Sparkles size={15} />
              Premium Vehicle Care
            </span>

            <h1 className="mt-7 text-5xl font-black leading-tight sm:text-7xl">
              Book Your
              <br />
              <span className="text-blue-500">
                Perfect Shine.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-400">
              Choose your vehicle, select your preferred service
              and schedule doorstep cleaning in a few simple steps.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Professional Care",
                desc: "Attention to every detail",
              },
              {
                icon: Clock,
                title: "Easy Scheduling",
                desc: "Choose your preferred time",
              },
              {
                icon: MapPin,
                title: "Doorstep Service",
                desc: "At your location",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <div className="rounded-xl bg-blue-600/15 p-3 text-blue-400">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_340px]">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-3xl border border-white/10 bg-[#111722]"
          >
            <div className="border-b border-white/10 bg-gradient-to-r from-blue-600/20 to-transparent p-7 sm:p-9">
              <h2 className="text-2xl font-bold">
                Booking Details
              </h2>
              <p className="mt-2 text-sm text-gray-400">
                Enter your details to request a booking.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-8 p-7 sm:p-9"
            >
              {/* Vehicle */}
              <div>
                <label className="mb-4 block text-sm font-semibold text-gray-300">
                  01. Select Your Vehicle
                </label>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: "Car", icon: Car },
                    { name: "Bike", icon: Bike },
                  ].map((item) => {
                    const Icon = item.icon;
                    const active = form.vehicle === item.name;

                    return (
                      <button
                        type="button"
                        key={item.name}
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            vehicle: item.name,
                            service: "",
                          }))
                        }
                        className={`rounded-2xl border p-6 text-center transition ${
                          active
                            ? "border-blue-500 bg-blue-600/15 text-blue-400"
                            : "border-white/10 bg-[#0B1019] text-gray-400 hover:border-white/30"
                        }`}
                      >
                        <Icon size={32} className="mx-auto mb-3" />
                        <span className="font-semibold">
                          {item.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Service */}
              <div>
                <label className="mb-3 block text-sm font-semibold text-gray-300">
                  02. Choose Your Service
                </label>

                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  <option value="">Select a service</option>

                  {availableServices.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              {/* Customer Details */}
              <div>
                <label className="mb-4 block text-sm font-semibold text-gray-300">
                  03. Your Details
                </label>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs text-gray-500">
                      Full Name
                    </label>

                    <div className="relative">
                      <User
                        className="absolute left-4 top-4 text-gray-500"
                        size={18}
                      />

                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs text-gray-500">
                      Mobile Number
                    </label>

                    <div className="relative">
                      <Phone
                        className="absolute left-4 top-4 text-gray-500"
                        size={18}
                      />

                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        required
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Date and Time */}
              <div>
                <label className="mb-4 block text-sm font-semibold text-gray-300">
                  04. Select Your Preferred Slot
                </label>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs text-gray-500">
                      Preferred Date
                    </label>

                    <div className="relative">
                      <CalendarDays
                        className="absolute left-4 top-4 text-blue-400"
                        size={19}
                      />

                      <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        min={localToday}
                        required
                        className={`${inputClass} pl-12`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs text-gray-500">
                      Preferred Time
                    </label>

                    <select
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    >
                      <option value="">Choose a time slot</option>
                      <option value="09:00 AM - 11:00 AM">
                        09:00 AM - 11:00 AM
                      </option>
                      <option value="11:00 AM - 01:00 PM">
                        11:00 AM - 01:00 PM
                      </option>
                      <option value="01:00 PM - 03:00 PM">
                        01:00 PM - 03:00 PM
                      </option>
                      <option value="03:00 PM - 05:00 PM">
                        03:00 PM - 05:00 PM
                      </option>
                      <option value="05:00 PM - 07:00 PM">
                        05:00 PM - 07:00 PM
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="mb-3 block text-sm font-semibold text-gray-300">
                  05. Service Address
                </label>

                <div className="relative">
                  <MapPin
                    className="absolute left-4 top-4 text-blue-400"
                    size={20}
                  />

                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="House number, street, area, city and PIN code"
                    rows={3}
                    required
                    className={`${inputClass} pl-12`}
                  />
                </div>
              </div>

              {/* Instructions */}
              <div>
                <label className="mb-3 block text-sm font-semibold text-gray-300">
                  06. Additional Instructions
                </label>

                <textarea
                  name="instructions"
                  value={form.instructions}
                  onChange={handleChange}
                  placeholder="Any special requirements?"
                  rows={3}
                  className={inputClass}
                />
              </div>

              {/* API Error */}
              {error && (
                <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 p-4 font-bold text-white transition hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-600/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <LoaderCircle className="animate-spin" size={20} />
                    Submitting Booking...
                  </>
                ) : (
                  <>
                    Request Booking
                    <ArrowRight
                      size={20}
                      className="transition group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-gray-500">
                Your preferred slot is subject to admin approval.
              </p>
            </form>
          </motion.div>

          {/* Side Panel */}
          <aside className="space-y-5">
            <div className="rounded-3xl border border-white/10 bg-[#111722] p-7">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400">
                <Sparkles size={24} />
              </div>

              <h3 className="text-xl font-bold">
                Why Washify?
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                Enjoy convenient doorstep vehicle cleaning with
                a simple booking experience.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  "Doorstep service",
                  "Easy booking process",
                  "Multiple vehicle services",
                  "Customer-focused experience",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm text-gray-300"
                  >
                    <ShieldCheck
                      size={17}
                      className="text-blue-500"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/20 to-[#111722] p-7">
              <h3 className="text-lg font-bold">
                Need Assistance?
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                Have questions? Get in touch with our team.
              </p>

              <a
                href="/#contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300"
              >
                Contact Us
                <ArrowRight size={17} />
              </a>
            </div>
          </aside>

        </div>
      </section>
    </div>
  );
}
