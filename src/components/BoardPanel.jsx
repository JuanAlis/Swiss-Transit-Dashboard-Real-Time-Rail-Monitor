import { memo } from 'react'
import { format } from 'date-fns'
import { RefreshCw, MapPin, ArrowUpRight, ArrowDownLeft } from 'lucide-react'
import StatusBadge from './StatusBadge'
import { formatTime, parseTime } from '../utils/timeFormat'
import { ROW_ANIMATION_DELAY_MS, ROW_ANIMATION_MAX_MS } from '../constants/config'

// ── Column definitions per mode ───────────────────────────────────────────────

const COLUMNS = {
  departures: [
    { label: 'Line',      width: 'w-[15%]' },
    { label: 'Direction', width: 'w-[30%]' },
    { label: 'Platform',  width: 'w-[10%]' },
    { label: 'Departure', width: 'w-[15%]' },
    { label: 'Delay',     width: 'w-[15%]' },
    { label: 'Status',    width: 'w-[15%]' },
  ],
  arrivals: [
    { label: 'Line',     width: 'w-[15%]' },
    { label: 'From',     width: 'w-[30%]' },
    { label: 'Platform', width: 'w-[10%]' },
    { label: 'Arrival',  width: 'w-[15%]' },
    { label: 'Delay',    width: 'w-[15%]' },
    { label: 'Status',   width: 'w-[15%]' },
  ],
  live: [
    { label: 'Type',      width: 'w-[8%]'  },
    { label: 'Line',      width: 'w-[14%]' },
    { label: 'Direction', width: 'w-[27%]' },
    { label: 'Platform',  width: 'w-[10%]' },
    { label: 'Time',      width: 'w-[14%]' },
    { label: 'Delay',     width: 'w-[12%]' },
    { label: 'Status',    width: 'w-[15%]' },
  ],
}

// ── Type badge (Live Board only) ──────────────────────────────────────────────

function TypeBadge({ type }) {
  if (type === 'departure') {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-neutral-300 uppercase tracking-wide">
        <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0" />
        <span className="hidden lg:inline">DEP</span>
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-400 uppercase tracking-wide">
      <ArrowDownLeft className="w-3.5 h-3.5 flex-shrink-0" />
      <span className="hidden lg:inline">ARR</span>
    </span>
  )
}

// ── Row ───────────────────────────────────────────────────────────────────────

const BoardRow = memo(function BoardRow({ row, index, mode }) {
  const { name, direction, platform, scheduledTime, actualTime,
          delayMinutes, isDelayed, hasRealtime, type } = row

  const scheduled = parseTime(scheduledTime)
  const actual    = parseTime(actualTime)
  const animDelay = Math.min(index * ROW_ANIMATION_DELAY_MS, ROW_ANIMATION_MAX_MS)

  const rowBg = mode === 'live' && type === 'arrival'
    ? 'hover:bg-blue-950/20'
    : 'hover:bg-neutral-800/40'

  return (
    <div
      className={`flex items-center px-4 py-3.5 transition-colors duration-150 animate-fade-in-up ${rowBg}`}
      style={{ animationDelay: `${animDelay}ms`, opacity: 0 }}
    >
      {/* Type indicator — live mode only */}
      {mode === 'live' && (
        <div className="w-[8%]">
          <TypeBadge type={type} />
        </div>
      )}

      {/* Line pill */}
      <div className={mode === 'live' ? 'w-[14%]' : 'w-[15%]'}>
        <span className="inline-flex items-center justify-center bg-sbb-red text-white text-xs font-bold rounded-full px-2.5 py-0.5 min-w-[2.5rem] leading-none">
          {name}
        </span>
      </div>

      {/* Direction / From */}
      <div className={`${mode === 'live' ? 'w-[27%]' : 'w-[30%]'} min-w-0 pr-3`}>
        <span className="text-sm font-medium text-white truncate block">{direction}</span>
      </div>

      {/* Platform */}
      <div className="w-[10%]">
        <span className="font-mono text-sm text-neutral-400 tabular-nums">{platform}</span>
      </div>

      {/* Scheduled time */}
      <div className={mode === 'live' ? 'w-[14%]' : 'w-[15%]'}>
        <span className="font-mono text-sm font-medium text-neutral-300 tabular-nums">
          {formatTime(scheduled)}
        </span>
      </div>

      {/* Delay */}
      <div className={mode === 'live' ? 'w-[12%]' : 'w-[15%]'}>
        {isDelayed ? (
          <span className="font-mono text-sm font-bold text-sbb-red tabular-nums delay-glow">
            +{delayMinutes}m
          </span>
        ) : hasRealtime ? (
          <span className="text-sbb-green text-xs font-bold uppercase tracking-wide">On time</span>
        ) : (
          <span className="text-neutral-600 text-sm">—</span>
        )}
      </div>

      {/* Status */}
      <div className="w-[15%]">
        <StatusBadge
          isCancelled={false}
          isDelayed={isDelayed}
          delayMinutes={delayMinutes}
          hasActual={hasRealtime}
        />
      </div>
    </div>
  )
})

// ── Skeleton ──────────────────────────────────────────────────────────────────

function BoardSkeleton() {
  return (
    <div className="divide-y divide-neutral-800/60">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="px-4 py-3.5" style={{ opacity: 1 - i * 0.1 }}>
          <div className="h-5 rounded-lg shimmer" />
        </div>
      ))}
    </div>
  )
}

// ── Empty state ───────────────────────────────────────────────────────────────

function EmptyState({ station, mode }) {
  if (!station) {
    const label = mode === 'arrivals' ? 'arrivals' : mode === 'live' ? 'live board' : 'departures'
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
        <div className="w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center">
          <MapPin className="w-5 h-5 text-neutral-600" />
        </div>
        <p className="text-neutral-400 text-sm font-medium">Search for a station above</p>
        <p className="text-neutral-600 text-xs">Live {label} will appear here</p>
      </div>
    )
  }
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <p className="text-neutral-400 text-sm">No results found for this station</p>
    </div>
  )
}

// ── Panel title ───────────────────────────────────────────────────────────────

function panelTitle(mode, station) {
  if (!station) {
    return mode === 'arrivals' ? 'Arrivals' : mode === 'live' ? 'Live Board' : 'Departures'
  }
  return station.name
}

// ── Main export ───────────────────────────────────────────────────────────────

export default function BoardPanel({ rows, loading, error, lastUpdated, refresh, station, mode = 'departures' }) {
  const columns = COLUMNS[mode]

  return (
    <div className="rounded-xl border border-neutral-800 overflow-hidden">

      {/* Header */}
      <div className="flex items-center justify-between bg-neutral-900 border-b border-neutral-800 px-4 py-3">
        <div className="flex items-center gap-3">
          <h2 className="text-white text-sm font-semibold">{panelTitle(mode, station)}</h2>
          {station && (
            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-neutral-700 bg-neutral-800">
              <span className="w-1.5 h-1.5 rounded-full bg-sbb-green animate-pulse-dot" />
              <span className="text-[10px] text-neutral-400 font-medium uppercase tracking-wider">Live</span>
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {lastUpdated && (
            <span className="text-neutral-600 text-xs hidden sm:block">
              {format(lastUpdated, 'HH:mm:ss')}
            </span>
          )}
          {station && (
            <button
              onClick={refresh}
              disabled={loading}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white text-xs rounded-lg transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          )}
        </div>
      </div>

      {/* Column headers */}
      {(station || rows.length > 0) && (
        <div className="flex items-center bg-neutral-900/50 border-b border-neutral-800 px-4 py-2">
          {columns.map((col) => (
            <div
              key={col.label}
              className={`${col.width} text-neutral-500 text-xs font-semibold uppercase tracking-widest`}
            >
              {col.label}
            </div>
          ))}
        </div>
      )}

      {/* Body */}
      {error ? (
        <div className="flex flex-col items-center justify-center py-16 gap-3 text-center px-4">
          <p className="text-neutral-300 text-sm font-semibold">Could not load data</p>
          <p className="text-neutral-500 text-xs">{error}</p>
          <button
            onClick={refresh}
            className="px-4 py-2 bg-sbb-red hover:bg-red-700 text-white text-xs font-medium rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      ) : loading && rows.length === 0 ? (
        <BoardSkeleton />
      ) : rows.length === 0 ? (
        <EmptyState station={station} mode={mode} />
      ) : (
        <div className="divide-y divide-neutral-800/60">
          {rows.map((row, index) => (
            <BoardRow key={row.id} row={row} index={index} mode={mode} />
          ))}
        </div>
      )}

    </div>
  )
}
