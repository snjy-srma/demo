import { ShieldAlert, TriangleAlert } from "lucide-react";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import { SafetyCard } from "../components/ResourceCard";
import { safetyCards, redFlags } from "../data/content";

export default function Safety() {
  return (
    <>
      <PageHeader
        eyebrow="Digital Safety"
        title="Stay Safe in the Digital World"
        description="Practical habits that protect your identity, documents and money while using digital citizen services."
        Icon={ShieldAlert}
      />

      <section className="section-y">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {safetyCards.map((c, i) => (
              <SafetyCard key={c.title} emoji={c.emoji} title={c.title} description={c.description} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-navy-50/60">
        <div className="container-page">
          <SectionHeading
            eyebrow="Red Flags"
            title="Messages that should make you cautious"
            description="These are illustrative examples of manipulative phrasing scammers use — not real links, and nothing here is clickable."
          />
          <div className="mx-auto mt-12 max-w-2xl space-y-4">
            {redFlags.map((flag) => (
              <div
                key={flag}
                className="flex items-start gap-3 rounded-xl border border-saffron-200 bg-saffron-50 px-5 py-4 text-sm text-navy-800"
              >
                <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-saffron-600" aria-hidden="true" />
                <span className="italic">{flag}</span>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-navy-500">
            If you receive a message like this, do not click any links or share any codes. Verify directly through
            the official website or app instead.
          </p>
        </div>
      </section>
    </>
  );
}
