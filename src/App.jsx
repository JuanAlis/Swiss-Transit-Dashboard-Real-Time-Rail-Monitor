import { useState } from 'react'
import Header from './components/Header'
import TabNav from './components/TabNav'
import BoardPanel from './components/BoardPanel'
import StationSearch from './components/StationSearch'
import StationBoard from './components/StationBoard'
import ConnectionSearch from './components/ConnectionSearch'
import ConnectionList from './components/ConnectionList'
import { useLiveBoard } from './hooks/useLiveBoard'
import { useConnections } from './hooks/useConnections'

// ── Live Board view ───────────────────────────────────────────────────────────

function LiveBoardView() {
  const [selectedStation, setSelectedStation] = useState(null)
  const { rows, loading, error, lastUpdated, refresh } = useLiveBoard(selectedStation)

  return (
    <div className="flex flex-col gap-5">
      <StationSearch
        label="Station"
        placeholder="Search for a station…"
        onSelect={setSelectedStation}
        selectedStation={selectedStation}
      />
      <BoardPanel
        rows={rows}
        loading={loading}
        error={error}
        lastUpdated={lastUpdated}
        refresh={refresh}
        station={selectedStation}
        mode="live"
      />
    </div>
  )
}

// ── Departures view ───────────────────────────────────────────────────────────

function DeparturesView() {
  const [selectedStation, setSelectedStation] = useState(null)

  return (
    <div className="flex flex-col gap-5">
      <StationSearch
        label="Station"
        placeholder="Search for a station…"
        onSelect={setSelectedStation}
        selectedStation={selectedStation}
      />
      <StationBoard station={selectedStation} mode="departures" />
    </div>
  )
}

// ── Arrivals view ─────────────────────────────────────────────────────────────

function ArrivalsView() {
  const [selectedStation, setSelectedStation] = useState(null)

  return (
    <div className="flex flex-col gap-5">
      <StationSearch
        label="Station"
        placeholder="Search for a station…"
        onSelect={setSelectedStation}
        selectedStation={selectedStation}
      />
      <StationBoard station={selectedStation} mode="arrivals" />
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
  const [activeTab, setActiveTab] = useState('live')

  return (
    <div className="min-h-screen bg-[#121212] flex flex-col">
      <Header />
      <TabNav active={activeTab} onChange={setActiveTab} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'live'        && <LiveBoardView />}
        {activeTab === 'departures'  && <DeparturesView />}
        {activeTab === 'arrivals'    && <ArrivalsView />}
        {activeTab === 'connections' && <ConnectionsView />}
      </main>

      <footer className="border-t border-neutral-800 py-4 px-6">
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
