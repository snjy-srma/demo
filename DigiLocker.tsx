import { FolderCheck, ShieldCheck, Share2, FileSearch, Info } from "lucide-react";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import ProcessTimeline from "../components/ProcessTimeline";
import { InfoCard } from "../components/InfoCard";
import { iconMap } from "../components/iconMap";
import { digilockerSteps, digilockerDocuments } from "../data/content";

export default function DigiLocker() {
  return (
    <>
      <PageHeader
        eyebrow="Service Guide"
        title="DigiLocker"
        description="A digital document wallet initiative under Digital India (MeitY) that helps citizens store, access and share digitally issued documents."
        Icon={FolderCheck}
      />

      <section className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-navy-900">What is DigiLocker?</h2>
            <p className="mt-3 text-navy-600">
              DigiLocker is a cloud-based digital document wallet launched under the Digital India programme. It
              allows citizens to access authentic digital versions of documents that are issued directly by
              government departments and other authorised organisations, reducing dependence on physical paperwork.
            </p>
            <h2 className="mt-8 text-2xl font-semibold text-navy-900">Why is it used?</h2>
            <p className="mt-3 text-navy-600">
              Instead of carrying and photocopying physical documents, citizens can present a digital, verifiable
              copy for identity checks, admissions, licence verification and more — wherever DigiLocker is accepted.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-navy-900">Issued vs. uploaded documents</h2>
            <p className="mt-3 text-navy-600">
              <strong className="text-navy-800">Issued documents</strong> come directly from an authorised
              department's own records — they carry the strongest authenticity guarantee.{" "}
              <strong className="text-navy-800">Uploaded documents</strong> are files a user adds themselves and
              self-certifies as true copies, useful for documents not yet digitally issued.
            </p>
            <h2 className="mt-8 text-2xl font-semibold text-navy-900">Registration &amp; login concept</h2>
            <p className="mt-3 text-navy-600">
              Accounts are typically created using a mobile number verified by OTP, and can be linked to Aadhaar-based
              verification for identity confirmation. This training portal does not collect real mobile numbers or
              OTPs — it only explains the concept.
            </p>
          </div>
        </div>
      </section>

      {/* Process timeline */}
      <section className="section-y bg-navy-50/60">
        <div className="container-page">
          <SectionHeading eyebrow="How it works" title="A simple 4-step process" align="center" />
          <div className="mt-12">
            <ProcessTimeline steps={digilockerSteps} />
          </div>
        </div>
      </section>

      {/* Feature grid: sharing, verification, security */}
      <section className="section-y">
        <div className="container-page grid gap-6 sm:grid-cols-3">
          <InfoCard
            Icon={Share2}
            title="Sharing documents"
            description="Citizens can share a document link or e-copy with an organisation, who can independently verify it against the source."
          />
          <InfoCard
            Icon={FileSearch}
            title="Document verification"
            description="Digitally issued documents typically carry a digital signature or QR code that confirms authenticity without needing the original paper copy."
          />
          <InfoCard
            Icon={ShieldCheck}
            title="Security & consent"
            description="Documents are only fetched or shared with the account holder's explicit consent, and access is tied to a verified identity."
          />
        </div>
      </section>

      {/* Common documents */}
      <section className="section-y bg-navy-50/60">
        <div className="container-page">
          <SectionHeading
            eyebrow="Common Documents"
            title="Examples of documents often available"
            description="Availability depends on the issuing department having digitised that specific document — not every document is available for every citizen."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {digilockerDocuments.map((doc, i) => {
              const Icon = iconMap[doc.icon];
              return (
                <div
                  key={doc.title}
                  className="rounded-2xl border border-navy-100 bg-white p-5 text-center shadow-card"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-navy-900">{doc.title}</h3>
                  <p className="mt-1 text-xs text-navy-500">{doc.issuer}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex items-start gap-2 rounded-xl border border-navy-100 bg-white px-4 py-3 text-xs text-navy-500">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy-400" aria-hidden="true" />
            Information should be verified on the official DigiLocker portal before using the real service.
          </div>
        </div>
      </section>
    </>
  );
}
