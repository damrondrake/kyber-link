import { NextResponse } from "next/server";

// Sprint 2: Implement SpaceX API proxy
// GET /api/launches
export async function GET() {
  return NextResponse.json(
    { error: "not_implemented", message: "Launches API — Sprint 2" },
    { status: 501 }
  );
}
