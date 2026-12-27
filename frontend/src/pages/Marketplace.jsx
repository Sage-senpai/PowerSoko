import { useEffect, useState } from "react";
import api from "../lib/api";

export default function Marketplace() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [form, setForm] = useState({ energy_wh: "", price_tokens: "" });
  const [submitting, setSubmitting] = useState(false);
  const [purchasingId, setPurchasingId] = useState(null);

  function loadListings() {
    setLoading(true);
    api
      .get("/marketplace/listings/")
      .then((res) => setListings(res.data))
      .catch(() => setError("Could not load marketplace listings yet."))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadListings();
  }, []);

  async function handleCreateListing(e) {
    e.preventDefault();
    setError("");
    setNotice("");
    setSubmitting(true);
    try {
      await api.post("/marketplace/listings/", {
        energy_wh: form.energy_wh,
        price_tokens: form.price_tokens,
      });
      setForm({ energy_wh: "", price_tokens: "" });
      setNotice("Your surplus energy is now listed on the marketplace.");
      loadListings();
    } catch (err) {
      const data = err.response?.data;
      const firstMsg =
        data?.detail || (data && typeof data === "object" ? Object.values(data).flat()[0] : null);
      setError(firstMsg || "Could not create your listing.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handlePurchase(id) {
    setError("");
    setNotice("");
    setPurchasingId(id);
    try {
      await api.post(`/marketplace/listings/${id}/purchase/`);
      setListings((prev) => prev.filter((l) => l.id !== id));
      setNotice("Purchase authorised. Your branch will be live once delivery is confirmed.");
    } catch (err) {
      const data = err.response?.data;
      const firstMsg =
        data?.detail || (data && typeof data === "object" ? Object.values(data).flat()[0] : null);
      setError(firstMsg || "Purchase failed.");
    } finally {
      setPurchasingId(null);
    }
  }

  return (
    <div>
      {/* Header */}
      <section className="bg-forest-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-solar uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-solar" />
            <span>Neighbourhood Exchange</span>
          </div>
          <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Energy Marketplace
          </h1>
          <p className="mt-2 text-sm text-white/75">
            Surplus solar energy offered by nearby households, ready to buy with
            tokens.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        {error && (
          <div className="mb-6 rounded-xl border border-red-300/70 bg-red-50 px-4 py-3 text-sm text-red-900">
            {error}
          </div>
        )}
        {notice && (
          <div className="mb-6 rounded-xl border border-emerald-300/70 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            {notice}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-12">
          {/* List surplus form */}
          <div className="rounded-2xl border border-sand-dark/60 bg-white p-7 shadow-sm lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-forest-800/70 uppercase">
              Sell your surplus
            </p>
            <h2 className="mt-1 text-lg font-bold text-forest-900">
              List surplus energy
            </h2>
            <form onSubmit={handleCreateListing} className="mt-5 space-y-4">
              <label className="block">
                <span className="text-sm font-semibold text-forest-900">
                  Energy available (Wh)
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.001"
                  required
                  value={form.energy_wh}
                  onChange={(e) => setForm({ ...form, energy_wh: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-sand-dark/80 bg-cream/70 px-4 py-2.5 text-sm text-forest-900 focus:border-forest-800 focus:bg-white focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-forest-900">
                  Price (tokens)
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  value={form.price_tokens}
                  onChange={(e) => setForm({ ...form, price_tokens: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-sand-dark/80 bg-cream/70 px-4 py-2.5 text-sm text-forest-900 focus:border-forest-800 focus:bg-white focus:outline-none"
                />
              </label>
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-solar px-4 py-2.5 text-sm font-semibold text-forest-950 transition hover:bg-solar-hover disabled:opacity-60"
              >
                {submitting ? "Listing..." : "List on marketplace"}
              </button>
            </form>
          </div>

          {/* Available listings */}
          <div className="lg:col-span-8">
            <h2 className="text-lg font-bold text-forest-900">
              Available offers
            </h2>

            {loading ? (
              <p className="mt-4 text-sm text-forest-800/70">Loading listings...</p>
            ) : listings.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-sand-dark/60 bg-white p-8 text-center text-sm text-forest-800/70 shadow-sm">
                No surplus energy listed right now. Check back soon.
              </div>
            ) : (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {listings.map((listing) => (
                  <div
                    key={listing.id}
                    className="rounded-2xl border border-sand-dark/60 bg-white p-6 shadow-sm"
                  >
                    <p className="text-xs font-semibold tracking-[0.12em] text-forest-800/60 uppercase">
                      {listing.household_name || "A neighbour"}
                    </p>
                    <p className="mt-2 text-2xl font-bold text-forest-900">
                      {listing.energy_wh} Wh
                    </p>
                    <p className="mt-1 text-sm text-forest-800/75">
                      {listing.price_tokens} tokens
                    </p>
                    <button
                      onClick={() => handlePurchase(listing.id)}
                      disabled={purchasingId === listing.id}
                      className="mt-4 w-full rounded-lg bg-forest-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-forest-800 disabled:opacity-60"
                    >
                      {purchasingId === listing.id ? "Purchasing..." : "Purchase"}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
