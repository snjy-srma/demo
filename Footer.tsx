import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

const explore = [
  { to: "/digilocker", label: "DigiLocker" },
  { to: "/aadhaar", label: "Aadhaar" },
  { to: "/pan", label: "PAN" },
  { to: "/training", label: "Training" },
];

const learn = [
  { to: "/safety", label: "Digital Safety" },
  { to: "/quiz", label: "Quiz" },
  { to: "/faq", label: "FAQ" },
  { to: "/resources", label: "Resources" },
];

const important = [
  { to: "/about", label: "Educational Project" },
  { to: "/privacy", label: "Privacy" },
  { to: "/disclaimer", label: "Disclaimer" },
];

export default function Footer() {
  return (
    <footer className="border-t border-navy-100 bg-navy-900 text-navy-200">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-center gap-2 text-lg font-semibold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-saffron-500 text-white">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            Digital Citizen Services
          </Link>
          <p className="mt-4 max-w-sm text-sm text-navy-300">
            An educational project for learning about India's digital citizen services — DigiLocker, Aadhaar and PAN
            — built for training and awareness purposes.
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-saffron-300">
            Not an official Government of India website.
          </p>
        </div>

        <FooterColumn title="Explore" items={explore} />
        <FooterColumn title="Learn" items={learn} />
        <FooterColumn title="Important" items={important} />
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="container-page flex flex-col items-center justify-between gap-3 text-xs text-navy-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Digital Citizen Services — Educational demo project.</p>
          <p>Built with React, TypeScript &amp; Tailwind CSS for training purposes only.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }: { title: string; items: { to: string; label: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-white">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item.to}>
            <Link to={item.to} className="text-sm text-navy-300 transition hover:text-saffron-300">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
