import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="text-sm font-semibold uppercase tracking-widest text-saffron-500">404</span>
      <h1 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">Page not found</h1>
      <p className="mt-3 max-w-md text-navy-600">
        The page you're looking for doesn't exist on this training portal. Let's get you back on track.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
      >
        <Compass className="h-4 w-4" aria-hidden="true" />
        Back to Home
      </Link>
    </div>
  );
}
