import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  Icon?: LucideIcon;
};

export default function PageHeader({ eyebrow, title, description, Icon }: Props) {
  return (
    <header className="relative overflow-hidden bg-navy-900 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-saffron-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-success-500/20 blur-3xl"
      />
      <div className="container-page relative py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <div className="mb-4 flex items-center gap-2 text-saffron-300">
            {Icon && <Icon className="h-5 w-5" aria-hidden="true" />}
            <span className="text-xs font-semibold uppercase tracking-widest">{eyebrow}</span>
          </div>
          <h1 className="text-4xl font-semibold sm:text-5xl">{title}</h1>
          <p className="mt-4 text-navy-100 sm:text-lg">{description}</p>
        </motion.div>
      </div>
    </header>
  );
}
