import { NextResponse } from "next/server";

// Sprint 2: Implement N2YO satellite proxy
// GET /api/satellites?lat=&lng=&alt=&radius=
export async function GET() {
  return NextResponse.json(
    { error: "not_implemented", message: "Satellites API — Sprint 2" },
    { status: 501 }
  );
}
