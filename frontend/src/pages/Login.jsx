
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CommunityGridCard from "../components/CommunityGridCard";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(form.email.trim(), form.password);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        err.response?.data?.non_field_errors?.[0] ||
        "Unable to sign in. Please check your credentials and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="min-h-screen bg-cream px-6 py-12 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">

        {/* Login Form */}
        <div className="rounded-3xl border border-sand-dark/60 bg-white p-8 shadow-xl sm:p-10">

          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-800/65">
              Power Soko Community
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-forest-900 sm:text-4xl">
              Welcome back.
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-forest-800/70">
              Sign in to manage your energy, monitor your tokens and connect
              with your neighbourhood energy community.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-forest-900"
              >
                Email address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-sand-dark/80 bg-cream/50 px-4 py-3.5 text-sm text-forest-900 outline-none transition placeholder:text-forest-800/40 focus:border-forest-800 focus:bg-white focus:ring-2 focus:ring-forest-800/10"
              />
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-semibold text-forest-900"
                >
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold text-forest-800 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-sand-dark/80 bg-cream/50 px-4 py-3.5 pr-16 text-sm text-forest-900 outline-none transition placeholder:text-forest-800/40 focus:border-forest-800 focus:bg-white focus:ring-2 focus:ring-forest-800/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-4 text-xs font-semibold text-forest-800 hover:text-forest-900"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2">
              <input
                id="remember"
                name="remember"
                type="checkbox"
                checked={form.remember}
                onChange={handleChange}
                className="h-4 w-4 accent-forest-800"
              />

              <label
                htmlFor="remember"
                className="text-sm text-forest-800/75"
              >
                Remember me
              </label>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-solar px-5 py-3.5 text-sm font-bold text-forest-950 shadow-sm transition hover:bg-solar-hover hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Signing in..." : "Sign in"}
              {!submitting && <span aria-hidden="true">→</span>}
            </button>

          </form>

          {/* Registration link */}
          <p className="mt-8 text-center text-sm text-forest-800/70">
            New to Power Soko?{" "}
            <Link
              to="/register"
              className="font-bold text-forest-900 hover:underline"
            >
              Create an account
            </Link>
          </p>

          <div className="mt-8 border-t border-sand-dark/40 pt-5 text-center">
            <p className="text-xs text-forest-800/55">
              Power Soko · Connecting communities through shared energy.
            </p>
          </div>
        </div>

        {/* Community Grid */}
        <CommunityGridCard />

      </div>
    </section>
  );
}
