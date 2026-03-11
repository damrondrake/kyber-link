import { NextResponse } from "next/server";

// Sprint 2: Implement OpenSky Network proxy
// GET /api/aviation?bbox=lamin,lomin,lamax,lomax
export async function GET() {
  return NextResponse.json(
    { error: "not_implemented", message: "Aviation API — Sprint 2" },
    { status: 501 }
  );
}
