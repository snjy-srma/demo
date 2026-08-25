import { Info, GraduationCap, Target, Users } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { InfoCard } from "../components/InfoCard";

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="Educational Project"
        title="About Digital Citizen Services"
        description="A training portal built to help students and citizens understand India's digital public services in a clear, hands-on way."
        Icon={Info}
      />

      <section className="section-y">
        <div className="container-page mx-auto max-w-3xl">
          <p className="text-navy-600">
            Digital Citizen Services is an educational/training project created to explain how services such as
            DigiLocker, Aadhaar and PAN generally work, and to build awareness of good digital-safety habits. It is
            designed as a college/training project demonstration and is intended purely for learning purposes.
          </p>
          <p className="mt-4 text-navy-600">
            This website is <strong className="text-navy-800">not</strong> an official Government of India website,
            is not operated by UIDAI, the Income Tax Department, MeitY or any government body, and does not collect,
            store or process any real Aadhaar numbers, PAN numbers, OTPs, passwords, biometric data or bank details.
            All examples on this site use placeholder or conceptual information only.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            <InfoCard Icon={GraduationCap} title="Purpose" description="Digital literacy training for students and citizens." />
            <InfoCard Icon={Target} title="Scope" description="DigiLocker, Aadhaar, PAN, document management & safety." />
            <InfoCard Icon={Users} title="Audience" description="Students, trainees and anyone new to digital government services." />
          </div>
        </div>
      </section>
    </>
  );
}
