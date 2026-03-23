import { useState, useMemo } from 'react'
import { MapPin, ArrowUpRight } from 'lucide-react'
import SearchBar from './SearchBar'
import { HUBS, DIRECTORY } from '../data/swissStations'

// ── Hub card ──────────────────────────────────────────────────────────────────

function HubCard({ station, onSelect }) {
  return (
    <button
      onClick={() => onSelect(station)}
      className="
        group relative flex flex-col items-start gap-3 p-5 rounded-xl text-left
        border border-sbb-red/25 bg-gradient-to-br from-neutral-900 to-neutral-950
        hover:border-sbb-red/60 hover:from-neutral-800/60 hover:to-neutral-900
        transition-all duration-200 overflow-hidden
      "
    >
      {/* Subtle red glow on hover */}
      <div className="absolute inset-0 rounded-xl bg-sbb-red/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" />

      <div className="flex items-start justify-between w-full">
        <div className="w-9 h-9 rounded-lg bg-sbb-red/10 border border-sbb-red/20 flex items-center justify-center flex-shrink-0">
          <MapPin className="w-4 h-4 text-sbb-red" />
        </div>
        <ArrowUpRight className="w-4 h-4 text-neutral-600 group-hover:text-neutral-400 transition-colors" />
      </div>

      <div>
        <p className="text-white font-semibold text-sm leading-snug">{station.name}</p>
        <p className="text-neutral-500 text-xs mt-0.5">{station.region}</p>
      </div>
    </button>
  )
}

// ── Directory row ─────────────────────────────────────────────────────────────

function DirectoryRow({ station, onSelect }) {
  return (
    <button
      onClick={() => onSelect(station)}
      className="
        w-full flex items-center justify-between px-4 py-2.5
        hover:bg-neutral-800/50 rounded-lg transition-colors duration-150 text-left group
      "
    >
      <span className="text-neutral-300 text-sm group-hover:text-white transition-colors">
        {station.name}
      </span>
      <span className="text-neutral-600 text-xs ml-3 flex-shrink-0">{station.region}</span>
    </button>
  )
}

// ── Main export ───────────────────────────────────────────────────────────────

export default function StationsView({ onSelect }) {
  const [query, setQuery] = useState('')

  const filteredDirectory = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = q
      ? DIRECTORY.filter(
          (s) => s.name.toLowerCase().includes(q) || s.region.toLowerCase().includes(q)
        )
      : DIRECTORY
    return [...list].sort((a, b) => a.name.localeCompare(b.name))
  }, [query])

  // Group alphabetically by first letter
  const grouped = useMemo(() => {
    const map = {}
    for (const s of filteredDirectory) {
      const letter = s.name[0].toUpperCase()
      if (!map[letter]) map[letter] = []
      map[letter].push(s)
    }
    return map
  }, [filteredDirectory])

  const letters = Object.keys(grouped).sort()

  return (
    <div className="flex flex-col gap-8">

      {/* ── Major Transit Hubs ─────────────────────────────────────────────── */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-white text-sm font-semibold">Major Transit Hubs</h2>
          <span className="text-neutral-600 text-xs">{HUBS.length} stations</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {HUBS.map((station) => (
            <HubCard key={station.id + station.name} station={station} onSelect={onSelect} />
          ))}
        </div>
      </section>

      {/* ── Directory ─────────────────────────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-white text-sm font-semibold">Directory</h2>
            <span className="text-neutral-600 text-xs">{filteredDirectory.length} stations</span>
          </div>
        </div>

        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Filter stations or regions…"
        />

        <div className="mt-4 rounded-xl border border-neutral-800 overflow-hidden">
          {letters.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 gap-2 text-center">
              <p className="text-neutral-400 text-sm">No stations match &ldquo;{query}&rdquo;</p>
              <p className="text-neutral-600 text-xs">Try a different name or region</p>
            </div>
          ) : (
            <div className="divide-y divide-neutral-800/60">
              {letters.map((letter) => (
                <div key={letter}>
                  {/* Letter divider */}
                  <div className="px-4 py-1.5 bg-neutral-900/80 border-b border-neutral-800/60">
                    <span className="text-neutral-500 text-[10px] font-bold uppercase tracking-widest">
                      {letter}
                    </span>
                  </div>
                  {/* Station rows */}
                  <div className="px-1 py-1">
                    {grouped[letter].map((station) => (
                      <DirectoryRow
                        key={station.id + station.name}
                        station={station}
                        onSelect={onSelect}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

    </div>
  )
}
