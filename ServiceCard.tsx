import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check, type LucideIcon } from "lucide-react";

type Props = {
  Icon: LucideIcon;
  title: string;
  tagline: string;
  benefits: string[];
  to: string;
  color?: "navy" | "saffron" | "success";
  index?: number;
};

const colorMap = {
  navy: "bg-navy-50 text-navy-700",
  saffron: "bg-saffron-50 text-saffron-600",
  success: "bg-success-50 text-success-600",
};

export default function ServiceCard({ Icon, title, tagline, benefits, to, color = "navy", index = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
    >
      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${colorMap[color]}`}>
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-xl font-semibold text-navy-900">{title}</h3>
      <p className="mt-2 text-sm text-navy-600">{tagline}</p>
      <ul className="mt-4 space-y-2">
        {benefits.map((b) => (
          <li key={b} className="flex items-start gap-2 text-sm text-navy-600">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-success-500" aria-hidden="true" />
            {b}
          </li>
        ))}
      </ul>
      <Link
        to={to}
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 transition group-hover:gap-2.5 group-hover:text-saffron-600"
      >
        Learn More
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </motion.div>
  );
}
