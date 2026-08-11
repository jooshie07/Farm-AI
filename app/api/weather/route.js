import { NextResponse } from "next/server";
import { fetchForecast, summarizeForecast } from "@/lib/weather";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const lat = parseFloat(searchParams.get("lat"));
  const lon = parseFloat(searchParams.get("lon"));

  if (isNaN(lat) || isNaN(lon)) {
    return NextResponse.json(
      { error: "lat and lon query parameters are required and must be numbers." },
      { status: 400 }
    );
  }

  try {
    const raw = await fetchForecast(lat, lon);
    const summary = summarizeForecast(raw.daily);
    const current = raw.current_weather ?? null;

    return NextResponse.json({ summary, current, raw: raw.daily });
  } catch (err) {
    console.error("[/api/weather]", err);
    return NextResponse.json(
      { error: "Failed to fetch weather data. Please try again." },
      { status: 502 }
    );
  }
}
