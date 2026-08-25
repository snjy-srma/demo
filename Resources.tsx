import { Library, Info } from "lucide-react";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import { ResourceCard } from "../components/ResourceCard";
import { iconMap } from "../components/iconMap";
import { resources } from "../data/content";

export default function Resources() {
  return (
    <>
      <PageHeader
        eyebrow="Go Further"
        title="Official External Resources"
        description="For real transactions and up-to-date rules, always use the official government portals linked below — this training project only explains the concepts."
        Icon={Library}
      />

      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Verified Sources"
            title="Where to go for the real service"
            align="left"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {resources.map((r, i) => (
              <ResourceCard
                key={r.title}
                Icon={iconMap[r.icon]}
                title={r.title}
                description={r.description}
                url={r.url}
                index={i}
              />
            ))}
          </div>

          <div className="mt-10 flex items-start gap-2 rounded-xl border border-navy-100 bg-navy-50/60 px-4 py-3 text-xs text-navy-600">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy-400" aria-hidden="true" />
            These links point to independent, official government websites. This educational project is not
            operated by, affiliated with, or endorsed by any of these organisations. Information should be verified
            on the relevant official portal before using a government service.
          </div>
        </div>
      </section>
    </>
  );
}
