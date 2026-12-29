import { Link } from "react-router-dom";

export default function ForgotPassword() {
  return (
    <section className="flex min-h-screen items-center bg-cream px-6 py-12 lg:py-20">
      <div className="mx-auto w-full max-w-lg rounded-3xl border border-sand-dark/60 bg-white p-8 text-center shadow-xl sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-800/65">
          Power Soko Community
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-forest-900">
          Password reset isn't live yet
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-forest-800/70">
          Self-service password reset is still on our roadmap. In the
          meantime, reach out to your household's Power Soko administrator
          and they can help you regain access.
        </p>

        <Link
          to="/login"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-solar px-5 py-3.5 text-sm font-bold text-forest-950 shadow-sm transition hover:bg-solar-hover hover:shadow-md"
        >
          Back to sign in
        </Link>
      </div>
    </section>
  );
}
