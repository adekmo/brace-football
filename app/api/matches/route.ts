import { footballApi } from "@/lib/footballApi";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    
    const data = await footballApi(
          `football-current-live`
        );
    // console.log("RAW API:", data);
    return NextResponse.json(data || []);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
  }
}
