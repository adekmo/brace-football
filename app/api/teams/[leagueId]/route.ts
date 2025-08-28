// app/api/teams/[leagueId]/route.ts
import { footballApi } from "@/lib/footballApi";
import { NextResponse } from "next/server";

export async function GET(req: Request, { params }: { params: { leagueId: string } }) {
  try {
    const data = await footballApi(
      `football-get-list-all-team?leagueid=${params.leagueId}`
    );
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
