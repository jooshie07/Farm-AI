"use client";

import { getTranslator } from "@/lib/i18n";

/* WMO weather interpretation codes → emoji */
function weatherEmoji(code) {
  if (code == null) return "🌤️";
  if (code === 0) return "☀️";
  if (code <= 3) return "⛅";
  if (code <= 49) return "🌫️";
  if (code <= 67) return "🌧️";
  if (code <= 77) return "🌨️";
  if (code <= 82) return "🌦️";
  if (code <= 99) return "⛈️";
  return "🌤️";
}

/**
 * DayColumn — renders forecast for one day.
 */
function DayColumn({ label, day, t }) {
  if (!day) return null;
  const rain = day.rainChance ?? 0;
  const rainNote =
    rain >= 80
      ? t("forecastRainNote80")
      : rain >= 60
      ? t("forecastRainNote60")
      : t("forecastRainNoteLow");

  return (
    <div className="flex flex-1 flex-col gap-2 rounded-xl bg-canvas p-4">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">{label}</p>
      <div className="flex items-center gap-2">
        <span className="text-3xl" aria-label="weather icon">{weatherEmoji(day.weathercode)}</span>
        <div>
          <p className="text-sm font-semibold text-gray-800">
            {day.tempMax != null ? `${Math.round(day.tempMax)}°C` : "—"}
            <span className="font-normal text-gray-400">
              {" "}/ {day.tempMin != null ? `${Math.round(day.tempMin)}°C` : "—"}
            </span>
          </p>
          <p className="text-xs text-gray-500">
            {t("forecastRainChance")}: <strong>{rain}%</strong>
          </p>
        </div>
      </div>
      <p className="text-xs leading-snug text-gray-500">{rainNote}</p>
    </div>
  );
}

/**
 * TwoDayForecast — shows tomorrow and day-after forecast blocks.
 *
 * @param {{ language: "en"|"te", summary: object|null }} props
 */
export default function TwoDayForecast({ language, summary }) {
  const t = getTranslator(language);

  if (!summary) return null;

  return (
    <div className="card animate-fadein">
      <h2 className="card-title">{t("forecastTitle")}</h2>
      <div className="flex gap-3">
        <DayColumn label={t("forecastTomorrow")} day={summary.tomorrow} t={t} />
        <DayColumn label={t("forecastDayAfter")} day={summary.dayAfter} t={t} />
      </div>
    </div>
  );
}
