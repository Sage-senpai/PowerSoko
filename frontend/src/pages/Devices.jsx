import { useEffect, useState } from "react";
import api from "../lib/api";

export default function Devices() {
  const [devices, setDevices] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/iot/devices/")
      .then((res) => setDevices(res.data))
      .catch(() => setError("Could not load devices yet."));
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-2xl font-semibold text-slate-900">IoT Devices</h1>
      <p className="mt-1 text-sm text-slate-600">
        ESP32 nodes reporting sensor readings for this household.
      </p>

      {error && <p className="mt-6 text-sm text-slate-500">{error}</p>}

      <div className="mt-6 overflow-hidden rounded-lg border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-4 py-2 font-medium">Device</th>
              <th className="px-4 py-2 font-medium">Status</th>
              <th className="px-4 py-2 font-medium">Last reading</th>
              <th className="px-4 py-2 font-medium">Last seen</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {devices.map((d) => (
              <tr key={d.id}>
                <td className="px-4 py-2">{d.name}</td>
                <td className="px-4 py-2">{d.status}</td>
                <td className="px-4 py-2">{d.last_reading_w} W</td>
                <td className="px-4 py-2">{d.last_seen}</td>
              </tr>
            ))}
            {devices.length === 0 && !error && (
              <tr>
                <td className="px-4 py-3 text-slate-500" colSpan={4}>
                  No devices registered yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
