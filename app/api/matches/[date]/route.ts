import { footballApi } from "@/lib/footballApi";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: { date: string } }
) {
  const { date } = params; // format: YYYYMMDD

  try {
    const data = await footballApi(
              `football-get-matches-by-date?date=${date}`
            );
    return NextResponse.json(data);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}
