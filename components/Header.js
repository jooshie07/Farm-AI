"use client";

import { getTranslator } from "@/lib/i18n";
import LanguageToggle from "./LanguageToggle";

/**
 * Header — app brand, tagline, and language toggle.
 * @param {{ language: "en"|"te", onLanguageChange: (lang: string) => void }} props
 */
export default function Header({ language, onLanguageChange }) {
  const t = getTranslator(language);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-forest/10 bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          {/* Leaf icon SVG */}
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest shadow-sm">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
          </div>
          <div>
            <h1 className="text-sm font-bold leading-tight text-forest sm:text-base">
              {t("appName")}
            </h1>
            <p className="hidden text-[11px] text-gray-500 sm:block">{t("tagline")}</p>
          </div>
        </div>

        {/* Language toggle */}
        <LanguageToggle language={language} onChange={onLanguageChange} />
      </div>
    </header>
  );
}
