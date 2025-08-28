export async function footballApi(path: string) {
  const res = await fetch(
    `https://free-api-live-football-data.p.rapidapi.com/${path}`,
    {
      headers: {
        "x-rapidapi-key": process.env.RAPIDAPI_KEY!, 
        "x-rapidapi-host": "free-api-live-football-data.p.rapidapi.com",
      },
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error(`Football API error: ${res.status}`);
  }

  return res.json();
}
