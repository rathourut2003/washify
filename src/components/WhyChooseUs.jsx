
import { motion } from "framer-motion";
import {
  Clock,
  ShieldCheck,
  Sparkles,
  MapPin,
  Leaf,
  Award,
} from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "Convenient Service",
    description:
      "Save your valuable time with professional vehicle care at your doorstep.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Professionals",
    description:
      "Your vehicle receives careful attention from trained cleaning professionals.",
  },
  {
    icon: Sparkles,
    title: "Premium Quality",
    description:
      "We focus on every detail to give your vehicle a fresh and spotless finish.",
  },
  {
    icon: MapPin,
    title: "Doorstep Convenience",
    description:
      "Enjoy vehicle cleaning without travelling to a washing centre.",
  },
  {
    icon: Leaf,
    title: "Careful Cleaning",
    description:
      "Thoughtful cleaning practices with attention to your vehicle's surfaces.",
  },
  {
    icon: Award,
    title: "Customer First",
    description:
      "Your satisfaction and vehicle care remain our top priorities.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0B1019] px-6 py-24 sm:py-32"
    >
      {/* Background Glow */}
      <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-500">
            The Washify Difference
          </span>

          <h2 className="mt-5 text-4xl font-black text-white sm:text-5xl">
            Why Choose
            <span className="text-blue-500"> Washify?</span>
          </h2>

          <p className="mt-5 leading-7 text-gray-400">
            More than just a wash. We bring convenience,
            quality and professional vehicle care right to you.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-blue-500/[0.05]"
              >
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition duration-300 group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={27} />
                </div>

                <h3 className="text-xl font-bold text-white">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
