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

export function useLiveBoard(station) {
  const [rows, setRows]           = useState([])
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)

  const fetchBoard = useCallback(async () => {
    if (!station) return

    setLoading(true)
    setError(null)

    try {
      const [depData, arrData] = await Promise.all([
        getStationBoard(station.name, 30, 'departure'),
        getStationBoard(station.name, 30, 'arrival'),
      ])

      const deps = depData.departures.map((dep, idx) => mapEntry(dep, idx, 'departure'))
      const arrs = arrData.departures.map((dep, idx) => mapEntry(dep, idx, 'arrival'))

      const merged = [...deps, ...arrs].sort((a, b) => {
        const ta = a.sortTime ?? Infinity
        const tb = b.sortTime ?? Infinity
        return ta - tb
      })

      setRows(merged)
      setLastUpdated(new Date())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [station])

  useEffect(() => {
    if (!station) {
      setRows([])
      setError(null)
      setLastUpdated(null)
      return
    }

    fetchBoard()
    const timer = setInterval(fetchBoard, API_REFRESH_INTERVAL)
    return () => clearInterval(timer)
  }, [fetchBoard, station])

  const refresh = useCallback(() => fetchBoard(), [fetchBoard])

  return { rows, loading, error, lastUpdated, refresh }
}
