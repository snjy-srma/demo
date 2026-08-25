import { Link } from "react-router-dom";
import { ArrowRight, Compass, GraduationCap } from "lucide-react";
import Hero from "../components/Hero";
import SectionHeading from "../components/SectionHeading";
import StatCard from "../components/StatCard";
import { InfoCard } from "../components/InfoCard";
import ServiceCard from "../components/ServiceCard";
import { iconMap } from "../components/iconMap";
import { siteStats, aboutCards, services } from "../data/content";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Stats */}
      <section className="bg-navy-900">
        <div className="container-page py-14 sm:py-16">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {siteStats.map((s) => (
              <StatCard key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </div>
      </section>

      {/* About the training */}
      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="About the Training"
            title="Why this training exists"
            description="This portal is designed to help students and citizens confidently understand India's core digital citizen services — without ever handling real personal data."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aboutCards.map((c, i) => (
              <InfoCard key={c.title} Icon={iconMap[c.icon]} title={c.title} description={c.description} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="section-y bg-navy-50/60">
        <div className="container-page">
          <SectionHeading
            eyebrow="Services Overview"
            title="Four services, one digital citizen journey"
            description="Explore how DigiLocker, Aadhaar, PAN and digital document verification work together."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <ServiceCard
                key={s.slug}
                Icon={iconMap[s.icon]}
                title={s.title}
                tagline={s.tagline}
                benefits={s.benefits}
                to={s.slug === "verification" ? "/services" : `/${s.slug}`}
                color={s.color as "navy" | "saffron" | "success"}
                index={i}
              />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-navy-200 bg-white px-6 py-3 text-sm font-semibold text-navy-800 transition hover:border-navy-300 hover:bg-navy-50"
            >
              View all services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-y">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-14 text-center sm:px-16 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-saffron-500/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-success-500/20 blur-3xl"
            />
            <h2 className="relative text-3xl font-semibold text-white sm:text-4xl">
              Ready to understand India's digital citizen services?
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-navy-200">
              Start with the guided training modules, then test your understanding with the interactive quiz.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/training"
                className="inline-flex items-center gap-2 rounded-full bg-saffron-500 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-saffron-600"
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Start Training
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
