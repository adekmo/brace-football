"use client";
import { Main, Match,  } from "@/types/match";
import { useEffect, useState } from "react";

interface UpcomingMatchesProps {
  limit?: number;
  withPagination?: boolean;
}

const UpcomingMtaches = ({ limit, withPagination }: UpcomingMatchesProps) => {

    const [matches, setMatches] = useState<Match[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    const pageSize = 10;

    useEffect(() => {
        async function fetchMatches() {
        // Tanggal Besok
        const date = new Date();
        date.setDate(date.getDate() + 1);
        const dateStr = date.toISOString().split("T")[0].replace(/-/g, ""); // YYYYMMDD

        try {
            const res = await fetch(`/api/matches/${dateStr}`);
            const data : Main = await res.json();
            if (data?.status === "success") {
            setMatches(data.response?.matches || []);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
        }

        fetchMatches();
    }, []);

    let visibleMatches = matches;

    if (limit) {
        visibleMatches = matches.slice(0, limit);
    } else if (withPagination) {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        visibleMatches = matches.slice(start, end);
    }
  return (
    <section className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Upcoming Matches</h1>
      {loading ? (
        <p>Loading…</p>
      ) : visibleMatches.length === 0 ? (
        <p>Tidak ada pertandingan dijadwalkan.</p>
      ) : (
        <ul className="space-y-3">
          {visibleMatches.map((m) => (
            <li key={m.id} className="p-4 bg-white rounded shadow">
              <p className="font-semibold">
                {m.home?.name} vs {m.away?.name}
              </p>
              <p className="text-sm text-gray-500">
                Kickoff:{" "}
                {new Date(m.status.utcTime).toLocaleString("id-ID", {
                dateStyle: "medium",
                timeStyle: "short",
                })}
              </p>
            </li>
          ))}
        </ul>
      )}

      {/* tombol pagination */}
      {withPagination && matches.length > pageSize && (
        <div className="flex justify-center mt-4 space-x-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span className="px-2 py-1">Halaman {page}</span>
          <button
            onClick={() =>
              setPage((p) =>
                p < Math.ceil(matches.length / pageSize) ? p + 1 : p
              )
            }
            disabled={page >= Math.ceil(matches.length / pageSize)}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </section>
  )
}

export default UpcomingMtaches