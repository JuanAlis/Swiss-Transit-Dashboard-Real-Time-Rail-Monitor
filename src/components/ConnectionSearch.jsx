import { useState } from 'react'
import { ArrowRightLeft, Search } from 'lucide-react'
import { format } from 'date-fns'
import StationSearch from './StationSearch'

export default function ConnectionSearch({ onSearch, loading }) {
  const [fromStation, setFromStation] = useState(null)
  const [toStation, setToStation] = useState(null)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')

  function handleSwap() {
    setFromStation(toStation)
    setToStation(fromStation)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!fromStation || !toStation) return
    onSearch(fromStation, toStation, { date: date || null, time: time || null })
  }

  const canSearch = !!fromStation && !!toStation && !loading
  const today = format(new Date(), 'yyyy-MM-dd')

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-5"
    >
      {/* From / Swap / To */}
      <div className="flex flex-col sm:flex-row gap-3 items-end">
        <div className="flex-1 min-w-0">
          <StationSearch
            label="From"
            placeholder="Origin station…"
            onSelect={setFromStation}
            selectedStation={fromStation}
          />
        </div>

        <button
          type="button"
          onClick={handleSwap}
          disabled={!fromStation && !toStation}
          title="Swap stations"
          aria-label="Swap stations"
          className="flex-shrink-0 p-2.5 rounded-lg bg-neutral-800 border border-neutral-700
            text-neutral-400 hover:text-white hover:bg-neutral-700 transition-colors
            disabled:opacity-30 disabled:cursor-not-allowed self-end"
        >
          <ArrowRightLeft className="w-4 h-4" />
        </button>

        <div className="flex-1 min-w-0">
          <StationSearch
            label="To"
            placeholder="Destination station…"
            onSelect={setToStation}
            selectedStation={toStation}
          />
        </div>
      </div>

      {/* Date / Time / Search */}
      <div className="flex flex-col sm:flex-row gap-3 mt-3">
        <input
          type="date"
          value={date}
          min={today}
          onChange={(e) => setDate(e.target.value)}
          className="flex-1 bg-neutral-900 border border-neutral-800 text-neutral-300 px-4 py-3
            rounded-xl text-sm focus:outline-none focus:border-neutral-600 focus:ring-1
            focus:ring-neutral-700 transition-all duration-200 [color-scheme:dark]"
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="flex-1 bg-neutral-900 border border-neutral-800 text-neutral-300 px-4 py-3
            rounded-xl text-sm focus:outline-none focus:border-neutral-600 focus:ring-1
            focus:ring-neutral-700 transition-all duration-200 [color-scheme:dark]"
        />
        <button
          type="submit"
          disabled={!canSearch}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3
            bg-sbb-red hover:bg-red-700 text-white text-sm font-semibold rounded-xl
            transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
          ) : (
            <Search className="w-4 h-4" />
          )}
          Search
        </button>
      </div>
    </form>
  )
}
