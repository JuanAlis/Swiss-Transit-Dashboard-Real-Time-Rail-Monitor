import { useState, useEffect, useRef } from 'react'
import { searchLocations } from '../services/transportApi'

const DEBOUNCE_MS = 300
const MIN_QUERY_LENGTH = 2

export function useLocations(query) {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const abortControllerRef = useRef(null)

  useEffect(() => {
    // Clear results immediately when query is too short
    if (!query || query.length < MIN_QUERY_LENGTH) {
      setResults([])
      setError(null)
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    const timeoutId = setTimeout(async () => {
      // Cancel any in-flight request
      abortControllerRef.current?.abort()
      abortControllerRef.current = new AbortController()

      try {
        const stations = await searchLocations(query)
        setResults(stations)
      } catch (err) {
        setError(err.message)
        setResults([])
      } finally {
        setLoading(false)
      }
    }, DEBOUNCE_MS)

    return () => {
      clearTimeout(timeoutId)
      abortControllerRef.current?.abort()
    }
  }, [query])

  return { results, loading, error }
}
