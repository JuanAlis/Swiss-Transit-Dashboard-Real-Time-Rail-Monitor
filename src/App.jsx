import { useState, useMemo } from 'react'
import Header from './components/Header'
import TabNav from './components/TabNav'
import BoardPanel from './components/BoardPanel'
import StatsBar from './components/StatsBar'
import StationSearch from './components/StationSearch'
import StationsView from './components/StationsView'
import ConnectionSearch from './components/ConnectionSearch'
import ConnectionList from './components/ConnectionList'
import { useLiveBoard } from './hooks/useLiveBoard'
import { useStationBoard } from './hooks/useStationBoard'
import { useConnections } from './hooks/useConnections'

// ── Live Board view ───────────────────────────────────────────────────────────

function LiveBoardView({ station, onStationChange }) {
  const { rows, loading, error, lastUpdated, refresh } = useLiveBoard(station)

  const depCount = useMemo(() => rows.filter((r) => r.type === 'departure').length, [rows])
  const arrCount = useMemo(() => rows.filter((r) => r.type === 'arrival').length, [rows])

  return (
    <div className="flex flex-col gap-5">
      <StationSearch
        label="Station"
        placeholder="Search for a station…"
        onSelect={onStationChange}
        selectedStation={station}
      />
      {station && (
        <StatsBar stats={[
          { label: 'Departures', value: depCount, color: 'text-white'    },
          { label: 'Arrivals',   value: arrCount, color: 'text-blue-400' },
        ]} />
      )}
      <BoardPanel
        rows={rows}
        loading={loading}
        error={error}
        lastUpdated={lastUpdated}
        refresh={refresh}
        station={station}
        mode="live"
      />
    </div>
  )
}

// ── Departures view ───────────────────────────────────────────────────────────

function DeparturesView({ station, onStationChange }) {
  const { departures, loading, error, lastUpdated, refresh } = useStationBoard(station, 'departure')

  return (
    <div className="flex flex-col gap-5">
      <StationSearch
        label="Station"
        placeholder="Search for a station…"
        onSelect={onStationChange}
        selectedStation={station}
      />
      {station && (
        <StatsBar stats={[
          { label: 'Departures', value: departures.length, color: 'text-white' },
        ]} />
      )}
      <BoardPanel
        rows={departures}
        loading={loading}
        error={error}
        lastUpdated={lastUpdated}
        refresh={refresh}
        station={station}
        mode="departures"
      />
    </div>
  )
}

// ── Arrivals view ─────────────────────────────────────────────────────────────

function ArrivalsView({ station, onStationChange }) {
  const { departures, loading, error, lastUpdated, refresh } = useStationBoard(station, 'arrival')

  return (
    <div className="flex flex-col gap-5">
      <StationSearch
        label="Station"
        placeholder="Search for a station…"
        onSelect={onStationChange}
        selectedStation={station}
      />
      {station && (
        <StatsBar stats={[
          { label: 'Arrivals', value: departures.length, color: 'text-blue-400' },
        ]} />
      )}
      <BoardPanel
        rows={departures}
        loading={loading}
        error={error}
        lastUpdated={lastUpdated}
        refresh={refresh}
        station={station}
        mode="arrivals"
      />
    </div>
  )
}

// ── Connections view ──────────────────────────────────────────────────────────

function ConnectionsView() {
  const { connections, loading, error, hasSearched, query, search } = useConnections()
  return (
    <div className="flex flex-col gap-5">
      <ConnectionSearch onSearch={search} loading={loading} />
      <ConnectionList
        connections={connections}
        loading={loading}
        error={error}
        hasSearched={hasSearched}
        query={query}
      />
    </div>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────

function App() {
  const [activeTab, setActiveTab]       = useState('stations')
  const [selectedStation, setSelectedStation] = useState(null)

  function navigateToStation(station) {
    setSelectedStation(station)
    setActiveTab('live')
  }

  return (
    <div className="min-h-screen bg-[#121212] flex flex-col">
      <Header />
      <TabNav active={activeTab} onChange={setActiveTab} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-3 sm:px-6 lg:px-8 py-4 md:py-6">
        {activeTab === 'live'        && <LiveBoardView    station={selectedStation} onStationChange={setSelectedStation} />}
        {activeTab === 'departures'  && <DeparturesView   station={selectedStation} onStationChange={setSelectedStation} />}
        {activeTab === 'arrivals'    && <ArrivalsView     station={selectedStation} onStationChange={setSelectedStation} />}
        {activeTab === 'connections' && <ConnectionsView />}
        {activeTab === 'stations'    && <StationsView onSelect={navigateToStation} />}
      </main>

      <footer className="border-t border-neutral-800 py-4 px-4 md:px-6">
        <p className="text-neutral-600 text-xs text-center">
          Data sourced from{' '}
          <a
            href="https://data.sbb.ch"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-white transition-colors"
          >
            data.sbb.ch
          </a>
          {' '}·{' '}
          <a
            href="https://transport.opendata.ch"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-white transition-colors"
          >
            transport.opendata.ch
          </a>
          {' '}· SBB Open Data
        </p>
      </footer>
    </div>
  )
}

export default App
