'use client'
import Matches from '@/components/Matches'
import Standings from '@/components/Standings'
import UpcomingMtaches from '@/components/UpcomingMtaches'
import { useEffect, useState } from 'react'


export default function HomePage() {

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Hero */}
      <header className="text-center">
        <h1 className="text-3xl font-bold">⚽ Live Football Tracker</h1>
        <p className="text-gray-600">Update live scores, fixtures, standings, and more</p>
      </header>

      {/* Live Matches */}
      <Matches />

      {/* Upcoming Matches */}
      <UpcomingMtaches limit={5} />
      <button className="mt-3 text-blue-600">Lihat Semua →</button>

      {/* Standings */}
      <Standings limit={5} />

      {/* News */}
      <section>
        <h2 className="text-xl font-semibold mb-3">📰 Berita Terbaru</h2>
        <ul className="space-y-2">
          <li>• Ronaldo brace membawa Al Nassr menang besar</li>
          <li>• Mbappé resmi ke Real Madrid musim depan</li>
          <li>• Messi cetak gol ke-700 ⚡</li>
        </ul>
      </section>
    </div>
  )
}

