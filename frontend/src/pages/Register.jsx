import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CommunityGridCard from "../components/CommunityGridCard";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    agreed: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.agreed) {
      setError("Please agree to the Terms of Service and Privacy Policy.");
      return;
    }

    setSubmitting(true);
    try {
      const cleanEmail = form.email.trim();
      await register({
        username: cleanEmail,
        email: cleanEmail,
        password: form.password,
        household_name: form.fullName.trim(),
        role: "prosumer",
      });
      navigate("/dashboard");
    } catch (err) {
      const data = err.response?.data;
      const firstMsg =
        data?.detail ||
        (data && typeof data === "object"
          ? Object.values(data).flat()[0]
          : null);
      setError(firstMsg || "Could not create your account. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="bg-cream py-12 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-stretch gap-8 px-6 lg:grid-cols-2 lg:gap-12">
        {/* Left Registration Card */}
        <div className="flex flex-col justify-center rounded-3xl border border-sand-dark/60 bg-white p-8 shadow-lg sm:p-10">
          <p className="text-xs font-semibold tracking-[0.16em] text-forest-800/70 uppercase">
            Join Power Soko
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-forest-900">
            Create your account
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-forest-800/75">
            Join your local energy community and make the most of every
            kilowatt-hour.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Full name */}
            <label className="block">
              <span className="text-sm font-semibold text-forest-900">
                Full name
              </span>
              <div className="relative mt-1.5">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-forest-800/50">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                    <circle cx="12" cy="8" r="4" />
                    <path strokeLinecap="round" d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" />
                  </svg>
                </span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Amina Wanjiku"
                  value={form.fullName}
                  onChange={(e) =>
                    setForm({ ...form, fullName: e.target.value })
                  }
                  className="w-full rounded-xl border border-sand-dark/80 bg-cream/70 py-3 pr-4 pl-10 text-sm text-forest-900 placeholder:text-forest-800/45 focus:border-forest-800 focus:bg-white focus:outline-none"
                />
              </div>
            </label>

            {/* Email address */}
            <label className="block">
              <span className="text-sm font-semibold text-forest-900">
                Email address
              </span>
              <div className="relative mt-1.5">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-forest-800/50">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9 6 9-6" />
                  </svg>
                </span>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-sand-dark/80 bg-cream/70 py-3 pr-4 pl-10 text-sm text-forest-900 placeholder:text-forest-800/45 focus:border-forest-800 focus:bg-white focus:outline-none"
                />
              </div>
            </label>

            {/* Phone number */}
            <label className="block">
              <span className="text-sm font-semibold text-forest-900">
                Phone number
              </span>
              <div className="relative mt-1.5">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-forest-800/50">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
                  </svg>
                </span>
                <input
                  type="tel"
                  required
                  placeholder="+254 7XX XXX XXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-sand-dark/80 bg-cream/70 py-3 pr-4 pl-10 text-sm text-forest-900 placeholder:text-forest-800/45 focus:border-forest-800 focus:bg-white focus:outline-none"
                />
              </div>
            </label>

            {/* Password */}
            <label className="block">
              <span className="text-sm font-semibold text-forest-900">
                Password
              </span>
              <div className="relative mt-1.5">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-forest-800/50">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path strokeLinecap="round" d="M8 11V7a4 4 0 018 0v4" />
                  </svg>
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={8}
                  placeholder="At least 8 characters"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  className="w-full rounded-xl border border-sand-dark/80 bg-cream/70 py-3 pr-11 pl-10 text-sm text-forest-900 placeholder:text-forest-800/45 focus:border-forest-800 focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-3.5 flex items-center text-forest-800/55 hover:text-forest-900"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
              </div>
            </label>

            {/* Terms checkbox */}
            <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs text-forest-800/80">
              <input
                type="checkbox"
                checked={form.agreed}
                onChange={(e) =>
                  setForm({ ...form, agreed: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 rounded border-sand-dark accent-forest-900"
              />
              <span>
                I agree to the{" "}
                <span className="font-semibold text-forest-900">
                  Terms of Service
                </span>{" "}
                and{" "}
                <span className="font-semibold text-forest-900">
                  Privacy Policy
                </span>
                .
              </span>
            </label>

            {error && (
              <p className="rounded-lg bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-solar px-5 py-3 text-sm font-semibold text-forest-950 shadow-sm transition hover:bg-solar-hover disabled:opacity-60"
            >
              <span>
                {submitting ? "Creating account..." : "Create account"}
              </span>
              <span aria-hidden="true">→</span>
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-forest-800/75">
            Already a member?{" "}
            <Link
              to="/login"
              className="font-semibold text-forest-900 hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>

        {/* Right Community Grid Card */}
        <CommunityGridCard />
      </div>
    </section>
  );
}