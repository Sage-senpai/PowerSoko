import { useEffect, useState } from "react";
import api from "../lib/api";

export default function Devices() {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/iot/devices/")
      .then((res) => setDevices(res.data))
      .catch(() => setError("Could not load connected meters yet."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Header */}
      <section className="bg-forest-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-solar uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-solar" />
            <span>Hardware Telemetry</span>
          </div>
          <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            IoT Devices &amp; Meters
          </h1>
          <p className="mt-2 text-sm text-white/75">
            ESP32 + INA219 sensor nodes reporting generation, load, and MOSFET
            switching status for this household.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        {error && (
          <div className="mb-6 rounded-xl border border-amber-300/70 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            {error}
          </div>
        )}

        <div className="overflow-hidden rounded-2xl border border-sand-dark/60 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-sand-dark/60 bg-sand/60 text-xs font-semibold tracking-wider text-forest-900 uppercase">
                <tr>
                  <th className="px-6 py-3.5">Device</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5">Last Reading</th>
                  <th className="px-6 py-3.5">Last Seen</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-dark/40">
                {devices.map((d) => {
                  const isOnline =
                    String(d.status).toLowerCase() === "online" ||
                    String(d.status).toLowerCase() === "active";

                  return (
                    <tr key={d.id} className="hover:bg-cream/60">
                      <td className="px-6 py-4 font-semibold text-forest-900">
                        {d.name}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                            isOnline
                              ? "bg-emerald-100 text-emerald-900"
                              : "bg-amber-100 text-amber-900"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isOnline ? "bg-emerald-600" : "bg-amber-600"
                            }`}
                          />
                          {d.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-mono font-medium text-forest-900">
                        {d.last_reading_w} W
                      </td>
                      <td className="px-6 py-4 text-forest-800/75">
                        {d.last_seen || "—"}
                      </td>
                    </tr>
                  );
                })}

                {!loading && devices.length === 0 && !error && (
                  <tr>
                    <td
                      className="px-6 py-10 text-center text-sm text-forest-800/70"
                      colSpan={4}
                    >
                      No ESP32 meters registered for this household yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}