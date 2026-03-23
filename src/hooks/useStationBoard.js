import { useState, useEffect, useCallback } from 'react'
import { getStationBoard } from '../services/transportApi'
import { API_REFRESH_INTERVAL } from '../constants/config'

function mapEntry(dep, idx, type) {
  const stop = dep.stop || {}
  const prognosis = stop.prognosis || {}
  const delayMinutes = stop.delay ?? null

  const isDeparture = type === 'departure'
  const scheduledTime = isDeparture
    ? (stop.departure || null)
    : (stop.arrival   || stop.departure || null)

  const actualTime = isDeparture
    ? (prognosis.departure || null)
    : (prognosis.arrival   || prognosis.departure || null)

  const sortTime = isDeparture
    ? (stop.departureTimestamp ?? null)
    : (stop.arrivalTimestamp   ?? stop.departureTimestamp ?? null)

  return {
    id:           `${type}-${dep.name}-${sortTime ?? idx}`,
    name:         dep.name     || '?',
    category:     dep.category || '',
    direction:    dep.to       || '—',
    operator:     dep.operator || '',
    platform:     stop.platform || '—',
    scheduledTime,
    actualTime,
    sortTime,
    delayMinutes:  delayMinutes ?? 0,
    isDelayed:     delayMinutes > 0,
    hasRealtime:   delayMinutes !== null,
    type,
  }
}

export function useStationBoard(station, type = 'departure') {
  const [departures, setDepartures] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)

  const fetchBoard = useCallback(async () => {
    if (!station) return

    setLoading(true)
    setError(null)

    try {
      const { departures: raw } = await getStationBoard(station.name, 40, type)
      setDepartures(raw.map((dep, idx) => mapEntry(dep, idx, type)))
      setLastUpdated(new Date())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [station, type])

  useEffect(() => {
    if (!station) {
      setDepartures([])
      setError(null)
      setLastUpdated(null)
      return
    }

    fetchBoard()
    const timer = setInterval(fetchBoard, API_REFRESH_INTERVAL)
    return () => clearInterval(timer)
  }, [fetchBoard, station])

  const refresh = useCallback(() => fetchBoard(), [fetchBoard])

  return { departures, loading, error, lastUpdated, refresh }
}
