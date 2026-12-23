
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Play,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#080B10] pt-24"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=2000&q=90')",
        }}
      />

      {/* Background Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#080B10] via-[#080B10]/80 to-[#080B10]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080B10] via-transparent to-[#080B10]/30" />

      {/* Animated Blue Glow */}
      <motion.div
        animate={{
          opacity: [0.15, 0.35, 0.15],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-blue-600/30 blur-[120px]"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2">

        {/* Left Content */}
        <div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400 backdrop-blur-md"
          >
            <Sparkles size={16} />
            Premium Vehicle Care at Your Doorstep
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="text-5xl font-black leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Your Car.
            <br />
            Our Passion.
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-300 bg-clip-text text-transparent">
              Perfect Shine.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-7 max-w-lg text-base leading-8 text-gray-300 sm:text-lg"
          >
            Experience professional car and bike cleaning without
            leaving your home. Premium vehicle care, delivered
            right to your doorstep.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#services"
              className="group flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:bg-blue-500"
            >
              Explore Services
              <ArrowRight
                size={19}
                className="transition group-hover:translate-x-1"
              />
            </a>

            <a
              href="#about"
              className="flex items-center gap-3 rounded-full border border-white/30 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur-md transition duration-300 hover:bg-white/15"
            >
              <Play size={17} />
              Discover More
            </a>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-14 flex flex-wrap gap-8"
          >
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-blue-400" size={27} />
              <div>
                <p className="text-sm font-semibold text-white">
                  Professional Care
                </p>
                <p className="text-xs text-gray-400">
                  Quality service
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Sparkles className="text-blue-400" size={27} />
              <div>
                <p className="text-sm font-semibold text-white">
                  Premium Cleaning
                </p>
                <p className="text-xs text-gray-400">
                  Brilliant finish
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Floating Glass Card */}
        <motion.div
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="ml-auto max-w-md rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold tracking-widest text-blue-400">
                WASHIFY EXPERIENCE
              </span>
              <ArrowUpRight className="text-blue-400" size={22} />
            </div>

            <h2 className="mt-7 text-3xl font-bold leading-snug text-white">
              Give your vehicle the care it deserves.
            </h2>

            <p className="mt-5 leading-7 text-gray-300">
              From everyday washes to premium detailing,
              experience a new standard of vehicle care.
            </p>

            <a
              href="#services"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-400 transition hover:gap-4"
            >
              Explore our services
              <ArrowRight size={18} />
            </a>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
