/**
 * lib/i18n.js
 * Centralised translations for every UI string used across all components.
 * Usage: const t = getTranslator(language); then t("key")
 */

const translations = {
  en: {
    // ── Header ──────────────────────────────────────────────
    appName: "Field Advisory",
    tagline: "AI-powered crop health & weather guidance for farmers",

    // ── Language toggle ──────────────────────────────────────
    langEn: "English",
    langTe: "తెలుగు",

    // ── LeafUploadCard ───────────────────────────────────────
    uploadTitle: "Upload Leaf Photo",
    uploadInstruction: "Take a clear photo of the affected leaf or crop.",
    uploadBtn: "Choose photo",
    uploadChange: "Change photo",
    uploadReady: "Photo ready",

    // ── LocationCard ─────────────────────────────────────────
    locationTitle: "Your Location",
    locationUseGPS: "Use my location",
    locationSearchPlaceholder: "Search village, town or district…",
    locationSearchBtn: "Search",
    locationDetecting: "Detecting location…",
    locationSearching: "Searching…",
    locationSet: "Location set",
    locationError: "Could not detect location. Please search manually.",
    locationNotFound: "Place not found. Try a different name.",

    // ── Analyze button ───────────────────────────────────────
    analyzeBtn: "Analyze Crop",
    analyzingBtn: "Analyzing…",
    analyzeHint: "Upload a photo and set your location to analyze.",

    // ── AdvisoryCard ─────────────────────────────────────────
    advisoryTitle: "Crop Advisory",
    advisoryCrop: "Crop",
    advisoryCondition: "Condition",
    advisoryConfidence: "Confidence",
    advisorySeverity: "Severity",
    advisoryTreatment: "Recommended Treatment",
    advisoryNotes: "Notes",
    advisorySpraySafe: "✅ Safe to spray — no significant rain expected.",
    advisorySprayWarn: "⚠️ Rain likely in next 48 hours — delay spraying if possible.",
    advisorySprayAlert: "🚨 Rain expected soon — avoid spraying; treatment may wash off.",
    severityLow: "Low",
    severityMedium: "Medium",
    severityHigh: "High",

    // ── SpeakButton ──────────────────────────────────────────
    speak: "🔊 Listen",
    speakStop: "⏹ Stop",
    speakNoSupport: "Text-to-speech not supported in this browser.",

    // ── TwoDayForecast ───────────────────────────────────────
    forecastTitle: "2-Day Forecast",
    forecastTomorrow: "Tomorrow",
    forecastDayAfter: "Day After",
    forecastHigh: "High",
    forecastLow: "Low",
    forecastRainChance: "Rain chance",
    forecastRainNote60: "Moderate rain likely — plan treatments accordingly.",
    forecastRainNote80: "High chance of rain — avoid field operations if possible.",
    forecastRainNoteLow: "Dry conditions expected — good window for treatment.",

    // ── NearbyHelpMap ────────────────────────────────────────
    nearbyTitle: "Nearby Help",
    nearbyLoading: "Finding nearby resources…",
    nearbyNone: "No agri shops or offices found within 8 km. Rural coverage may be limited on OpenStreetMap.",
    nearbyShop: "Agri Shop",
    nearbyOffice: "Govt. Office",
    nearbyKm: "km away",

    // ── EmergencyContacts ────────────────────────────────────
    emergencyTitle: "Emergency Contacts",
    groupNational: "National",
    groupTelangana: "Telangana",
    groupAP: "Andhra Pradesh",
    contactKisan: "Kisan Call Centre",
    contactKisanNote: "6 AM–10 PM daily, 22 local languages",
    contactEmergency: "National emergency number",
    contactEmergencyNote: "Police, fire, medical",
    contactAmbulance: "Ambulance (national)",
    contactAmbulanceNote: "Free emergency medical service",
    contactTSAgri: "Telangana Agriculture Dept. helpline",
    contactRythu: "Rythu Bandhu helpline",
    contactAPAgri: "AP Agriculture Dept. toll-free number",
    contactAPCC: "AP call centre (crop/gold loans)",
    linksHeading: "Official Links",
    linkAgriWelfare: "Dept. of Agriculture & Farmers Welfare (Govt. of India)",
    linkTSAgri: "Telangana Agriculture Dept. website",
    linkAPAgri: "Andhra Pradesh Agriculture Dept. website",
    linkMKisan: "mKisan portal",
    emergencyDisclaimer:
      "Numbers can change over time — verify locally before relying on them.",

    // ── Footer ───────────────────────────────────────────────
    footerDisclaimer:
      "This app provides general guidance only and is not a substitute for expert agricultural advice.",
    footerHackathon: "Built for PromptWars × InnvoX Hackathon — Agriculture & Climate Resilience",
    footerAttribution: "Data: Open-Meteo · OpenStreetMap · Overpass API",

    // ── Generic ──────────────────────────────────────────────
    error: "Something went wrong. Please try again.",
    retry: "Retry",
  },

  te: {
    // ── Header ──────────────────────────────────────────────
    appName: "ఫీల్డ్ అడ్వైజరీ",
    tagline: "రైతులకు AI ఆధారిత పంట ఆరోగ్య & వాతావరణ మార్గదర్శకత",

    // ── Language toggle ──────────────────────────────────────
    langEn: "English",
    langTe: "తెలుగు",

    // ── LeafUploadCard ───────────────────────────────────────
    uploadTitle: "ఆకు ఫోటో అప్‌లోడ్ చేయండి",
    uploadInstruction: "దెబ్బతిన్న ఆకు లేదా పంటను స్పష్టంగా ఫోటో తీయండి.",
    uploadBtn: "ఫోటో ఎంచుకోండి",
    uploadChange: "ఫోటో మార్చండి",
    uploadReady: "ఫోటో సిద్ధంగా ఉంది",

    // ── LocationCard ─────────────────────────────────────────
    locationTitle: "మీ స్థానం",
    locationUseGPS: "నా స్థానాన్ని ఉపయోగించు",
    locationSearchPlaceholder: "గ్రామం, పట్టణం లేదా జిల్లా వెతకండి…",
    locationSearchBtn: "వెతకండి",
    locationDetecting: "స్థానం గుర్తిస్తున్నాం…",
    locationSearching: "వెతుకుతున్నాం…",
    locationSet: "స్థానం నిర్ణయించబడింది",
    locationError: "స్థానాన్ని గుర్తించలేకపోయాం. దయచేసి మాన్యువల్‌గా వెతకండి.",
    locationNotFound: "స్థానం కనుగొనలేదు. వేరే పేరు ప్రయత్నించండి.",

    // ── Analyze button ───────────────────────────────────────
    analyzeBtn: "పంటను విశ్లేషించు",
    analyzingBtn: "విశ్లేషిస్తున్నాం…",
    analyzeHint: "విశ్లేషించడానికి ఫోటో అప్‌లోడ్ చేసి స్థానం సెట్ చేయండి.",

    // ── AdvisoryCard ─────────────────────────────────────────
    advisoryTitle: "పంట సలహా",
    advisoryCrop: "పంట",
    advisoryCondition: "పరిస్థితి",
    advisoryConfidence: "నమ్మకం",
    advisorySeverity: "తీవ్రత",
    advisoryTreatment: "సిఫార్సు చేసిన చికిత్స",
    advisoryNotes: "గమనికలు",
    advisorySpraySafe: "✅ స్ప్రే చేయడానికి సురక్షితం — వర్షం అంచనా లేదు.",
    advisorySprayWarn: "⚠️ 48 గంటల్లో వర్షం అవకాశం — వీలుంటే స్ప్రే ఆలస్యం చేయండి.",
    advisorySprayAlert: "🚨 త్వరలో వర్షం రావచ్చు — స్ప్రే మానండి; చికిత్స కొట్టుకుపోవచ్చు.",
    severityLow: "తక్కువ",
    severityMedium: "మధ్యస్థం",
    severityHigh: "అధికం",

    // ── SpeakButton ──────────────────────────────────────────
    speak: "🔊 వినండి",
    speakStop: "⏹ ఆపండి",
    speakNoSupport: "ఈ బ్రౌజర్‌లో టెక్స్ట్-టు-స్పీచ్ అందుబాటులో లేదు.",

    // ── TwoDayForecast ───────────────────────────────────────
    forecastTitle: "2 రోజుల అంచనా",
    forecastTomorrow: "రేపు",
    forecastDayAfter: "ఎల్లుండి",
    forecastHigh: "గరిష్ఠ",
    forecastLow: "కనిష్ఠ",
    forecastRainChance: "వర్షం అవకాశం",
    forecastRainNote60: "మోస్తరు వర్షం అవకాశం — తదనుగుణంగా చికిత్సలు ప్లాన్ చేయండి.",
    forecastRainNote80: "వర్షం అవకాశం అధికం — వీలుంటే పొలం పనులు మానండి.",
    forecastRainNoteLow: "పొడి వాతావరణం అంచనా — చికిత్సకు మంచి అవకాశం.",

    // ── NearbyHelpMap ────────────────────────────────────────
    nearbyTitle: "సమీప సహాయం",
    nearbyLoading: "సమీప వనరులు వెతుకుతున్నాం…",
    nearbyNone: "8 కి.మీ పరిధిలో వ్యవసాయ దుకాణాలు లేదా కార్యాలయాలు కనుగొనలేదు. OpenStreetMap కవరేజ్ పరిమితంగా ఉండవచ్చు.",
    nearbyShop: "వ్యవసాయ దుకాణం",
    nearbyOffice: "ప్రభుత్వ కార్యాలయం",
    nearbyKm: "కి.మీ దూరంలో",

    // ── EmergencyContacts ────────────────────────────────────
    emergencyTitle: "అత్యవసర సంప్రదింపులు",
    groupNational: "జాతీయ",
    groupTelangana: "తెలంగాణ",
    groupAP: "ఆంధ్రప్రదేశ్",
    contactKisan: "కిసాన్ కాల్ సెంటర్",
    contactKisanNote: "రోజూ ఉ. 6 – రా. 10, 22 స్థానిక భాషలు",
    contactEmergency: "జాతీయ అత్యవసర నంబర్",
    contactEmergencyNote: "పోలీసులు, అగ్నిమాపక, వైద్యం",
    contactAmbulance: "అంబులెన్స్ (జాతీయ)",
    contactAmbulanceNote: "ఉచిత అత్యవసర వైద్య సేవ",
    contactTSAgri: "తెలంగాణ వ్యవసాయ శాఖ హెల్ప్‌లైన్",
    contactRythu: "రైతు బంధు హెల్ప్‌లైన్",
    contactAPAgri: "ఆంధ్రప్రదేశ్ వ్యవసాయ శాఖ టోల్-ఫ్రీ నంబర్",
    contactAPCC: "AP కాల్ సెంటర్ (పంట/బంగారు రుణాలు)",
    linksHeading: "అధికారిక లింకులు",
    linkAgriWelfare: "వ్యవసాయ & రైతు సంక్షేమ శాఖ (భారత ప్రభుత్వం)",
    linkTSAgri: "తెలంగాణ వ్యవసాయ శాఖ వెబ్‌సైట్",
    linkAPAgri: "ఆంధ్రప్రదేశ్ వ్యవసాయ శాఖ వెబ్‌సైట్",
    linkMKisan: "mKisan పోర్టల్",
    emergencyDisclaimer:
      "నంబర్లు కాలక్రమేణా మారవచ్చు — వాటిపై ఆధారపడే ముందు స్థానికంగా ధృవీకరించండి.",

    // ── Footer ───────────────────────────────────────────────
    footerDisclaimer:
      "ఈ యాప్ సాధారణ మార్గదర్శకత్వం మాత్రమే అందిస్తుంది — నిపుణుల వ్యవసాయ సలహాకు ప్రత్యామ్నాయం కాదు.",
    footerHackathon: "PromptWars × InnvoX హ్యాకథాన్ కోసం నిర్మించబడింది — వ్యవసాయ & వాతావరణ స్థితిస్థాపకత",
    footerAttribution: "డేటా: Open-Meteo · OpenStreetMap · Overpass API",

    // ── Generic ──────────────────────────────────────────────
    error: "ఏదో తప్పు జరిగింది. దయచేసి మళ్ళీ ప్రయత్నించండి.",
    retry: "మళ్ళీ ప్రయత్నించు",
  },
};

/**
 * Returns a translator function for the given language.
 * @param {"en"|"te"} language
 * @returns {(key: string) => string}
 */
export function getTranslator(language) {
  const dict = translations[language] ?? translations.en;
  return (key) => dict[key] ?? translations.en[key] ?? key;
}

export default translations;
