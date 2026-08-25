import { CreditCard, Info } from "lucide-react";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import ProcessTimeline from "../components/ProcessTimeline";
import { InfoCard } from "../components/InfoCard";
import { panSteps } from "../data/content";

export default function PAN() {
  return (
    <>
      <PageHeader
        eyebrow="Service Guide"
        title="PAN Services"
        description="An educational overview of the Permanent Account Number (PAN) and related online services offered by the Income Tax Department."
        Icon={CreditCard}
      />

      <section className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-navy-900">What is PAN?</h2>
            <p className="mt-3 text-navy-600">
              The Income Tax Department describes PAN as a ten-digit alphanumeric identifier, issued in the form of a
              laminated card, used to track financial transactions and tax-related activity for an individual or
              entity.
            </p>
            <h2 className="mt-8 text-2xl font-semibold text-navy-900">Purpose of PAN</h2>
            <p className="mt-3 text-navy-600">
              PAN links various financial transactions — such as tax payments, high-value transactions and returns —
              to a single identifier, helping prevent tax evasion and simplifying financial record-keeping.
            </p>
            <h2 className="mt-8 text-2xl font-semibold text-navy-900">PAN application &amp; e-PAN</h2>
            <p className="mt-3 text-navy-600">
              PAN can be applied for online through authorised portals. Applicants may receive an{" "}
              <strong className="text-navy-800">e-PAN</strong> — a digitally signed PDF version — often faster than
              waiting for the physical card to arrive by post.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-navy-900">Correction &amp; status tracking</h2>
            <p className="mt-3 text-navy-600">
              If details on an issued PAN are incorrect, citizens can request a correction online. Application and
              correction requests can be tracked using an acknowledgement number provided on submission.
            </p>
            <h2 className="mt-8 text-2xl font-semibold text-navy-900">PAN verification</h2>
            <p className="mt-3 text-navy-600">
              Organisations such as banks and employers may verify a PAN's validity online through the Income Tax
              Department's official verification services before accepting it for a transaction.
            </p>
            <h2 className="mt-8 text-2xl font-semibold text-navy-900">PAN &amp; Aadhaar</h2>
            <p className="mt-3 text-navy-600">
              Linking PAN with Aadhaar is part of India's tax compliance framework and is generally necessary for
              filing income tax returns — always confirm current requirements on the official portal.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y bg-navy-50/60">
        <div className="container-page">
          <SectionHeading eyebrow="How it works" title="From application to e-PAN" align="center" />
          <div className="mt-12">
            <ProcessTimeline steps={panSteps} />
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <SectionHeading eyebrow="Awareness" title="Basic tax-service awareness" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <InfoCard
              Icon={CreditCard}
              title="PAN is not proof of address"
              description="PAN primarily serves as a financial and tax identifier — it is not intended as proof of residence."
            />
            <InfoCard
              Icon={CreditCard}
              title="Keep your PAN details confidential"
              description="Share your PAN only with trusted institutions for legitimate financial or tax purposes."
            />
          </div>
          <div className="mt-8 flex items-start gap-2 rounded-xl border border-navy-100 bg-navy-50/60 px-4 py-3 text-xs text-navy-600">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy-400" aria-hidden="true" />
            No real or realistic PAN number is generated or displayed on this page. For official services, always use
            the Income Tax Department's e-filing portal.
          </div>
        </div>
      </section>
    </>
  );
}
