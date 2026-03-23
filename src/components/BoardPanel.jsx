import { memo } from 'react'
import { format } from 'date-fns'
import { RefreshCw, MapPin, ArrowUpRight, ArrowDownLeft } from 'lucide-react'
import StatusBadge from './StatusBadge'
import { formatTime, parseTime } from '../utils/timeFormat'
import { ROW_ANIMATION_DELAY_MS, ROW_ANIMATION_MAX_MS } from '../constants/config'

// ── Column definitions per mode ───────────────────────────────────────────────

const COLUMNS = {
  departures: [
    { label: 'Line',      width: 'w-[15%] min-w-[4rem]'  },
    { label: 'Direction', width: 'w-[30%] min-w-[9rem]'  },
    { label: 'Platform',  width: 'w-[10%] min-w-[3rem]'  },
    { label: 'Departure', width: 'w-[15%] min-w-[4.5rem]' },
    { label: 'Delay',     width: 'w-[15%] min-w-[4rem]'  },
    { label: 'Status',    width: 'w-[15%] min-w-[4.5rem]' },
  ],
  arrivals: [
    { label: 'Line',     width: 'w-[15%] min-w-[4rem]'  },
    { label: 'From',     width: 'w-[30%] min-w-[9rem]'  },
    { label: 'Platform', width: 'w-[10%] min-w-[3rem]'  },
    { label: 'Arrival',  width: 'w-[15%] min-w-[4.5rem]' },
    { label: 'Delay',    width: 'w-[15%] min-w-[4rem]'  },
    { label: 'Status',   width: 'w-[15%] min-w-[4.5rem]' },
  ],
  live: [
    { label: 'Type',      width: 'w-[8%]  min-w-[3rem]'  },
    { label: 'Line',      width: 'w-[14%] min-w-[4rem]'  },
    { label: 'Direction', width: 'w-[27%] min-w-[8rem]'  },
    { label: 'Platform',  width: 'w-[10%] min-w-[3rem]'  },
    { label: 'Time',      width: 'w-[14%] min-w-[4rem]'  },
    { label: 'Delay',     width: 'w-[12%] min-w-[3.5rem]' },
    { label: 'Status',    width: 'w-[15%] min-w-[4.5rem]' },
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
      className={`flex items-center px-2 md:px-4 py-3 md:py-3.5 transition-colors duration-150 animate-fade-in-up ${rowBg}`}
      style={{ animationDelay: `${animDelay}ms`, opacity: 0 }}
    >
      {/* Type indicator — live mode only */}
      {mode === 'live' && (
        <div className="w-[8%] min-w-[3rem]">
          <TypeBadge type={type} />
        </div>
      )}

      {/* Line pill */}
      <div className={`${mode === 'live' ? 'w-[14%] min-w-[4rem]' : 'w-[15%] min-w-[4rem]'}`}>
        <span className="inline-flex items-center justify-center bg-sbb-red text-white text-[10px] md:text-xs font-bold rounded-full px-2 md:px-2.5 py-0.5 min-w-[2rem] leading-none whitespace-nowrap">
          {name}
        </span>
      </div>

      {/* Direction / From */}
      <div className={`${mode === 'live' ? 'w-[27%] min-w-[8rem]' : 'w-[30%] min-w-[9rem]'} pr-2 md:pr-3`}>
        <span className="text-xs md:text-sm font-medium text-white break-words leading-snug block">
          {direction}
        </span>
      </div>

      {/* Platform */}
      <div className="w-[10%] min-w-[3rem]">
        <span className="font-mono text-xs md:text-sm text-neutral-400 tabular-nums whitespace-nowrap">
          {platform}
        </span>
      </div>

      {/* Scheduled time */}
      <div className={`${mode === 'live' ? 'w-[14%] min-w-[4rem]' : 'w-[15%] min-w-[4.5rem]'}`}>
        <span className="font-mono text-xs md:text-sm font-medium text-neutral-300 tabular-nums whitespace-nowrap">
          {formatTime(scheduled)}
        </span>
      </div>

      {/* Delay */}
      <div className={`${mode === 'live' ? 'w-[12%] min-w-[3.5rem]' : 'w-[15%] min-w-[4rem]'}`}>
        {isDelayed ? (
          <span className="font-mono text-xs md:text-sm font-bold text-sbb-red tabular-nums whitespace-nowrap delay-glow">
            +{delayMinutes}m
          </span>
        ) : hasRealtime ? (
          <span className="text-sbb-green text-[10px] md:text-xs font-bold uppercase tracking-wide whitespace-nowrap">On time</span>
        ) : (
          <span className="text-neutral-600 text-xs md:text-sm">—</span>
        )}
      </div>

      {/* Status */}
      <div className="w-[15%] min-w-[4.5rem]">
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
  const minWidth = mode === 'live' ? 'min-w-[700px]' : 'min-w-[580px]'

  return (
    <div className="rounded-xl border border-neutral-800 overflow-hidden">

      {/* Panel header — never scrolls */}
      <div className="flex items-center justify-between bg-neutral-900 border-b border-neutral-800 px-3 md:px-4 py-3">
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
              <span className="hidden sm:inline">Refresh</span>
            </button>
          )}
        </div>
      </div>

      {/* Body — error / skeleton / empty stay full-width; data gets horizontal scroll */}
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
        <div className="overflow-x-auto">
          <div className={minWidth}>
            {/* Column headers */}
            <div className="flex items-center bg-neutral-900/50 border-b border-neutral-800 px-2 md:px-4 py-2">
              {columns.map((col) => (
                <div
                  key={col.label}
                  className={`${col.width} text-neutral-500 text-[10px] md:text-xs font-semibold uppercase tracking-widest`}
                >
                  {col.label}
                </div>
              ))}
            </div>
            {/* Rows */}
            <div className="divide-y divide-neutral-800/60">
              {rows.map((row, index) => (
                <BoardRow key={row.id} row={row} index={index} mode={mode} />
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
