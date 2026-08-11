"use client";

import { useState } from "react";
import { getTranslator } from "@/lib/i18n";

/**
 * LocationCard — geolocation or manual place search.
 * Calls onLocationSet({ latitude, longitude, label }) when location is confirmed.
 *
 * @param {{ language: "en"|"te", onLocationSet: Function, locationState: object|null }} props
 */
export default function LocationCard({ language, onLocationSet, locationState }) {
  const t = getTranslator(language);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [error, setError] = useState("");

  /* ── GPS ───────────────────────────────────────────────── */
  const handleUseGPS = () => {
    if (!navigator.geolocation) {
      setError(t("locationError"));
      return;
    }
    setError("");
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        // Reverse-geocode to get a human label
        try {
          const res = await fetch(
            `/api/geocode?q=${latitude},${longitude}`
          );
          const data = await res.json();
          const label =
            data.results?.[0]?.label ??
            `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
          onLocationSet({ latitude, longitude, label });
        } catch {
          onLocationSet({
            latitude,
            longitude,
            label: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
          });
        }
        setGpsLoading(false);
      },
      () => {
        setError(t("locationError"));
        setGpsLoading(false);
      },
      { timeout: 10000 }
    );
  };

  /* ── Search ─────────────────────────────────────────────── */
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setError("");
    setResults([]);
    setSearchLoading(true);

    try {
      const res = await fetch(`/api/geocode?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (data.results?.length) {
        setResults(data.results);
      } else {
        setError(t("locationNotFound"));
      }
    } catch {
      setError(t("locationError"));
    }
    setSearchLoading(false);
  };

  const selectResult = (place) => {
    onLocationSet({
      latitude: place.latitude,
      longitude: place.longitude,
      label: place.label,
    });
    setResults([]);
    setQuery("");
  };

  return (
    <div className="card animate-fadein">
      <h2 className="card-title">{t("locationTitle")}</h2>

      {/* GPS button */}
      <button
        id="use-gps-btn"
        onClick={handleUseGPS}
        disabled={gpsLoading}
        className="btn-ghost mb-3 flex w-full items-center justify-center gap-2"
      >
        {gpsLoading ? (
          <>
            <span className="spinner" />
            {t("locationDetecting")}
          </>
        ) : (
          <>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
            </svg>
            {t("locationUseGPS")}
          </>
        )}
      </button>

      {/* Divider */}
      <div className="mb-3 flex items-center gap-2">
        <div className="flex-1 border-t border-gray-200" />
        <span className="text-xs text-gray-400">or</span>
        <div className="flex-1 border-t border-gray-200" />
      </div>

      {/* Search form */}
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          id="location-search-input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("locationSearchPlaceholder")}
          className="input-field flex-1"
        />
        <button
          id="location-search-btn"
          type="submit"
          disabled={searchLoading || !query.trim()}
          className="btn-primary px-4 py-2"
        >
          {searchLoading ? <span className="spinner h-4 w-4" /> : t("locationSearchBtn")}
        </button>
      </form>

      {/* Search results dropdown */}
      {results.length > 0 && (
        <ul className="mt-2 divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white shadow-lg">
          {results.map((r, i) => (
            <li key={i}>
              <button
                onClick={() => selectResult(r)}
                className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-canvas"
              >
                {r.label}
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Error */}
      {error && <p className="mt-2 text-xs text-alert">{error}</p>}

      {/* Confirmed location */}
      {locationState && (
        <div className="mt-3 flex items-start gap-2 rounded-xl bg-canvas p-3">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="mt-0.5 h-4 w-4 flex-shrink-0 text-forest"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-2.003 3.5-4.697 3.5-8.327a8.25 8.25 0 00-16.5 0c0 3.63 1.556 6.324 3.5 8.327a19.58 19.58 0 002.683 2.282 16.975 16.975 0 001.144.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
              clipRule="evenodd"
            />
          </svg>
          <p className="text-xs leading-relaxed text-gray-600 line-clamp-2">
            {locationState.label}
          </p>
        </div>
      )}
    </div>
  );
}
