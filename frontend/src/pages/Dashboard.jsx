import { useEffect, useState } from "react";
import api from "../lib/api";

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/energy/summary/")
      .then((res) => setSummary(res.data))
      .catch(() => setError("Could not load energy summary yet."));
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-2xl font-semibold text-slate-900">Household Dashboard</h1>
      <p className="mt-1 text-sm text-slate-600">
        Live snapshot of your generation, consumption and available surplus.
      </p>

      {error && <p className="mt-6 text-sm text-slate-500">{error}</p>}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Generated (Wh)" value={summary?.generated_wh ?? "—"} />
        <Stat label="Consumed (Wh)" value={summary?.consumed_wh ?? "—"} />
        <Stat label="Surplus available (Wh)" value={summary?.surplus_wh ?? "—"} />
        <Stat label="Token balance" value={summary?.token_balance ?? "—"} />
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-lg border border-slate-200 p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
    </div>
  );
}
