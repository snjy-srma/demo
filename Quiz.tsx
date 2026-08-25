import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, CheckCircle2, XCircle, RotateCcw, Award } from "lucide-react";
import PageHeader from "../components/PageHeader";
import ProgressBar from "../components/ProgressBar";
import { quizQuestions } from "../data/content";

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = quizQuestions[current];
  const progress = (current / quizQuestions.length) * 100;

  const handleSelect = (index: number) => {
    if (answered) return;
    setSelected(index);
    setAnswered(true);
    if (index === question.correctIndex) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (current + 1 < quizQuestions.length) {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setFinished(false);
  };

  const scorePercent = Math.round((score / quizQuestions.length) * 100);

  return (
    <>
      <PageHeader
        eyebrow="Test Your Knowledge"
        title="Digital Citizen Services Quiz"
        description="Answer 10+ multiple-choice questions about DigiLocker, Aadhaar, PAN and digital safety. No login required."
        Icon={HelpCircle}
      />

      <section className="section-y">
        <div className="container-page mx-auto max-w-2xl">
          <AnimatePresence mode="wait">
            {!finished ? (
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.3 }}
              >
                <ProgressBar value={progress} label={`Question ${current + 1} of ${quizQuestions.length}`} />

                <div className="mt-8 rounded-2xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
                  <h2 className="text-lg font-semibold text-navy-900 sm:text-xl">{question.question}</h2>

                  <div className="mt-6 space-y-3">
                    {question.options.map((option, i) => {
                      const isCorrect = i === question.correctIndex;
                      const isSelected = i === selected;
                      let style = "border-navy-100 hover:border-navy-300 hover:bg-navy-50";
                      if (answered && isCorrect) style = "border-success-500 bg-success-50";
                      else if (answered && isSelected && !isCorrect) style = "border-red-400 bg-red-50";

                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleSelect(i)}
                          disabled={answered}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-medium text-navy-800 transition ${style}`}
                        >
                          {option}
                          {answered && isCorrect && <CheckCircle2 className="h-5 w-5 shrink-0 text-success-500" />}
                          {answered && isSelected && !isCorrect && <XCircle className="h-5 w-5 shrink-0 text-red-500" />}
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence>
                    {answered && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-5 overflow-hidden rounded-xl bg-navy-50 p-4 text-sm text-navy-700"
                      >
                        {question.explanation}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {answered && (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
                    >
                      {current + 1 < quizQuestions.length ? "Next Question" : "See Results"}
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-navy-100 bg-white p-8 text-center shadow-card sm:p-12"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-saffron-50 text-saffron-500">
                  <Award className="h-8 w-8" aria-hidden="true" />
                </div>
                <h2 className="mt-6 text-2xl font-semibold text-navy-900">Quiz Complete!</h2>
                <p className="mt-2 text-navy-600">
                  You scored <span className="font-semibold text-navy-900">{score}</span> out of{" "}
                  {quizQuestions.length} ({scorePercent}%)
                </p>
                <div className="mx-auto mt-6 max-w-xs">
                  <ProgressBar value={scorePercent} />
                </div>
                <p className="mt-4 text-sm text-navy-500">
                  {scorePercent >= 80
                    ? "Excellent! You have a strong understanding of digital citizen services."
                    : scorePercent >= 50
                      ? "Good effort — revisit the training modules to strengthen a few areas."
                      : "Head back to the training modules to review the concepts, then try again."}
                </p>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-saffron-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-saffron-600"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Restart Quiz
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
