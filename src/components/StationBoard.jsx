import { useStationBoard } from '../hooks/useStationBoard'
import BoardPanel from './BoardPanel'

export default function StationBoard({ station, mode = 'departures' }) {
  const type = mode === 'arrivals' ? 'arrival' : 'departure'
  const { departures, loading, error, lastUpdated, refresh } = useStationBoard(station, type)

  return (
    <BoardPanel
      rows={departures}
      loading={loading}
      error={error}
      lastUpdated={lastUpdated}
      refresh={refresh}
      station={station}
      mode={mode}
    />
  )
}
