import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, CheckCircle2, Circle, ChevronDown } from "lucide-react";
import PageHeader from "../components/PageHeader";
import ProgressBar from "../components/ProgressBar";
import { iconMap } from "../components/iconMap";
import { trainingModules } from "../data/content";

export default function Training() {
  const [completedTopics, setCompletedTopics] = useState<Set<string>>(new Set());
  const [openModule, setOpenModule] = useState<string | null>(trainingModules[0].id);

  const totalTopics = useMemo(() => trainingModules.reduce((sum, m) => sum + m.topics.length, 0), []);
  const progress = (completedTopics.size / totalTopics) * 100;

  const toggleTopic = (key: string) => {
    setCompletedTopics((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="Interactive Learning"
        title="Training Modules"
        description="Work through five short modules covering Digital India, DigiLocker, Aadhaar, PAN and digital safety. Mark topics as completed to track your progress."
        Icon={GraduationCap}
      />

      <section className="section-y">
        <div className="container-page">
          <div className="mb-10 rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
            <ProgressBar value={progress} label="Overall training progress" />
          </div>

          <div className="space-y-4">
            {trainingModules.map((mod, mIndex) => {
              const Icon = iconMap[mod.icon];
              const isOpen = openModule === mod.id;
              const moduleCompletedCount = mod.topics.filter((t) => completedTopics.has(`${mod.id}-${t}`)).length;
              const moduleDone = moduleCompletedCount === mod.topics.length;

              return (
                <motion.div
                  key={mod.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: mIndex * 0.05 }}
                  className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card"
                >
                  <button
                    type="button"
                    onClick={() => setOpenModule(isOpen ? null : mod.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                          moduleDone ? "bg-success-500 text-white" : "bg-navy-900 text-white"
                        }`}
                      >
                        {moduleDone ? (
                          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-navy-900 sm:text-lg">{mod.title}</h3>
                        <p className="text-xs text-navy-500">
                          {moduleCompletedCount}/{mod.topics.length} topics completed
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-navy-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-navy-100"
                      >
                        <ul className="divide-y divide-navy-50 px-5 sm:px-6">
                          {mod.topics.map((topic) => {
                            const key = `${mod.id}-${topic}`;
                            const done = completedTopics.has(key);
                            return (
                              <li key={key}>
                                <button
                                  type="button"
                                  onClick={() => toggleTopic(key)}
                                  className="flex w-full items-center gap-3 py-3.5 text-left text-sm"
                                  aria-pressed={done}
                                >
                                  {done ? (
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-success-500" aria-hidden="true" />
                                  ) : (
                                    <Circle className="h-5 w-5 shrink-0 text-navy-300" aria-hidden="true" />
                                  )}
                                  <span className={done ? "text-navy-400 line-through" : "text-navy-700"}>
                                    {topic}
                                  </span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                        <div className="px-5 pb-5 sm:px-6">
                          {moduleDone && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-success-50 px-3 py-1 text-xs font-semibold text-success-600">
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              Module Completed
                            </span>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
