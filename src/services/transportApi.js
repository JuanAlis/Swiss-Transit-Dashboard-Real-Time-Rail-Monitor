const BASE_URL = 'https://transport.opendata.ch/v1'
const TIMEOUT_MS = 8_000

async function apiFetch(endpoint, params = {}) {
  const url = new URL(`${BASE_URL}/${endpoint}`)

  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      url.searchParams.set(key, value)
    }
  })

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const res = await fetch(url.toString(), { signal: controller.signal })
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`)
    return await res.json()
  } catch (err) {
    if (err.name === 'AbortError') throw new Error('Request timed out')
    if (err.message === 'Failed to fetch') throw new Error('Network error — check your connection')
    throw err
  } finally {
    clearTimeout(timeoutId)
  }
}

/**
 * Search for stations or locations by name.
 * @param {string} query - Partial station name (min 2 chars recommended)
 * @param {number} limit - Max results (default 10)
 * @returns {Promise<Array>} Array of location objects
 *
 * Each location: { id, name, score, coordinate: { x, y }, distance }
 */
export async function searchLocations(query, limit = 10) {
  const data = await apiFetch('locations', { query, type: 'station', limit })
  return data.stations ?? []
}

/**
 * Get the live departure board for a station.
 * @param {string} station - Station name or ID
 * @param {number} limit   - Number of departures (default 40, max 100)
 * @param {string} transportations - Comma-separated types: train,tram,bus,ship,cableway
 * @returns {Promise<Object>} { station, stationboard: Array }
 *
 * Each departure: { stop, name, category, number, operator, to, passList }
 * stop: { station, arrival, arrivalTimestamp, departure, departureTimestamp, delay, platform }
 */
export async function getStationBoard(station, limit = 40, type = 'departure') {
  const data = await apiFetch('stationboard', { station, limit, type })
  return {
    station: data.station ?? null,
    departures: data.stationboard ?? [],
  }
}

/**
 * Get connections (routes) between two stations.
 * @param {string} from   - Origin station name or ID
 * @param {string} to     - Destination station name or ID
 * @param {string} date   - Date string 'YYYY-MM-DD' (default: today)
 * @param {string} time   - Time string 'HH:MM' (default: now)
 * @param {number} limit  - Number of connections (default 4, max 6)
 * @param {boolean} isArrivalTime - Treat time as arrival time instead of departure
 * @returns {Promise<Object>} { from, to, connections: Array }
 *
 * Each connection: { from, to, duration, transfers, products, sections }
 * section: { journey, walk, departure, arrival }
 */
export async function getConnections(from, to, { date = null, time = null, limit = 4, isArrivalTime = false } = {}) {
  const data = await apiFetch('connections', {
    from,
    to,
    date,
    time,
    limit,
    isArrivalTime: isArrivalTime ? 1 : null,
  })
  return {
    from: data.from ?? null,
    to: data.to ?? null,
    connections: data.connections ?? [],
  }
}
