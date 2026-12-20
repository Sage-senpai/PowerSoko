import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../lib/api";

export default function Wallet() {
  const [wallet, setWallet] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      api.get("/wallet/").then((res) => setWallet(res.data)),
      api
        .get("/wallet/transactions/")
        .then((res) => setTransactions(res.data))
        .catch(() => {}),
    ])
      .catch(() => setError("Could not load wallet details yet."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Header */}
      <section className="bg-forest-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-12 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-solar uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-solar" />
              <span>Energy Credits &amp; Ledger</span>
            </div>
            <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Token Wallet
            </h1>
            <p className="mt-2 text-sm text-white/75">
              Track your energy token balance and neighbourhood exchange history.
            </p>
          </div>

          <Link
            to="/marketplace"
            className="inline-flex items-center gap-2 rounded-lg bg-solar px-5 py-2.5 text-sm font-semibold text-forest-950 transition hover:bg-solar-hover"
          >
            <span>Use tokens on Marketplace</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        {error && (
          <div className="mb-6 rounded-xl border border-amber-300/70 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            {error}
          </div>
        )}

        {/* Balance Card */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-forest-900 p-7 text-white shadow-md md:col-span-2">
            <p className="text-xs font-semibold tracking-[0.14em] text-solar uppercase">
              Available Balance
            </p>
            <p className="mt-3 text-4xl font-bold tracking-tight text-white">
              {loading ? "—" : `${wallet?.balance ?? 0} tokens`}
            </p>
            <p className="mt-2 text-xs text-white/70">
              Earned by sharing surplus solar energy or redeemed when buying
              power from neighbours.
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-sand-dark/60 bg-white p-7 shadow-sm">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-forest-800/70 uppercase">
                Exchange Record
              </p>
              <p className="mt-3 text-2xl font-bold text-forest-900">
                {transactions.length}
              </p>
              <p className="mt-1 text-xs text-forest-800/70">
                Completed grid transactions
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-forest-900">
              <span className="h-2 w-2 rounded-full bg-solar" />
              <span>MOSFET-verified settlement</span>
            </div>
          </div>
        </div>

        {/* Transaction History */}
        <div className="mt-10">
          <h2 className="text-lg font-bold text-forest-900">
            Transaction history
          </h2>

          <div className="mt-4 overflow-hidden rounded-2xl border border-sand-dark/60 bg-white shadow-sm">
            {transactions.length === 0 ? (
              <p className="px-6 py-8 text-center text-sm text-forest-800/70">
                No transactions yet. Buy or sell energy on the marketplace to
                see activity here.
              </p>
            ) : (
              <div className="divide-y divide-sand-dark/50">
                {transactions.map((tx) => {
                  const isDebit = tx.amount < 0;
                  return (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between gap-4 px-6 py-4 text-sm"
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold ${
                            isDebit
                              ? "bg-red-50 text-red-700"
                              : "bg-sand text-forest-900"
                          }`}
                        >
                          {isDebit ? "OUT" : "IN"}
                        </div>
                        <div>
                          <p className="font-semibold text-forest-900">
                            {tx.description}
                          </p>
                          {tx.created_at && (
                            <p className="text-xs text-forest-800/60">
                              {tx.created_at}
                            </p>
                          )}
                        </div>
                      </div>

                      <span
                        className={`font-bold ${
                          isDebit ? "text-red-600" : "text-forest-800"
                        }`}
                      >
                        {tx.amount > 0 ? "+" : ""}
                        {tx.amount} tokens
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}