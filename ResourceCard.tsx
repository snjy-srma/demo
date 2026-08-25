import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export function ResourceCard({
  Icon,
  title,
  description,
  url,
  index = 0,
}: {
  Icon: LucideIcon;
  title: string;
  description: string;
  url: string;
  index?: number;
}) {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="group flex flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <ExternalLink className="h-4 w-4 text-navy-400 transition group-hover:text-saffron-500" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-navy-900">{title}</h3>
      <p className="mt-2 text-sm text-navy-600">{description}</p>
      <span className="mt-4 text-xs font-semibold uppercase tracking-wide text-success-600">
        Official External Resource
      </span>
    </motion.a>
  );
}

export function SafetyCard({
  emoji,
  title,
  description,
  index = 0,
}: {
  emoji: string;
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
      <span className="text-3xl" role="img" aria-hidden="true">
        {emoji}
      </span>
      <h3 className="mt-4 text-lg font-semibold text-navy-900">{title}</h3>
      <p className="mt-2 text-sm text-navy-600">{description}</p>
    </motion.div>
  );
}
