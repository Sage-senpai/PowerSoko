import { useEffect, useState } from "react";
import api from "../lib/api";

export default function Wallet() {
  const [wallet, setWallet] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/wallet/")
      .then((res) => setWallet(res.data))
      .catch(() => setError("Could not load wallet yet."));
    api
      .get("/wallet/transactions/")
      .then((res) => setTransactions(res.data))
      .catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-2xl font-semibold text-slate-900">Token Wallet</h1>

      <div className="mt-6 rounded-lg border border-slate-200 p-5">
        <p className="text-sm text-slate-500">Balance</p>
        <p className="mt-2 text-3xl font-semibold text-slate-900">
          {wallet?.balance ?? "—"} tokens
        </p>
      </div>

      {error && <p className="mt-6 text-sm text-slate-500">{error}</p>}

      <h2 className="mt-8 text-lg font-semibold text-slate-900">Transaction history</h2>
      <div className="mt-3 divide-y divide-slate-200 rounded-lg border border-slate-200">
        {transactions.map((tx) => (
          <div key={tx.id} className="flex justify-between px-4 py-3 text-sm">
            <span className="text-slate-700">{tx.description}</span>
            <span className={tx.amount < 0 ? "text-red-600" : "text-emerald-700"}>
              {tx.amount > 0 ? "+" : ""}
              {tx.amount} tokens
            </span>
          </div>
        ))}
        {transactions.length === 0 && (
          <p className="px-4 py-3 text-sm text-slate-500">No transactions yet.</p>
        )}
      </div>
    </div>
  );
}
