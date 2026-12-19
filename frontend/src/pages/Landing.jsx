import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-slate-900">
        Peer-to-peer energy trading, powered by IoT.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-600">
        Power Soko connects households that generate surplus electricity with
        households that need it, through a shared DC microgrid, real-time
        sensor monitoring, and a digital token marketplace.
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          to="/register"
          className="rounded-md bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
        >
          Get started
        </Link>
        <Link
          to="/login"
          className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Log in
        </Link>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        <Feature
          title="Monitor"
          body="ESP32 + INA219 sensors track generation and consumption in real time."
        />
        <Feature
          title="Trade"
          body="List surplus energy on the marketplace and purchase from nearby producers with tokens."
        />
        <Feature
          title="Deliver"
          body="MOSFET-controlled distribution authorises and confirms every transaction."
        />
      </div>
    </div>
  );
}

function Feature({ title, body }) {
  return (
    <div className="rounded-lg border border-slate-200 p-6">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <p className="mt-2 text-sm text-slate-600">{body}</p>
    </div>
  );
}
