import { useMemo, useState } from "react";
import { MessageCircleQuestion } from "lucide-react";
import PageHeader from "../components/PageHeader";
import FAQAccordion from "../components/FAQAccordion";
import { faqs } from "../data/content";

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = useMemo(() => ["All", ...Array.from(new Set(faqs.map((f) => f.category)))], []);

  const filtered = activeCategory === "All" ? faqs : faqs.filter((f) => f.category === activeCategory);

  return (
    <>
      <PageHeader
        eyebrow="Frequently Asked Questions"
        title="Answers about DigiLocker, Aadhaar, PAN & safety"
        description="Common questions from the training modules, grouped by topic."
        Icon={MessageCircleQuestion}
      />

      <section className="section-y">
        <div className="container-page mx-auto max-w-3xl">
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                  activeCategory === cat
                    ? "border-navy-900 bg-navy-900 text-white"
                    : "border-navy-200 bg-white text-navy-600 hover:border-navy-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <FAQAccordion items={filtered} />
        </div>
      </section>
    </>
  );
}
