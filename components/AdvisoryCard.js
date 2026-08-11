"use client";

import { getTranslator } from "@/lib/i18n";
import SpeakButton from "./SpeakButton";

const SEVERITY_CLASS = {
  low: "badge-low",
  medium: "badge-medium",
  high: "badge-high",
};

/**
 * AdvisoryCard — renders the crop diagnosis and spray-timing note.
 *
 * @param {{
 *   language: "en"|"te",
 *   diagnosis: import("@/lib/diagnosis").DiagnosisResult,
 *   sprayRisk: "safe"|"warn"|"alert"|null,
 * }} props
 */
export default function AdvisoryCard({ language, diagnosis, sprayRisk }) {
  const t = getTranslator(language);

  if (!diagnosis) return null;

  const severityLabel = {
    low: t("severityLow"),
    medium: t("severityMedium"),
    high: t("severityHigh"),
  }[diagnosis.severity] ?? diagnosis.severity;

  /* Build speak text for TTS */
  const speakText = [
    `${t("advisoryCrop")}: ${diagnosis.crop}.`,
    `${t("advisoryCondition")}: ${diagnosis.condition}.`,
    `${t("advisorySeverity")}: ${severityLabel}.`,
    `${t("advisoryTreatment")}: ${diagnosis.treatment}.`,
    diagnosis.notes ? `${t("advisoryNotes")}: ${diagnosis.notes}.` : "",
    sprayRisk === "safe"
      ? t("advisorySpraySafe")
      : sprayRisk === "warn"
      ? t("advisorySprayWarn")
      : sprayRisk === "alert"
      ? t("advisorySprayAlert")
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  /* Spray timing banner colours */
  const sprayBanner = {
    safe: { text: t("advisorySpraySafe"), cls: "bg-green-50 text-green-800 border-green-200" },
    warn: { text: t("advisorySprayWarn"), cls: "bg-yellow-50 text-yellow-800 border-yellow-200" },
    alert: { text: t("advisorySprayAlert"), cls: "bg-red-50 text-red-800 border-red-200" },
  }[sprayRisk];

  return (
    <div className="card animate-fadein">
      {/* Heading row */}
      <div className="mb-4 flex items-start justify-between gap-3">
        <h2 className="card-title mb-0">{t("advisoryTitle")}</h2>
        <SpeakButton text={speakText} language={language} />
      </div>

      {/* Crop + condition */}
      <div className="mb-4 rounded-xl bg-canvas p-4">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">
            {t("advisoryCrop")}
          </span>
          <span className="text-sm font-semibold text-gray-800">{diagnosis.crop}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">
            {t("advisoryCondition")}
          </span>
          <span className="text-sm text-gray-700">{diagnosis.condition}</span>
        </div>
      </div>

      {/* Confidence + severity */}
      <div className="mb-4 flex flex-wrap gap-4">
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
            {t("advisoryConfidence")}
          </p>
          <div className="flex items-center gap-2">
            <div className="h-2 w-32 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-2 rounded-full bg-forest transition-all"
                style={{ width: `${Math.round(diagnosis.confidence * 100)}%` }}
              />
            </div>
            <span className="text-xs font-medium text-gray-600">
              {Math.round(diagnosis.confidence * 100)}%
            </span>
          </div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
            {t("advisorySeverity")}
          </p>
          <span className={SEVERITY_CLASS[diagnosis.severity] ?? "badge-medium"}>
            {severityLabel}
          </span>
        </div>
      </div>

      {/* Treatment */}
      <div className="mb-4">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
          {t("advisoryTreatment")}
        </p>
        <p className="text-sm leading-relaxed text-gray-700">{diagnosis.treatment}</p>
      </div>

      {/* Notes */}
      {diagnosis.notes && (
        <div className="mb-4">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
            {t("advisoryNotes")}
          </p>
          <p className="text-sm leading-relaxed text-gray-600">{diagnosis.notes}</p>
        </div>
      )}

      {/* Spray timing banner */}
      {sprayBanner && (
        <div className={`mt-2 rounded-xl border px-4 py-3 text-sm font-medium ${sprayBanner.cls}`}>
          {sprayBanner.text}
        </div>
      )}
    </div>
  );
}
