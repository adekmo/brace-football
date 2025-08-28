"use client";

import { useEffect, useState } from "react";

type Team = {
  id: number;
  name: string;
  longName: string;
};

const TeamsClient = ({ leagueId }: { leagueId: string }) => {

    const [teams, setTeams] = useState<Team[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchTeams() {
        try {
            const res = await fetch(`/api/teams/${leagueId}`);
            const data = await res.json();
            // console.log("API RESULT:", data);

            if (data?.status === "success") {
            setTeams(data.response?.list || []);
            } else {
            setTeams([]);
            }
        } catch (err) {
            console.error("Error fetching teams:", err);
        } finally {
            setLoading(false);
        }
        }

        fetchTeams();
    }, [leagueId]);

    if (loading) {
        return <div className="p-6 text-center text-gray-500">Loading teams...</div>;
    }
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Teams in League {leagueId}</h1>

      {teams.length === 0 ? (
        <p className="text-gray-500">No teams found.</p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {teams.map((team) => (
            <li
              key={team.id}
              className="border rounded-lg p-4 shadow hover:shadow-md transition"
            >
              <h2 className="font-semibold text-lg">{team.name}</h2>
              <p className="text-sm text-gray-600">{team.longName}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default TeamsClient