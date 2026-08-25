import { FileText, ShieldAlert } from "lucide-react";
import PageHeader from "../components/PageHeader";

export default function Legal({ variant }: { variant: "privacy" | "disclaimer" }) {
  const isPrivacy = variant === "privacy";

  return (
    <>
      <PageHeader
        eyebrow="Important Information"
        title={isPrivacy ? "Privacy" : "Disclaimer"}
        description={
          isPrivacy
            ? "How this educational project handles information."
            : "Please read this before using the training portal."
        }
        Icon={isPrivacy ? FileText : ShieldAlert}
      />

      <section className="section-y">
        <div className="container-page mx-auto max-w-3xl space-y-6 text-navy-600">
          {isPrivacy ? (
            <>
              <p>
                This is a non-commercial educational project. It does not include real user accounts, and it does
                not collect, store, or transmit real Aadhaar numbers, PAN numbers, OTPs, passwords, biometric data
                or bank account information.
              </p>
              <p>
                Any form fields, examples, or "identity" data shown in training content are entirely fictional and
                used only to demonstrate how a concept works.
              </p>
              <p>
                Standard, non-identifying analytics may apply if this project is deployed publicly, purely to
                understand usage of the training material — never to identify individual users.
              </p>
            </>
          ) : (
            <>
              <p className="font-semibold text-navy-800">
                Digital Citizen Services is an educational project / training portal. It is not an official
                Government of India website and is not affiliated with, endorsed by, or operated on behalf of
                UIDAI, the Income Tax Department, the Ministry of Electronics and Information Technology (MeitY),
                or any other government body.
              </p>
              <p>
                Content on this site is provided for learning purposes and summarised from publicly available
                official information. It may not reflect the most current rules, fees or procedures. Always verify
                details on the relevant official portal — DigiLocker, UIDAI, the Income Tax Department, or
                India.gov.in — before using a real government service.
              </p>
              <p>
                This site never asks for, stores, or processes real Aadhaar numbers, PAN numbers, OTPs, passwords,
                biometric data, or bank information. Any examples shown use placeholder data only.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
