import { Link } from "react-router-dom";
import { LayoutGrid, ArrowRight } from "lucide-react";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import { iconMap } from "../components/iconMap";
import { services } from "../data/content";

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Services Overview"
        title="Explore the core digital citizen services"
        description="Each service below links to a dedicated training page explaining what it is, how it works, and how to use it safely."
        Icon={LayoutGrid}
      />

      <section className="section-y">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <ServiceCard
                key={s.slug}
                Icon={iconMap[s.icon]}
                title={s.title}
                tagline={s.tagline}
                benefits={s.benefits}
                to={s.slug === "verification" ? "/faq" : `/${s.slug}`}
                color={s.color as "navy" | "saffron" | "success"}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-navy-50/60">
        <div className="container-page">
          <SectionHeading
            eyebrow="How they connect"
            title="One citizen, three complementary services"
            description="DigiLocker, Aadhaar and PAN serve different purposes but often work together in real digital-service journeys."
          />
          <div className="mt-10 text-center">
            <Link
              to="/comparison"
              className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-navy-800"
            >
              View full comparison
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
