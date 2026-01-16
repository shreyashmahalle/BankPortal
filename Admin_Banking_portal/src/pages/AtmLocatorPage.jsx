// src/pages/AtmLocatorPage.jsx
import { useMemo, useState } from "react";
import PortalShell from "../components/PortalShell";
import PortalHeaderAuth from "../components/PortalHeaderAuth";

function haversineKm(a, b) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const x =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  return R * c;
}

export default function AtmLocatorPage({ user, onLogout }) {
  const atms = useMemo(
    () => [
      {
        name: "NovaTrust ATM • Baner",
        address: "Baner Road, Pune, Maharashtra",
        lat: 18.5590,
        lng: 73.7890,
        hours: "24x7",
      },
      {
        name: "NovaTrust ATM • Aundh",
        address: "Aundh, Pune, Maharashtra",
        lat: 18.5606,
        lng: 73.8077,
        hours: "24x7",
      },
      {
        name: "NovaTrust ATM • Hinjawadi",
        address: "Phase 1, Hinjawadi, Pune, Maharashtra",
        lat: 18.5913,
        lng: 73.7389,
        hours: "24x7",
      },
      {
        name: "NovaTrust ATM • Shivajinagar",
        address: "Shivajinagar, Pune, Maharashtra",
        lat: 18.5308,
        lng: 73.8475,
        hours: "24x7",
      },
      {
        name: "NovaTrust ATM • Nagpur",
        address: "Sitabuldi, Nagpur, Maharashtra",
        lat: 21.1458,
        lng: 79.0882,
        hours: "24x7",
      },
    ],
    []
  );

  const [status, setStatus] = useState("");
  const [pos, setPos] = useState(null); // {lat,lng}
  const [sorted, setSorted] = useState([]);

  const locate = () => {
    setStatus("");
    if (!navigator.geolocation) {
      setStatus("Geolocation not supported in this browser.");
      return;
    }
    setStatus("Detecting your location…");

    navigator.geolocation.getCurrentPosition(
      (p) => {
        const current = { lat: p.coords.latitude, lng: p.coords.longitude };
        setPos(current);

        const ranked = atms
          .map((a) => ({
            ...a,
            distanceKm: haversineKm(current, { lat: a.lat, lng: a.lng }),
          }))
          .sort((x, y) => x.distanceKm - y.distanceKm);

        setSorted(ranked);
        setStatus("Nearest ATMs updated.");
      },
      (err) => {
        setStatus(
          err.code === 1
            ? "Location permission denied. Please allow location to find nearest ATMs."
            : "Unable to fetch location. Try again."
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const list = sorted.length ? sorted : atms;

  return (
    <PortalShell
      header={<PortalHeaderAuth user={user} onLogout={onLogout} />}
      breadcrumb="Home / Digital Banking / Online Services / ATM Near You"
      title="ATM & Branch locator"
      subtitle="Find NovaTrust ATMs near your location. Allow location access to see nearest results."
      bullets={["Uses your device location", "Shows nearest ATMs", "Safe & secure"]}
    >
      <div className="px-6 sm:px-8 py-6 bg-gradient-to-r from-indigo-700 to-sky-600 text-white">
        <div className="text-sm font-semibold">ATM Near You</div>
        <div className="text-white/85 text-xs mt-1">
          Location-based results (no external map required)
        </div>
      </div>

      <div className="px-6 sm:px-8 py-6 space-y-4">
        <button
          type="button"
          onClick={locate}
          className="w-full rounded-xl bg-slate-900 text-white font-semibold py-3 hover:bg-slate-800 transition"
        >
          Use my current location
        </button>

        {status ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
            {status}
          </div>
        ) : null}

        {pos ? (
          <div className="text-xs text-slate-600">
            Your location: {pos.lat.toFixed(4)}, {pos.lng.toFixed(4)}
          </div>
        ) : null}

        <div className="space-y-3">
          {list.map((a) => (
            <div key={a.name} className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-semibold text-slate-900">{a.name}</div>
                  <div className="text-sm text-slate-600 mt-1">{a.address}</div>
                  <div className="text-xs text-slate-500 mt-2">Hours: {a.hours}</div>
                </div>
                {"distanceKm" in a ? (
                  <div className="shrink-0 text-right">
                    <div className="text-xs text-slate-500">Distance</div>
                    <div className="text-sm font-semibold text-slate-900">
                      {a.distanceKm.toFixed(1)} km
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        <div className="text-[11px] text-slate-500 pt-1">
          Note: ATM list is demo data for UI/feature demonstration. In a real app, this would be fetched from an API.
        </div>
      </div>
    </PortalShell>
  );
}
