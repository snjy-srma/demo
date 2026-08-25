import { motion } from "framer-motion";

type Step = { step: string; title: string; description: string };

export default function ProcessTimeline({ steps }: { steps: Step[] }) {
  return (
    <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 top-9 hidden h-px bg-navy-100 lg:block"
      />
      {steps.map((s, i) => (
        <motion.div
          key={s.step}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: i * 0.12 }}
          className="relative rounded-2xl border border-navy-100 bg-white p-6 shadow-card"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 font-mono text-sm font-semibold text-white">
            {s.step}
          </div>
          <h3 className="mt-4 text-base font-semibold text-navy-900">{s.title}</h3>
          <p className="mt-2 text-sm text-navy-600">{s.description}</p>
        </motion.div>
      ))}
    </div>
  );
}
