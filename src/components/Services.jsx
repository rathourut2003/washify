
import {
  Car,
  Sparkles,
  ShieldCheck,
  Bike,
  Droplets,
  Armchair,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    title: "Exterior Car Wash",
    description:
      "A spotless exterior with premium foam wash and professional cleaning.",
    icon: Droplets,
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Interior Cleaning",
    description:
      "Deep interior cleaning to keep your cabin fresh and comfortable.",
    icon: Armchair,
    image:
      "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Ceramic Coating",
    description:
      "Premium paint protection with a glossy and lasting finish.",
    icon: ShieldCheck,
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Full Car Detailing",
    description:
      "Complete interior and exterior detailing for your vehicle.",
    icon: Sparkles,
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Bike Wash",
    description:
      "Professional bike cleaning with attention to every detail.",
    icon: Bike,
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Premium Wash",
    description:
      "An enhanced wash experience for a showroom-quality shine.",
    icon: Car,
    image:
      "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=900&q=85",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#080B10] px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-500">
            What We Offer
          </span>

          <h2 className="mt-5 text-4xl font-black text-white sm:text-5xl">
            Premium Services.
            <br />
            <span className="text-blue-500">
              Perfect Results.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            From everyday cleaning to premium vehicle detailing,
            we bring professional care directly to your doorstep.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111722] transition duration-500 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10"
              >

                {/* Service Image */}
                <div className="relative h-56 overflow-hidden">

                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#080B10]/80 to-transparent" />

                  {/* Service Icon */}
                  <div className="absolute bottom-4 left-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-blue-600 text-white">
                    <Icon size={23} />
                  </div>

                </div>

                {/* Service Content */}
                <div className="p-6">

                  <h3 className="text-xl font-bold text-white transition group-hover:text-blue-400">
                    {service.title}
                  </h3>

                  <p className="mt-3 min-h-14 text-sm leading-6 text-gray-400">
                    {service.description}
                  </p>

                  {/* Enquiry Button */}
                  <div className="mt-6 flex justify-end border-t border-white/10 pt-5">

                    <a
                      href="#contact"
                      aria-label={`Enquire about ${service.title}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white transition hover:bg-blue-600"
                    >
                      <ArrowUpRight size={20} />
                    </a>

                  </div>

                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
