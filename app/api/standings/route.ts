import { footballApi } from "@/lib/footballApi";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const data = await footballApi(`football-get-standing-all?leagueid=47`)

        return NextResponse.json(data);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
    }
}