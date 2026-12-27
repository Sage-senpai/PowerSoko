import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/logo.png";

const publicLinks = [
  { to: "/", label: "Home" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/about", label: "About Us" },
];

const appLinks = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/marketplace", label: "Marketplace" },
  { to: "/wallet", label: "Wallet" },
  { to: "/devices", label: "Devices" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isRegisterPage = location.pathname === "/register";

  return (
    <header className="sticky top-0 z-40  border-forest-800/80 bg-forest-900 text-white">
     <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-10">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 text-4xl font-medium tracking-tight"
        >
          <img src={logo} alt="Power Soko Logo" className="h-10 w- rounded-full" />
          <span>
            <span className="text-white">Power </span>
            <span className="text-solar">Soko</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <>
              <nav className="mr-4 flex items-center gap-1">
                {appLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      `rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                        isActive
                          ? "bg-forest-800 text-solar"
                          : "text-white/85 hover:bg-forest-800/60 hover:text-white"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>
              <button
                onClick={logout}
                className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white transition hover:bg-forest-800"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <nav className="flex items-center gap-1">
                {publicLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === "/"}
                    className={({ isActive }) =>
                      `rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                        isActive
                          ? "bg-forest-800 text-solar"
                          : "text-white/90 hover:bg-forest-800/50 hover:text-white"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>

              <Link
                to="/login"
                className="px-3.5 py-2 text-sm font-medium text-white/90 transition hover:text-solar"
              >
                Sign in
              </Link>

              {!isRegisterPage && (
                <Link
                  to="/register"
                  className="ml-1 rounded-lg bg-solar px-4 py-2 text-sm font-semibold text-forest-950 shadow-sm transition hover:bg-solar-hover"
                >
                  Join the network
                </Link>
              )}
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-white/80 hover:bg-forest-800 hover:text-white md:hidden"
          aria-label="Toggle navigation"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-forest-800 bg-forest-900 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {(user ? appLinks : publicLinks).map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive ? "bg-forest-800 text-solar" : "text-white/90 hover:bg-forest-800/60"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {user ? (
              <button
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="mt-2 rounded-lg border border-white/20 px-4 py-2 text-left text-sm font-medium text-white"
              >
                Log out
              </button>
            ) : (
              <div className="mt-2 flex flex-col gap-2 border-t border-forest-800 pt-3">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-white hover:bg-forest-800"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-solar px-4 py-2.5 text-center text-sm font-semibold text-forest-950"
                >
                  Join the network
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export function SolarLogoIcon({ className = "h-7 w-7" }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} stroke="currentColor" strokeWidth="1.9">
      {/* Sun rays top-left */}
      <circle cx="9" cy="9" r="3" />
      <path strokeLinecap="round" d="M9 3.5V4.8M9 13.2v1.3M3.5 9h1.3M13.2 9h1.3M5.2 5.2l.9.9M11.9 11.9l.9.9M12.8 5.2l-.9.9M6.1 11.9l-.9.9" />
      {/* Solar panel roof & house */}
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 18l7-5 8 5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 17v9h11v-9" />
      <path strokeLinecap="round" d="M19 26v-5h3v5" />
    </svg>
  );
}