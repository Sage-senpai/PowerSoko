import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../lib/api";

export default function Dashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/energy/summary/")
      .then((res) => setSummary(res.data))
      .catch(() => setError("Could not load live energy summary yet."))
      .finally(() => setLoading(false));
  }, []);

  const generated = summary?.generated_wh ?? 0;
  const consumed = summary?.consumed_wh ?? 0;
  const surplus = summary?.surplus_wh ?? 0;
  const totalFlow = Math.max(generated + consumed, 1);
  const generatedPct = Math.min(100, Math.round((generated / totalFlow) * 100));

  return (
    <div>
      {/* Dark Forest Header Banner */}
      <section className="bg-forest-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-12 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-solar uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-solar" />
              <span>My Energy · Live Snapshot</span>
            </div>
            <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {user?.household_name || "Household Dashboard"}
            </h1>
            <p className="mt-2 text-sm text-white/75">
              Real-time generation, consumption, and surplus available for your
              neighbourhood grid.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/marketplace"
              className="inline-flex items-center gap-2 rounded-lg bg-solar px-4 py-2.5 text-sm font-semibold text-forest-950 transition hover:bg-solar-hover"
            >
              <span>Explore Marketplace</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              to="/devices"
              className="inline-flex items-center rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Check Meters
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-6 py-10">
        {error && (
          <div className="mb-6 rounded-xl border border-amber-300/70 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            {error}
          </div>
        )}

        {/* 4 Metric Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Generated"
            value={loading ? "—" : `${summary?.generated_wh ?? 0} Wh`}
            hint="Solar production logged"
            accent="bg-sand"
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 text-forest-900">
                <circle cx="12" cy="12" r="4" />
                <path strokeLinecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            }
          />
          <StatCard
            label="Consumed"
            value={loading ? "—" : `${summary?.consumed_wh ?? 0} Wh`}
            hint="Household usage"
            accent="bg-sand"
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 text-forest-900">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
              </svg>
            }
          />
          <StatCard
            label="Surplus Available"
            value={loading ? "—" : `${summary?.surplus_wh ?? 0} Wh`}
            hint="Ready to share on Soko"
            accent="bg-solar/25"
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 text-forest-900">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
              </svg>
            }
          />
          <StatCard
            label="Token Balance"
            value={loading ? "—" : `${summary?.token_balance ?? 0} TKN`}
            hint="Available for trades"
            accent="bg-forest-900 text-solar"
            darkIcon
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 text-solar">
                <rect x="3" y="6" width="18" height="12" rx="2" />
                <circle cx="16" cy="12" r="1.5" fill="currentColor" />
              </svg>
            }
          />
        </div>

        {/* Energy Balance & Quick Actions */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-sand-dark/60 bg-white p-7 shadow-sm lg:col-span-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-forest-800/70 uppercase">
                  Energy Balance
                </p>
                <h2 className="mt-1 text-lg font-bold text-forest-900">
                  Generation vs. Consumption
                </h2>
              </div>
              <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-forest-900">
                {surplus > 0 ? "Net Producer" : "Grid Balanced"}
              </span>
            </div>

            <div className="mt-6">
              <div className="flex justify-between text-xs font-medium text-forest-800/80">
                <span>Generated ({generated} Wh)</span>
                <span>Consumed ({consumed} Wh)</span>
              </div>
              <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-sand">
                <div
                  className="h-full rounded-full bg-forest-900 transition-all duration-500"
                  style={{ width: `${generatedPct}%` }}
                />
              </div>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-forest-800/75">
              Readings are synced from your household&apos;s ESP32 + INA219
              sensor nodes. Surplus energy can be listed directly on the local
              marketplace.
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-forest-900 p-7 text-white shadow-sm lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-solar uppercase">
                Next Steps
              </p>
              <h2 className="mt-1 text-lg font-bold text-white">
                Share surplus or top up power
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Put unused solar power to work for nearby homes or purchase
                clean energy tokens in a few clicks.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/marketplace"
                className="rounded-lg bg-solar px-4 py-2.5 text-sm font-semibold text-forest-950 transition hover:bg-solar-hover"
              >
                List or Buy Energy
              </Link>
              <Link
                to="/wallet"
                className="rounded-lg border border-white/20 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-forest-800"
              >
                View Wallet
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value, hint, icon, accent = "bg-sand" }) {
  return (
    <div className="rounded-2xl border border-sand-dark/60 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-forest-800/75">{label}</span>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${accent}`}>
          {icon}
        </div>
      </div>
      <p className="mt-4 text-2xl font-bold tracking-tight text-forest-900">
        {value}
      </p>
      <p className="mt-1 text-xs text-forest-800/65">{hint}</p>
    </div>
  );
}