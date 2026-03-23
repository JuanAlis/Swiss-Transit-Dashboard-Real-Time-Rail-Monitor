import { useState } from 'react'
import { ChevronDown, ArrowRightLeft, Footprints } from 'lucide-react'
import { parseTime, formatTime } from '../utils/timeFormat'
import { ROW_ANIMATION_DELAY_MS, ROW_ANIMATION_MAX_MS } from '../constants/config'

// ── Section timeline ──────────────────────────────────────────────────────────

function SectionTimeline({ sections }) {
  return (
    <div className="py-4 space-y-0">
      {sections.map((sec, i) => {
        const isLast = i === sections.length - 1

        if (sec.isWalk) {
          return (
            <div key={i} className="flex items-center gap-3 py-2 pl-1">
              <Footprints className="w-3.5 h-3.5 text-neutral-600 flex-shrink-0" />
              <span className="text-xs text-neutral-500">Walk</span>
            </div>
          )
        }

        return (
          <div key={i}>
            {/* Departure stop */}
            <div className="flex items-start gap-3">
              <div className="flex flex-col items-center w-5 flex-shrink-0 mt-1">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-neutral-500 bg-[#121212]" />
                <div className="w-px bg-neutral-800 flex-1 min-h-[2rem]" />
              </div>
              <div className="pb-3 min-w-0 flex-1">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-mono text-sm font-bold text-white tabular-nums">
                    {formatTime(parseTime(sec.departure))}
                  </span>
                  <span className="text-sm text-neutral-300 truncate">{sec.departureStation}</span>
                  {sec.departurePlatform && (
                    <span className="text-[10px] text-neutral-600 ml-auto flex-shrink-0">
                      Pl. {sec.departurePlatform}
                    </span>
                  )}
                </div>
                {sec.name && (
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="bg-sbb-red text-white text-[10px] font-bold rounded-full px-2 py-0.5 leading-none">
                      {sec.name}
                    </span>
                    {sec.to && (
                      <span className="text-neutral-600 text-xs truncate">→ {sec.to}</span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Arrival stop — only after last journey section */}
            {isLast && sec.arrival && (
              <div className="flex items-start gap-3">
                <div className="flex flex-col items-center w-5 flex-shrink-0 mt-1">
                  <div className="w-2.5 h-2.5 rounded-full border-2 border-sbb-green bg-[#121212]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-mono text-sm font-bold text-white tabular-nums">
                      {formatTime(parseTime(sec.arrival))}
                    </span>
                    <span className="text-sm text-neutral-300 truncate">{sec.arrivalStation}</span>
                    {sec.arrivalPlatform && (
                      <span className="text-[10px] text-neutral-600 ml-auto flex-shrink-0">
                        Pl. {sec.arrivalPlatform}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

// ── Connection card ───────────────────────────────────────────────────────────

function ConnectionCard({ conn, index }) {
  const [expanded, setExpanded] = useState(false)
  const {
    departure, arrival, duration, transfers, products,
    fromPlatform, toPlatform, isDelayed, delayMinutes, sections,
  } = conn
  const dep = parseTime(departure)
  const arr = parseTime(arrival)
  const animDelay = Math.min(index * ROW_ANIMATION_DELAY_MS, ROW_ANIMATION_MAX_MS)

  return (
    <div
      className="rounded-xl border border-neutral-800 overflow-hidden animate-fade-in-up"
      style={{ animationDelay: `${animDelay}ms`, opacity: 0 }}
    >
      {/* Summary row */}
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        className="w-full flex items-center gap-4 px-5 py-4 hover:bg-neutral-800/30 transition-colors text-left"
      >
        {/* Departure */}
        <div className="min-w-[3.5rem]">
          <p className={`font-mono text-xl font-bold tabular-nums leading-none ${isDelayed ? 'text-sbb-red' : 'text-white'}`}>
            {formatTime(dep)}
          </p>
          {fromPlatform && (
            <p className="text-neutral-600 text-xs mt-1">Pl. {fromPlatform}</p>
          )}
        </div>

        {/* Center */}
        <div className="flex-1 flex flex-col items-center gap-1 min-w-0">
          <div className="flex items-center gap-1 flex-wrap justify-center">
            {products.map((p) => (
              <span
                key={p}
                className="bg-sbb-red text-white text-[10px] font-bold rounded-full px-2 py-0.5 leading-none"
              >
                {p}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2 w-full">
            <div className="h-px flex-1 bg-neutral-700" />
            <span className="text-neutral-400 text-xs font-medium whitespace-nowrap tabular-nums">
              {duration}
            </span>
            <div className="h-px flex-1 bg-neutral-700" />
          </div>
          <span className="text-neutral-600 text-xs whitespace-nowrap">
            {transfers === 0 ? 'Direct' : `${transfers} change${transfers > 1 ? 's' : ''}`}
          </span>
        </div>

        {/* Arrival */}
        <div className="min-w-[3.5rem] text-right">
          <p className="font-mono text-xl font-bold tabular-nums text-white leading-none">
            {formatTime(arr)}
          </p>
          {toPlatform && (
            <p className="text-neutral-600 text-xs mt-1">Pl. {toPlatform}</p>
          )}
        </div>

        {/* Expand chevron */}
        <ChevronDown
          className={`w-4 h-4 flex-shrink-0 text-neutral-600 transition-transform duration-200 ${
            expanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Delay banner */}
      {isDelayed && (
        <div className="px-5 py-1.5 bg-red-950/40 border-t border-sbb-red/20">
          <span className="text-sbb-red text-xs font-bold">+{delayMinutes}m delay</span>
        </div>
      )}

      {/* Expanded sections */}
      {expanded && sections.length > 0 && (
        <div className="border-t border-neutral-800 px-5">
          <SectionTimeline sections={sections} />
        </div>
      )}
    </div>
  )
}

// ── Skeleton ──────────────────────────────────────────────────────────────────

function ConnectionSkeleton() {
  return (
    <div className="space-y-3">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="rounded-xl border border-neutral-800 px-5 py-5"
          style={{ opacity: 1 - i * 0.2 }}
        >
          <div className="h-8 rounded-lg shimmer" />
        </div>
      ))}
    </div>
  )
}

// ── Main ──────────────────────────────────────────────────────────────────────

export default function ConnectionList({ connections, loading, error, hasSearched, query }) {
  if (!hasSearched) return null

  if (loading) return <ConnectionSkeleton />

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-2 text-center">
        <p className="text-neutral-300 text-sm font-semibold">Search failed</p>
        <p className="text-neutral-500 text-xs">{error}</p>
      </div>
    )
  }

  if (connections.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-2 text-center">
        <p className="text-neutral-400 text-sm">No connections found</p>
        {query && (
          <p className="text-neutral-600 text-xs">{query.from} → {query.to}</p>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {/* Result header */}
      {query && (
        <div className="flex items-center gap-2">
          <span className="text-neutral-400 text-sm font-medium">{query.from}</span>
          <ArrowRightLeft className="w-3.5 h-3.5 text-neutral-600 flex-shrink-0" />
          <span className="text-neutral-400 text-sm font-medium">{query.to}</span>
          <span className="ml-auto text-neutral-600 text-xs">
            {connections.length} connection{connections.length > 1 ? 's' : ''}
          </span>
        </div>
      )}
      {connections.map((conn, i) => (
        <ConnectionCard key={conn.id} conn={conn} index={i} />
      ))}
    </div>
  )
}
