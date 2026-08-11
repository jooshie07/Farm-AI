import { NextResponse } from "next/server";
import { diagnoseLeaf } from "@/lib/diagnosis";

export async function POST(request) {
  try {
    const body = await request.json();
    const { imageBase64 } = body;

    if (!imageBase64) {
      return NextResponse.json(
        { error: "Request body must include 'imageBase64'." },
        { status: 400 }
      );
    }

    // Set a 60-second timeout for the diagnosis call
    const diagnosisPromise = diagnoseLeaf(imageBase64);
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Diagnosis timed out. Please try again with a smaller image or better connection.")), 60000)
    );

    const diagnosis = await Promise.race([diagnosisPromise, timeoutPromise]);
    return NextResponse.json({ diagnosis });
  } catch (err) {
    console.error("[/api/diagnose]", err);
    return NextResponse.json(
      { error: err.message || "Diagnosis failed. Please try again with a clearer photo." },
      { status: 500 }
    );
  }
}
