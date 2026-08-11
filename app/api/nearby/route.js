import { NextResponse } from "next/server";
import { findNearbyHelp } from "@/lib/nearby";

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
    const places = await findNearbyHelp(lat, lon);
    return NextResponse.json({ places });
  } catch (err) {
    console.error("[/api/nearby]", err);
    return NextResponse.json(
      { error: "Could not fetch nearby resources. Please try again." },
      { status: 502 }
    );
  }
}
