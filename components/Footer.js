"use client";

import { getTranslator } from "@/lib/i18n";

export default function Footer({ language }) {
  const t = getTranslator(language);

  return (
    <footer className="mt-12 border-t border-forest/10 bg-white/60 py-8">
      <div className="mx-auto max-w-3xl px-4 text-center">
        {/* Hackathon credit */}
        <p className="text-xs font-medium text-forest">{t("footerHackathon")}</p>

        {/* Attribution */}
        <p className="mt-1 text-xs text-gray-400">{t("footerAttribution")}</p>

        {/* Disclaimer */}
        <p className="mt-3 text-xs italic text-gray-400">{t("footerDisclaimer")}</p>

        {/* Links row */}
        <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-gray-400">
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="leaf-link"
          >
            Open-Meteo
          </a>
          <a
            href="https://www.openstreetmap.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="leaf-link"
          >
            OpenStreetMap
          </a>
          <a
            href="https://overpass-api.de/"
            target="_blank"
            rel="noopener noreferrer"
            className="leaf-link"
          >
            Overpass API
          </a>
        </div>
      </div>
    </footer>
  );
}
