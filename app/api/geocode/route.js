import { NextResponse } from "next/server";

const OPEN_METEO_GEOCODE_URL = "https://geocoding-api.open-meteo.com/v1/search";
const NOMINATIM_BASE = "https://nominatim.openstreetmap.org/search";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim();

  if (!q) {
    return NextResponse.json(
      { error: "Query parameter 'q' is required." },
      { status: 400 }
    );
  }

  try {
    // Primary: Open-Meteo Geocoding API (Fast, Free, No 403 blocks)
    const omParams = new URLSearchParams({
      name: q,
      count: "5",
      language: "en",
      format: "json",
    });

    const omRes = await fetch(`${OPEN_METEO_GEOCODE_URL}?${omParams}`, {
      headers: { "Accept": "application/json" },
      next: { revalidate: 86400 },
    });

    if (omRes.ok) {
      const omData = await omRes.json();
      if (omData.results && omData.results.length > 0) {
        const places = omData.results.map((r) => {
          const parts = [r.name, r.admin1, r.country].filter(Boolean);
          return {
            label: parts.join(", "),
            latitude: r.latitude,
            longitude: r.longitude,
            type: r.feature_code ?? "place",
          };
        });
        return NextResponse.json({ results: places });
      }
    }

    // Fallback: Nominatim OpenStreetMap
    const nomParams = new URLSearchParams({
      q,
      format: "json",
      limit: "5",
      countrycodes: "in",
      addressdetails: "1",
    });

    const nomRes = await fetch(`${NOMINATIM_BASE}?${nomParams}`, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) FieldAdvisory/1.0",
        "Accept": "application/json",
      },
      next: { revalidate: 86400 },
    });

    if (nomRes.ok) {
      const nomResults = await nomRes.json();
      if (nomResults && nomResults.length > 0) {
        const places = nomResults.map((r) => ({
          label: r.display_name,
          latitude: parseFloat(r.lat),
          longitude: parseFloat(r.lon),
          type: r.type,
        }));
        return NextResponse.json({ results: places });
      }
    }

    return NextResponse.json({ results: [] });
  } catch (err) {
    console.error("[/api/geocode]", err);
    return NextResponse.json(
      { error: "Geocoding failed. Please try again." },
      { status: 502 }
    );
  }
}
