"use client";
import { useEffect, useState } from "react";
import { StandingsResponse, Standing } from "@/types/standings";

interface StandingsProps {
  limit?: number; // tampilkan sebagian (misal top 5)
}

const Standings = ({ limit }: StandingsProps) => {

    const [standings, setStandings] = useState<Standing[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      async function fetchStandings(){
        try {
            const res = await fetch('api/standings');
            const data : StandingsResponse = await res.json();
            setStandings(data.response.standing);
        } catch (error) {
            console.error("Error fetching standings:", error);
        } finally {
            setLoading(false);
        }
      }
      fetchStandings()
    }, [])

    const visible = limit ? standings.slice(0, limit) : standings;
    
  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold mb-3">🏆 Klasemen Liga</h2>

      {loading ? (
        <p>Loading klasemen...</p>
      ) : (
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2">#</th>
              <th className="p-2">Tim</th>
              <th className="p-2">P</th>
              <th className="p-2">M</th>
              <th className="p-2">S</th>
              <th className="p-2">K</th>
              <th className="p-2">SG</th>
              <th className="p-2">GD</th>
              <th className="p-2">Pts</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((team) => (
              <tr key={team.id} className="border-b">
                <td className="p-2">{team.idx}</td>
                <td className="p-2">{team.name}</td>
                <td className="p-2">{team.played}</td>
                <td className="p-2">{team.wins}</td>
                <td className="p-2">{team.draws}</td>
                <td className="p-2">{team.losses}</td>
                <td className="p-2">{team.scoresStr}</td>
                <td className="p-2">{team.goalConDiff}</td>
                <td className="p-2 font-bold">{team.pts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}

export default Standings