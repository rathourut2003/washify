
import {
  Camera,
  Globe,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";

const services = [
  "Exterior Car Wash",
  "Interior Cleaning",
  "Ceramic Coating",
  "Full Car Detailing",
  "Bike Wash",
  "Premium Wash",
];

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "About Us", href: "#about" },
  { name: "Book Now", href: "#booking" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#080B10] px-6 pt-16">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        <div className="grid gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="text-3xl font-black tracking-tight text-white"
            >
              WASH<span className="text-blue-500">IFY.</span>
            </a>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
              Premium doorstep vehicle cleaning services.
              We bring convenience, quality and a perfect shine
              directly to your location.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                <Camera size={19} />
              </a>

              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                <MessageCircle size={19} />
              </a>

              <a
                href="#contact"
                aria-label="Website"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                <Globe size={19} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
                  >
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition group-hover:opacity-100"
                    />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-white">
              Our Services
            </h3>

            <ul className="mt-6 space-y-4">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-gray-400 transition hover:text-blue-400"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-white">
              Get In Touch
            </h3>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">
                <MapPin
                  className="mt-1 shrink-0 text-blue-500"
                  size={19}
                />
                <div>
                  <p className="text-sm text-white">Our Location</p>
                  <p className="mt-1 text-sm text-gray-400">
                    Your City, India
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Phone
                  className="mt-1 shrink-0 text-blue-500"
                  size={19}
                />
                <div>
                  <p className="text-sm text-white">Phone Number</p>
                  <p className="mt-1 text-sm text-gray-400">
                    +91 XXXXX XXXXX
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Mail
                  className="mt-1 shrink-0 text-blue-500"
                  size={19}
                />
                <div>
                  <p className="text-sm text-white">Email Address</p>
                  <p className="mt-1 text-sm text-gray-400">
                    hello@washify.com
                  </p>
                </div>
              </div>

            </div>

            <a
              href="#booking"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Book Your Wash
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 text-center sm:flex-row sm:text-left">

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Washify. All rights reserved.
          </p>

          <p className="text-sm text-gray-500">
            Designed with{" "}
            <span className="text-blue-500">♥</span>{" "}
            for a perfect shine.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
          >
            <ArrowUp size={18} />
          </a>

        </div>
      </div>
    </footer>
  );
}
