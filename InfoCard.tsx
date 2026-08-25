import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export function InfoCard({
  Icon,
  title,
  description,
  index = 0,
}: {
  Icon: LucideIcon;
  title: string;
  description: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-navy-900">{title}</h3>
      <p className="mt-2 text-sm text-navy-600">{description}</p>
    </motion.div>
  );
}

export function FeatureCard({
  title,
  description,
  index = 0,
}: {
  title: string;
  description: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="rounded-2xl border border-navy-100 bg-navy-50/50 p-6"
    >
      <h4 className="font-semibold text-navy-900">{title}</h4>
      <p className="mt-2 text-sm text-navy-600">{description}</p>
    </motion.div>
  );
}
