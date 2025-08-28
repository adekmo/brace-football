'use client'
import { useEffect, useState } from 'react'

type Match = {
  id: number;
  time: string;
  scoreStr: string;
  home: { name: string; score: number };
  away: { name: string; score: number };
  liveTime?: { short: string; long: string };
  status?: { ongoing: boolean; finished: boolean };
};

const Matches = () => {
    const [matches, setMatches] = useState<Match[]>([]);
        const [loading, setLoading] = useState(true);
    
        useEffect(() => {
            const fetchMatches = async () => {
            try {
                const res = await fetch("/api/matches");
                const data = await res.json();
                // console.log("API RESULT:", data);
                if (data?.status === "success") {
                setMatches(data.response?.live || []);
                } else {
                setMatches([]);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
            };
            fetchMatches();
        }, []);
    
         if (loading) return <p className="text-center p-4">Loading...</p>;
  return (
    <section>
        <h2 className="text-xl font-semibold mb-3">🔥 Pertandingan Live</h2>
        {matches.length === 0 ? (
          <p>Tidak ada pertandingan live saat ini</p>
        ) : (
          <ul className="space-y-3">
            {matches.map((match) => (
              <li
                key={match.id}
                className="p-4 bg-white rounded-xl shadow flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold">
                    {match.home.name} ({match.home.score}) vs ({match.away.score}) {match.away.name}
                  </p>
                  <p className="text-sm text-gray-500">{match.time}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
        <button className="mt-3 text-blue-600">Lihat Semua →</button>
      </section>
  )
}

export default Matches