
import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent("Washify Service Enquiry");
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\nMessage: ${form.message}`
    );

    window.location.href =
      `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  const contactDetails = [
    {
      icon: Phone,
      title: "Call Us",
      value: "+91 XXXXX XXXXX",
      description: "We're happy to help",
    },
    {
      icon: Mail,
      title: "Email Us",
      value: "hello@washify.com",
      description: "Send us your enquiry",
    },
    {
      icon: MapPin,
      title: "Our Location",
      value: "Your City, India",
      description: "Doorstep vehicle care",
    },
    {
      icon: Clock,
      title: "Working Hours",
      value: "9:00 AM – 7:00 PM",
      description: "Update with actual business hours",
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0B1019] px-6 py-24 sm:py-32"
    >
      <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-500">
            Get In Touch
          </span>

          <h2 className="mt-5 text-4xl font-black text-white sm:text-5xl">
            Let's Talk About
            <span className="text-blue-500"> Your Vehicle.</span>
          </h2>

          <p className="mt-5 leading-7 text-gray-400">
            Have questions or need professional vehicle care?
            Send us a message. We'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-5">

          {/* Contact Information */}
          <div className="space-y-5 lg:col-span-2">
            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-blue-500/40"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-blue-400">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            <div className="rounded-2xl border border-blue-500/20 bg-blue-600/10 p-6">
              <div className="flex items-center gap-3 text-blue-400">
                <MessageCircle size={23} />
                <h3 className="font-bold">Need quick assistance?</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-gray-400">
                Contact our team for questions about our vehicle
                cleaning services.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-[#111722] p-7 sm:p-10 lg:col-span-3"
          >
            <h3 className="text-2xl font-bold text-white">
              Send Us a Message
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Fill in the details below and we'll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              <div className="grid gap-5 sm:grid-cols-2">
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-gray-500 focus:border-blue-500"
                />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-gray-500 focus:border-blue-500"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-gray-500 focus:border-blue-500"
                />

                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#182131] px-5 py-4 text-gray-300 outline-none focus:border-blue-500"
                >
                  <option value="">Select a Service</option>
                  <option>Exterior Car Wash</option>
                  <option>Interior Cleaning</option>
                  <option>Ceramic Coating</option>
                  <option>Full Car Detailing</option>
                  <option>Bike Wash</option>
                  <option>Premium Wash</option>
                </select>
              </div>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your requirements..."
                rows="5"
                required
                className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-gray-500 focus:border-blue-500"
              />

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/20"
              >
                Send Message
                <Send size={18} />
              </button>

              {submitted && (
                <p className="text-sm text-blue-400">
                  Your email application should now open with your enquiry.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
