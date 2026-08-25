import { motion } from "framer-motion";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({ eyebrow, title, description, align = "center" }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : "text-left"}`}
    >
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full bg-navy-50 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-navy-700">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-semibold text-navy-900 sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base text-navy-600 sm:text-lg">{description}</p>}
    </motion.div>
  );
}
