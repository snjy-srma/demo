import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ShieldCheck } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/digilocker", label: "DigiLocker" },
  { to: "/aadhaar", label: "Aadhaar" },
  { to: "/pan", label: "PAN" },
  { to: "/training", label: "Training" },
  { to: "/quiz", label: "Quiz" },
  { to: "/safety", label: "Safety" },
  { to: "/faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [typeof window !== "undefined" ? window.location.pathname : ""]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
      isActive ? "bg-navy-50 text-navy-900" : "text-navy-600 hover:text-navy-900"
    }`;

  return (
    <nav
      className={`sticky top-0 z-40 border-b transition-shadow ${
        scrolled ? "border-navy-100 bg-white/90 shadow-soft backdrop-blur" : "border-transparent bg-white"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 font-display text-lg font-semibold text-navy-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-900 text-white">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          Digital Citizen
        </NavLink>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass} end={l.to === "/"}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <NavLink
            to="/training"
            className="hidden rounded-full bg-saffron-500 px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-saffron-600 sm:inline-block"
          >
            Start Learning
          </NavLink>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 text-navy-800 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-navy-100 bg-white lg:hidden"
          >
            <div className="container-page flex flex-col gap-1 py-3">
              {links.map((l) => (
                <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className={linkClass} end={l.to === "/"}>
                  {l.label}
                </NavLink>
              ))}
              <NavLink
                to="/training"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-saffron-500 px-4 py-2 text-center text-sm font-semibold text-white"
              >
                Start Learning
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
