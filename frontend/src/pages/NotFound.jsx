import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-cream px-6 py-12 text-center">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-800/65">
          404
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-forest-900">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-forest-800/70">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-solar px-5 py-3.5 text-sm font-bold text-forest-950 shadow-sm transition hover:bg-solar-hover hover:shadow-md"
        >
          Back home
        </Link>
      </div>
    </section>
  );
}
