"use client";

import { getTranslator } from "@/lib/i18n";

/* ── Internal subcomponent ─────────────────────────────────────────────── */

/**
 * ContactGroup — renders a labeled section of helpline numbers.
 * @param {{ title: string, contacts: Array<{ label: string, number: string, tel: string, note?: string }> }} props
 */
function ContactGroup({ title, contacts }) {
  return (
    <div className="mb-5">
      <h3 className="group-label">{title}</h3>
      <div className="space-y-3">
        {contacts.map((c) => (
          <div key={c.tel} className="flex flex-wrap items-start gap-2">
            <span className="text-sm text-gray-700">{c.label}</span>
            <a href={c.tel} className="pill-btn flex-shrink-0">
              {c.number}
            </a>
            {c.note && (
              <span className="w-full text-xs text-gray-400">{c.note}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Main component ────────────────────────────────────────────────────── */

/**
 * EmergencyContacts — grouped helplines (National, Telangana, Andhra Pradesh)
 * and official agriculture links, fully bilingual.
 *
 * @param {{ language: "en"|"te" }} props
 */
export default function EmergencyContacts({ language }) {
  const t = getTranslator(language);

  const nationalContacts = [
    {
      label: t("contactKisan"),
      number: "1800-180-1551",
      tel: "tel:18001801551",
      note: t("contactKisanNote"),
    },
    {
      label: t("contactEmergency"),
      number: "112",
      tel: "tel:112",
      note: t("contactEmergencyNote"),
    },
    {
      label: t("contactAmbulance"),
      number: "108",
      tel: "tel:108",
      note: t("contactAmbulanceNote"),
    },
  ];

  const telanganaContacts = [
    {
      label: t("contactTSAgri"),
      number: "040-2338-3520",
      tel: "tel:04023383520",
    },
    {
      label: t("contactRythu"),
      number: "1800-425-1110",
      tel: "tel:18004251110",
    },
  ];

  const apContacts = [
    {
      label: t("contactAPAgri"),
      number: "1800-425-6246",
      tel: "tel:18004256246",
    },
    {
      label: t("contactAPCC"),
      number: "1100",
      tel: "tel:1100",
    },
  ];

  const officialLinks = [
    {
      label: t("linkAgriWelfare"),
      url: "https://agriwelfare.gov.in/",
    },
    {
      label: t("linkTSAgri"),
      url: "https://agri.telangana.gov.in/",
    },
    {
      label: t("linkAPAgri"),
      url: "https://agriculture.ap.gov.in/",
    },
    {
      label: t("linkMKisan"),
      url: "https://mkisan.gov.in/",
    },
  ];

  return (
    <div className="card">
      {/* Heading */}
      <h2 className="card-title">{t("emergencyTitle")}</h2>

      {/* Contact groups */}
      <ContactGroup title={t("groupNational")} contacts={nationalContacts} />
      <ContactGroup title={t("groupTelangana")} contacts={telanganaContacts} />
      <ContactGroup title={t("groupAP")} contacts={apContacts} />

      {/* Official links */}
      <div className="mt-2">
        <h3 className="group-label">{t("linksHeading")}</h3>
        <ul className="space-y-2">
          {officialLinks.map((link) => (
            <li key={link.url}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="leaf-link text-sm"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Disclaimer */}
      <p className="mt-4 text-xs italic text-gray-400">{t("emergencyDisclaimer")}</p>
    </div>
  );
}
