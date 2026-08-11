"use client";

/**
 * LanguageToggle — lifts language state up via onChange callback.
 * @param {{ language: "en"|"te", onChange: (lang: string) => void }} props
 */
export default function LanguageToggle({ language, onChange }) {
  return (
    <div className="flex items-center gap-1 rounded-full border border-forest/20 bg-white p-1 shadow-sm">
      <button
        id="lang-toggle-en"
        onClick={() => onChange("en")}
        className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
          language === "en"
            ? "bg-forest text-white shadow"
            : "text-forest hover:bg-pill-bg"
        }`}
        aria-pressed={language === "en"}
      >
        EN
      </button>
      <button
        id="lang-toggle-te"
        onClick={() => onChange("te")}
        className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
          language === "te"
            ? "bg-forest text-white shadow"
            : "text-forest hover:bg-pill-bg"
        }`}
        aria-pressed={language === "te"}
      >
        తె
      </button>
    </div>
  );
}
