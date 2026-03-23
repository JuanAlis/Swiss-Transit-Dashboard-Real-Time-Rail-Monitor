import { useState, useCallback } from 'react'
import { getConnections } from '../services/transportApi'

function parseDuration(raw) {
  if (!raw) return '—'
  const m = raw.match(/(\d+)d(\d{2}):(\d{2}):(\d{2})/)
  if (!m) return raw
  const h = parseInt(m[1]) * 24 + parseInt(m[2])
  const min = parseInt(m[3])
  if (h === 0) return `${min}m`
  return min === 0 ? `${h}h` : `${h}h ${min}m`
}

function mapSection(sec) {
  const dep = sec.departure || {}
  const arr = sec.arrival || {}
  return {
    isWalk: !!sec.walk,
    name: sec.journey?.name || null,
    to: sec.journey?.to || null,
    departure: dep.departure || null,
    departureStation: dep.station?.name || null,
    departurePlatform: dep.platform || null,
    departureDelay: dep.delay ?? null,
    arrival: arr.arrival || null,
    arrivalStation: arr.station?.name || null,
    arrivalPlatform: arr.platform || null,
  }
}

function mapConnection(conn, idx) {
  const from = conn.from || {}
  const to = conn.to || {}
  const delayMinutes = from.delay ?? null
  return {
    id: `conn-${idx}-${from.departureTimestamp ?? idx}`,
    departure: from.departure || null,
    arrival: to.arrival || null,
    duration: parseDuration(conn.duration),
    transfers: conn.transfers ?? 0,
    products: conn.products || [],
    fromPlatform: from.platform || null,
    toPlatform: to.platform || null,
    delayMinutes: delayMinutes ?? 0,
    isDelayed: delayMinutes > 0,
    sections: (conn.sections || []).map(mapSection),
  }
}

export function useConnections() {
  const [connections, setConnections] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [hasSearched, setHasSearched] = useState(false)
  const [query, setQuery] = useState(null)

  const search = useCallback(async (fromStation, toStation, options = {}) => {
    setLoading(true)
    setError(null)
    setHasSearched(true)
    setQuery({ from: fromStation.name, to: toStation.name })

    try {
      const { connections: raw } = await getConnections(
        fromStation.name,
        toStation.name,
        options
      )
      setConnections(raw.map(mapConnection))
    } catch (err) {
      setError(err.message)
      setConnections([])
    } finally {
      setLoading(false)
    }
  }, [])

  return { connections, loading, error, hasSearched, query, search }
}
