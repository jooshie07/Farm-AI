"use client";

import { useState } from "react";
import { getTranslator } from "@/lib/i18n";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LeafUploadCard from "@/components/LeafUploadCard";
import LocationCard from "@/components/LocationCard";
import AdvisoryCard from "@/components/AdvisoryCard";
import TwoDayForecast from "@/components/TwoDayForecast";
import NearbyHelpMap from "@/components/NearbyHelpMap";
import EmergencyContacts from "@/components/EmergencyContacts";

export default function Page() {
  /* ── Global state ─────────────────────────────────────── */
  const [language, setLanguage] = useState("en");
  const [imageState, setImageState] = useState(null);   // { file, base64, previewUrl }
  const [location, setLocation] = useState(null);       // { latitude, longitude, label }
  const [diagnosis, setDiagnosis] = useState(null);     // DiagnosisResult
  const [forecast, setForecast] = useState(null);       // { summary, current }
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");

  const t = getTranslator(language);

  /* ── Analyze handler ──────────────────────────────────── */
  const handleAnalyze = async () => {
    if (!imageState || !location) return;

    setAnalyzing(true);
    setError("");
    setDiagnosis(null);
    setForecast(null);

    try {
      // Run weather fetch and diagnosis in parallel
      const [weatherRes, diagnosisRes] = await Promise.all([
        fetch(`/api/weather?lat=${location.latitude}&lon=${location.longitude}`),
        fetch("/api/diagnose", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageBase64: imageState.base64 }),
        }),
      ]);

      if (!weatherRes.ok) {
        const d = await weatherRes.json();
        throw new Error(d.error ?? "Weather fetch failed");
      }
      if (!diagnosisRes.ok) {
        const d = await diagnosisRes.json();
        throw new Error(d.error ?? "Diagnosis failed");
      }

      const [weatherData, diagnosisData] = await Promise.all([
        weatherRes.json(),
        diagnosisRes.json(),
      ]);

      setForecast(weatherData);
      setDiagnosis(diagnosisData.diagnosis);
    } catch (err) {
      setError(err.message || t("error"));
    } finally {
      setAnalyzing(false);
    }
  };

  const canAnalyze = !!imageState && !!location && !analyzing;

  return (
    <>
      <Header language={language} onLanguageChange={setLanguage} />

      <main className="mx-auto max-w-3xl px-4 py-8">
        {/* ── Hero blurb (mobile) ───────────────────────── */}
        <p className="mb-6 text-center text-sm text-gray-500 sm:hidden">
          {t("tagline")}
        </p>

        {/* ── Input cards: 1-col mobile, 2-col sm ──────── */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <LeafUploadCard
            language={language}
            onImageReady={setImageState}
            imageState={imageState}
          />
          <LocationCard
            language={language}
            onLocationSet={setLocation}
            locationState={location}
          />
        </div>

        {/* ── Analyze button ────────────────────────────── */}
        <div className="mt-6 flex flex-col items-center gap-2">
          <button
            id="analyze-btn"
            onClick={handleAnalyze}
            disabled={!canAnalyze}
            className="btn-primary w-full max-w-xs"
          >
            {analyzing ? (
              <span className="flex items-center justify-center gap-2">
                <span className="spinner" />
                {t("analyzingBtn")}
              </span>
            ) : (
              t("analyzeBtn")
            )}
          </button>
          {!canAnalyze && !analyzing && (
            <p className="text-xs text-gray-400">{t("analyzeHint")}</p>
          )}
        </div>

        {/* ── Error banner ──────────────────────────────── */}
        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
            <button
              onClick={handleAnalyze}
              className="ml-3 underline underline-offset-2"
            >
              {t("retry")}
            </button>
          </div>
        )}

        {/* ── Results: advisory + forecast ─────────────── */}
        {(diagnosis || forecast?.summary) && (
          <div className="mt-6 grid grid-cols-1 gap-4">
            <AdvisoryCard
              language={language}
              diagnosis={diagnosis}
              sprayRisk={forecast?.summary?.sprayRisk ?? null}
            />
            <TwoDayForecast
              language={language}
              summary={forecast?.summary ?? null}
            />
          </div>
        )}

        {/* ── Bottom section: map + emergency (2-col sm) ─ */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <NearbyHelpMap language={language} location={location} />
          <EmergencyContacts language={language} />
        </div>
      </main>

      <Footer language={language} />
    </>
  );
}
