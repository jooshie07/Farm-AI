"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { getTranslator } from "@/lib/i18n";

// Load the map only on the client — Leaflet crashes on SSR
const LeafletMap = dynamic(() => import("./LeafletMap"), { ssr: false });

/**
 * NearbyHelpMap — fetches /api/nearby, shows list + Leaflet map.
 *
 * @param {{ language: "en"|"te", location: { latitude: number, longitude: number, label: string }|null }} props
 */
export default function NearbyHelpMap({ language, location }) {
  const t = getTranslator(language);
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!location) return;

    const controller = new AbortController();
    setLoading(true);
    setError("");
    setPlaces([]);

    fetch(
      `/api/nearby?lat=${location.latitude}&lon=${location.longitude}`,
      { signal: controller.signal }
    )
      .then((r) => r.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setPlaces(data.places ?? []);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(t("error"));
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [location?.latitude, location?.longitude]);

  if (!location) {
    return (
      <div className="card animate-fadein">
        <h2 className="card-title">{t("nearbyTitle")}</h2>
        <div className="flex h-48 flex-col items-center justify-center rounded-xl bg-canvas p-6 text-center">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="mb-2 h-8 w-8 text-gray-400"
            aria-hidden="true"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
            <circle cx="12" cy="9" r="2.5" />
          </svg>
          <p className="text-xs text-gray-500">{t("locationSearchPlaceholder")}</p>
        </div>
      </div>
    );
  }

  const mapCenter = [location.latitude, location.longitude];
  const markers = places.map((p) => ({ lat: p.lat, lon: p.lon, name: p.name, type: p.type }));

  return (
    <div className="card animate-fadein">
      <h2 className="card-title">{t("nearbyTitle")}</h2>

      {/* Map */}
      <div className="mb-4 overflow-hidden rounded-xl border border-gray-100 shadow-sm">
        <LeafletMap center={mapCenter} markers={markers} zoom={13} />
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="spinner" />
          {t("nearbyLoading")}
        </div>
      )}

      {/* Error */}
      {error && <p className="text-sm text-alert">{error}</p>}

      {/* No results */}
      {!loading && !error && places.length === 0 && (
        <p className="text-sm italic text-gray-500">{t("nearbyNone")}</p>
      )}

      {/* Results list */}
      {places.length > 0 && (
        <ul className="space-y-2">
          {places.map((p) => (
            <li
              key={p.id}
              className="flex items-start justify-between gap-3 rounded-xl bg-canvas px-4 py-3"
            >
              <div>
                <p className="text-sm font-medium text-gray-800">{p.name}</p>
                <p className="text-xs text-gray-500">
                  {p.type === "shop" ? t("nearbyShop") : t("nearbyOffice")}
                </p>
              </div>
              <span className="flex-shrink-0 rounded-full bg-pill-bg px-2 py-0.5 text-xs font-medium text-forest">
                {p.distanceKm.toFixed(1)} {t("nearbyKm")}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
