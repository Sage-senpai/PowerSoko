import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div>
          <Link to="/" className="text-lg font-bold tracking-tight text-white">
            Power Soko
          </Link>
          <p className="mt-2 text-sm text-white/75">
            Sharing Energy. Empowering Communities. Lighting Futures.
          </p>

          <nav className="mt-5 flex flex-wrap gap-6 text-sm font-medium text-solar">
            <Link to="/how-it-works" className="transition hover:underline">
              How it works
            </Link>
            <Link to="/about" className="transition hover:underline">
              About us
            </Link>
            <Link to="/login" className="transition hover:underline">
              Sign in
            </Link>
            <Link to="/register" className="transition hover:underline">
              Register
            </Link>
          </nav>
        </div>

        <div className="mt-8 border-t border-white/15 pt-6 text-xs text-white/60">
          © 2026 Power Soko · Kenya
        </div>
      </div>
    </footer>
  );
}