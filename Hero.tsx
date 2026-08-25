import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Compass, Smartphone, Cloud, Fingerprint, FileCheck2, ShieldCheck } from "lucide-react";

const floatingCards = [
  { label: "Digital Documents", icon: FileCheck2, className: "left-[-6%] top-10 sm:left-[-4%]" },
  { label: "Secure Verification", icon: ShieldCheck, className: "right-[-6%] top-2 sm:right-[-4%]" },
  { label: "Paperless Services", icon: Cloud, className: "left-[-2%] bottom-8 sm:left-[2%]" },
  { label: "Easy Access", icon: Smartphone, className: "right-[-2%] bottom-0 sm:right-[4%]" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy-50 via-white to-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-navy-100/60 blur-3xl"
      />
      <div className="container-page relative grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-2 lg:py-28">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-navy-700 shadow-card">
            Educational Training Portal · Demo Use Only
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] text-navy-900 sm:text-5xl lg:text-[3.4rem]">
            Digital Citizen Services{" "}
            <span className="text-gradient-navy">Made Simple</span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-navy-600 sm:text-lg">
            Learn how DigiLocker, Aadhaar and PAN services help citizens access essential digital services securely
            — through guided modules, visual walkthroughs and an interactive quiz.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-navy-800"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              Explore Services
            </Link>
            <Link
              to="/training"
              className="inline-flex items-center gap-2 rounded-full border border-navy-200 bg-white px-6 py-3 text-sm font-semibold text-navy-800 transition hover:border-navy-300 hover:bg-navy-50"
            >
              Start Training
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>

        {/* Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="relative mx-auto h-[360px] w-full max-w-md sm:h-[420px]"
        >
          {/* Central illustration composition (abstract, no real IDs) */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative flex h-64 w-64 items-center justify-center rounded-[2.5rem] bg-navy-900 shadow-soft sm:h-72 sm:w-72">
              <div className="absolute inset-4 rounded-[2rem] border border-white/10" />
              <Smartphone className="h-16 w-16 text-white/90" strokeWidth={1.4} aria-hidden="true" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0"
                aria-hidden="true"
              >
                <Fingerprint className="absolute left-3 top-1/2 h-8 w-8 -translate-y-1/2 text-saffron-400" />
                <FileCheck2 className="absolute right-3 top-1/2 h-8 w-8 -translate-y-1/2 text-success-400" />
                <Cloud className="absolute left-1/2 top-3 h-8 w-8 -translate-x-1/2 text-navy-200" />
                <ShieldCheck className="absolute bottom-3 left-1/2 h-8 w-8 -translate-x-1/2 text-white/80" />
              </motion.div>
            </div>
          </div>

          {floatingCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className={`absolute z-10 hidden animate-float items-center gap-2 rounded-xl border border-navy-100 bg-white px-3.5 py-2.5 text-xs font-semibold text-navy-800 shadow-card sm:flex ${card.className}`}
              style={{ animationDelay: `${i * 0.6}s` }}
            >
              <card.icon className="h-4 w-4 text-saffron-500" aria-hidden="true" />
              {card.label}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
