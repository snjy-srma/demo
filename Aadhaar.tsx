import { Fingerprint, Info, ArrowRight } from "lucide-react";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import { InfoCard } from "../components/InfoCard";
import { iconMap } from "../components/iconMap";
import { aadhaarFlow } from "../data/content";

export default function Aadhaar() {
  return (
    <>
      <PageHeader
        eyebrow="Service Guide"
        title="Aadhaar Services"
        description="An educational overview of Aadhaar as a digital identity number, and how it supports authentication for various services."
        Icon={Fingerprint}
      />

      <section className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-navy-900">What is Aadhaar?</h2>
            <p className="mt-3 text-navy-600">
              Aadhaar is a 12-digit unique identity number issued to residents of India. It is designed to serve as a
              proof of identity that can be verified electronically, supporting access to a wide range of public and
              private services.
            </p>
            <h2 className="mt-8 text-2xl font-semibold text-navy-900">Role of UIDAI</h2>
            <p className="mt-3 text-navy-600">
              The Unique Identification Authority of India (UIDAI) is the statutory body responsible for issuing
              Aadhaar numbers and maintaining the associated identity database and authentication infrastructure.
            </p>
            <h2 className="mt-8 text-2xl font-semibold text-navy-900">Aadhaar authentication concept</h2>
            <p className="mt-3 text-navy-600">
              Authentication is the process of confirming that a person is who they claim to be, typically by
              matching demographic details, an OTP sent to a registered mobile number, or biometric data against
              UIDAI's records.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-navy-900">Update services</h2>
            <p className="mt-3 text-navy-600">
              UIDAI provides services to update demographic details such as address, mobile number or email, as well
              as biometric updates, through authorised online and offline channels.
            </p>
            <h2 className="mt-8 text-2xl font-semibold text-navy-900">Aadhaar status &amp; e-Aadhaar</h2>
            <p className="mt-3 text-navy-600">
              Citizens can check the status of update requests online, and can download{" "}
              <strong className="text-navy-800">e-Aadhaar</strong> — a digitally signed electronic copy of the
              Aadhaar letter — for use alongside the physical copy.
            </p>
            <h2 className="mt-8 text-2xl font-semibold text-navy-900">Aadhaar &amp; DigiLocker</h2>
            <p className="mt-3 text-navy-600">
              Aadhaar-based verification is often used to help set up identity on platforms like DigiLocker, but the
              two remain distinct: Aadhaar establishes identity, while DigiLocker stores and shares documents.
            </p>
          </div>
        </div>
      </section>

      {/* Flow diagram */}
      <section className="section-y bg-navy-50/60">
        <div className="container-page">
          <SectionHeading
            eyebrow="How it works"
            title="How Aadhaar-based digital services work"
            description="A simplified flow — all names and data used here are illustrative, not real citizen records."
          />
          <div className="mt-12 flex flex-col items-center gap-4 lg:flex-row lg:justify-between">
            {aadhaarFlow.map((node, i) => {
              const Icon = iconMap[node.icon];
              return (
                <div key={node.label} className="flex items-center gap-4">
                  <div className="flex flex-col items-center gap-2 rounded-2xl border border-navy-100 bg-white px-5 py-6 text-center shadow-card w-40">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-semibold text-navy-900">{node.label}</span>
                  </div>
                  {i < aadhaarFlow.length - 1 && (
                    <ArrowRight className="hidden h-5 w-5 shrink-0 text-navy-300 lg:block" aria-hidden="true" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Privacy precautions */}
      <section className="section-y">
        <div className="container-page">
          <SectionHeading eyebrow="Stay Aware" title="General privacy & security precautions" />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <InfoCard
              Icon={Fingerprint}
              title="Never share your OTP"
              description="No genuine Aadhaar-related process requires you to read out an OTP to someone over a call."
            />
            <InfoCard
              Icon={Fingerprint}
              title="Use masked Aadhaar where possible"
              description="Masked Aadhaar shows only the last 4 digits, reducing exposure of your full identity number."
            />
            <InfoCard
              Icon={Fingerprint}
              title="Verify official sources"
              description="Use only the official UIDAI website or authorised centres for updates and downloads."
            />
          </div>
          <div className="mt-8 flex items-start gap-2 rounded-xl border border-navy-100 bg-navy-50/60 px-4 py-3 text-xs text-navy-600">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy-400" aria-hidden="true" />
            This page does not display, request or generate any real or realistic Aadhaar number. For official
            services, always use the UIDAI portal.
          </div>
        </div>
      </section>
    </>
  );
}
