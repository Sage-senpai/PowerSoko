import { useEffect, useState } from "react";
import api from "../lib/api";

export default function Marketplace() {
  const [listings, setListings] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/marketplace/listings/")
      .then((res) => setListings(res.data))
      .catch(() => setError("Could not load marketplace listings yet."));
  }, []);

  async function purchase(id) {
    try {
      await api.post(`/marketplace/listings/${id}/purchase/`);
      setListings((prev) => prev.filter((l) => l.id !== id));
    } catch {
      setError("Purchase failed.");
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-2xl font-semibold text-slate-900">Energy Marketplace</h1>
      <p className="mt-1 text-sm text-slate-600">
        Available surplus energy offered by nearby households.
      </p>

      {error && <p className="mt-6 text-sm text-slate-500">{error}</p>}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {listings.map((listing) => (
          <div key={listing.id} className="rounded-lg border border-slate-200 p-5">
            <p className="font-medium text-slate-900">{listing.household_name}</p>
            <p className="mt-1 text-sm text-slate-600">{listing.energy_wh} Wh available</p>
            <p className="mt-1 text-sm text-slate-600">{listing.price_tokens} tokens</p>
            <button
              onClick={() => purchase(listing.id)}
              className="mt-4 w-full rounded-md bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Purchase
            </button>
          </div>
        ))}
        {listings.length === 0 && !error && (
          <p className="text-sm text-slate-500">No listings yet.</p>
        )}
      </div>
    </div>
  );
}
