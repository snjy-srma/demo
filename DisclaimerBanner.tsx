import { ShieldAlert } from "lucide-react";

export default function DisclaimerBanner({ compact = false }: { compact?: boolean }) {
  return (
    <div
      role="note"
      aria-label="Educational project disclaimer"
      className={`w-full bg-navy-900 text-navy-50 ${compact ? "py-2" : "py-2.5"}`}
    >
      <div className="container-page flex flex-wrap items-center justify-center gap-2 text-center text-xs sm:text-sm">
        <ShieldAlert className="h-4 w-4 shrink-0 text-saffron-400" aria-hidden="true" />
        <p>
          <span className="font-semibold text-saffron-300">Educational Project / Training Portal</span> — not an
          official Government of India website. No real Aadhaar, PAN, OTP, biometric or sensitive personal data is
          collected or processed here.
        </p>
      </div>
    </div>
  );
}
