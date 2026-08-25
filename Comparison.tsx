import { Scale, FolderCheck, Fingerprint, CreditCard, ArrowRight } from "lucide-react";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import { comparisonRows } from "../data/content";

export default function Comparison() {
  return (
    <>
      <PageHeader
        eyebrow="Side by Side"
        title="DigiLocker vs. Aadhaar vs. PAN"
        description="These three services serve different purposes but often complement one another in a citizen's digital journey."
        Icon={Scale}
      />

      <section className="section-y">
        <div className="container-page">
          <div className="overflow-x-auto rounded-2xl border border-navy-100 shadow-card">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="bg-navy-900 text-white">
                  <th className="px-5 py-4 text-sm font-semibold">Service</th>
                  <th className="px-5 py-4 text-sm font-semibold">Main Purpose</th>
                  <th className="px-5 py-4 text-sm font-semibold">Organisation</th>
                  <th className="px-5 py-4 text-sm font-semibold">Examples</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={row.service} className={i % 2 === 0 ? "bg-white" : "bg-navy-50/50"}>
                    <td className="px-5 py-4 text-sm font-semibold text-navy-900">{row.service}</td>
                    <td className="px-5 py-4 text-sm text-navy-600">{row.purpose}</td>
                    <td className="px-5 py-4 text-sm text-navy-600">{row.organisation}</td>
                    <td className="px-5 py-4 text-sm text-navy-600">{row.examples}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-y bg-navy-50/60">
        <div className="container-page">
          <SectionHeading
            eyebrow="Working Together"
            title="How these services complement each other"
            description="A typical example: Aadhaar establishes digital identity, PAN handles financial/tax identification, and DigiLocker stores the documents that prove both."
          />
          <div className="mt-12 flex flex-col items-center gap-4 lg:flex-row lg:justify-center">
            {[
              { Icon: Fingerprint, label: "Aadhaar", desc: "Confirms who you are" },
              { Icon: CreditCard, label: "PAN", desc: "Identifies you for tax & finance" },
              { Icon: FolderCheck, label: "DigiLocker", desc: "Stores & shares the proof" },
            ].map((item, i, arr) => (
              <div key={item.label} className="flex items-center gap-4">
                <div className="flex w-44 flex-col items-center gap-2 rounded-2xl border border-navy-100 bg-white px-5 py-6 text-center shadow-card">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white">
                    <item.Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-semibold text-navy-900">{item.label}</span>
                  <span className="text-xs text-navy-500">{item.desc}</span>
                </div>
                {i < arr.length - 1 && (
                  <ArrowRight className="hidden h-5 w-5 shrink-0 text-navy-300 lg:block" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
