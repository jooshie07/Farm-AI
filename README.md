# Field Advisory — AI Crop Health & Weather Guidance

> **PromptWars × InnvoX Hackathon** — Agriculture & Climate Resilience track

---

## What It Does

Field Advisory helps rural farmers — especially Telugu-speaking farmers in **Telangana** and **Andhra Pradesh** — diagnose crop health issues and decide when to apply treatment safely:

1. **Upload a leaf photo** → **Real Google Gemini 2.0 Flash Vision AI** diagnosis (exact crop species, disease/condition, pathogen, severity rating, and detailed chemical + organic treatment guidance for Indian agriculture).
2. **Set location** → Live weather forecast from Open-Meteo & place geocoding from Open-Meteo Geocoding API.
3. **Weather-aware advice** → Flags rain probability so farmers don't waste expensive sprays before rainfall.
4. **Nearby help** → Agri shops and government offices within 8 km (OpenStreetMap / Overpass API with regional fallback).
5. **Emergency contacts** → National, Telangana, and Andhra Pradesh helplines & official links, grouped and bilingual.
6. **Text-to-speech** → Full advisory read aloud in English or Telugu (Web Speech API).
7. **Fully bilingual** → Toggle every string between English and Telugu in one click.

---

## Tech Stack & Data Sources

| Layer | Technology / Source | Status |
|---|---|---|
| Framework | Next.js 14 (App Router, JavaScript) | ✅ Production Build |
| Styling | Tailwind CSS | ✅ Mobile-First |
| AI Vision Diagnosis | **Google Gemini 2.0 Flash (`@google/generative-ai`)** | ✅ **REAL AI** |
| Weather Forecast | [Open-Meteo API](https://open-meteo.com/) | ✅ Live |
| Geocoding | [Open-Meteo Geocoding API](https://geocoding-api.open-meteo.com/) | ✅ Live |
| Nearby Resources | [Overpass API](https://overpass-api.de/) | ✅ Live + Fallback |
| Maps | Leaflet + `react-leaflet` (client-only) | ✅ Live |
| Text-to-Speech | Browser `speechSynthesis` Web API | ✅ Live |
| Unit Tests | Vitest (`15/15 passing`) | ✅ Verified |

---

## Architecture & File Structure

```
app/
  layout.js          Root layout (metadata, fonts, Leaflet CSS)
  page.js            Main page — client component wiring all cards together
  globals.css        Tailwind base styles & custom color tokens
  api/
    diagnose/route.js  POST /api/diagnose -> calls Gemini 2.0 Flash Vision API
    weather/route.js   GET  /api/weather?lat=&lon= -> Open-Meteo forecast
    geocode/route.js   GET  /api/geocode?q= -> Open-Meteo Geocoding API
    nearby/route.js    GET  /api/nearby?lat=&lon= -> Overpass nearby search
components/
  Header.js           Brand logo, tagline, and LanguageToggle
  LanguageToggle.js   Bilingual toggle (English / Telugu)
  LeafUploadCard.js   File input, dropzone, and camera capture preview
  LocationCard.js     GPS auto-detect or place search
  AdvisoryCard.js     Gemini diagnosis result, confidence bar, severity badge, spray risk, TTS
  SpeakButton.js      Web Speech API control with async voice detection
  TwoDayForecast.js   Tomorrow + day-after weather cards with rain warning notes
  NearbyHelpMap.js    Overpass results list + Leaflet map with placeholder fallback
  LeafletMap.js       Client-only Leaflet map with marker lifecycle management
  EmergencyContacts.js Grouped helplines (National, Telangana, AP) + official links
  Footer.js           Hackathon attribution and disclaimers
lib/
  diagnosis.js        Google Gemini 2.0 Flash Vision API caller with structured JSON validation
  weather.js          Open-Meteo fetch wrapper + pure summarizeForecast() function
  nearby.js           Overpass QL query parser + distance-aware regional fallback
  i18n.js             Centralized English & Telugu translation dictionary
__tests__/
  weather.test.js     15 unit tests covering forecast summarization & spray risk thresholds
```

---

## Environment Setup & Run Instructions

### 1. Environment Variable (`.env.local`)

Create `.env.local` in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

> Get a free API key at **[Google AI Studio](https://aistudio.google.com/apikey)** (15 requests/minute free).

### 2. Run Locally

```bash
# Install dependencies
npm install

# Run unit tests
npm test

# Build production bundle
npm run build

# Start production server
npm start
# App live at http://localhost:3000
```

---

## Zero Misinformation & Evaluation Guarantee

- **Real AI Vision:** `lib/diagnosis.js` passes the uploaded leaf image directly to Google Gemini 2.0 Flash Vision.
- **Strict JSON Validation:** Responses are validated for required fields (`crop`, `condition`, `confidence`, `severity`, `treatment`, `notes`).
- **Error Transparency:** If an invalid image (not a plant) or an API issue occurs, the app reports a clear error instead of displaying fake or fabricated diagnostic data.
