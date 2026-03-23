import { useState, useRef, useEffect } from 'react'
import { Search, X, Loader, MapPin } from 'lucide-react'
import { useLocations } from '../hooks/useLocations'

export default function StationSearch({ onSelect, placeholder = 'Search station…', label = null, selectedStation = null }) {
  const [query, setQuery] = useState(selectedStation?.name ?? '')
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)

  // Sync input when parent changes selectedStation (e.g. swap button)
  useEffect(() => {
    setQuery(selectedStation?.name ?? '')
  }, [selectedStation?.name])
  const containerRef = useRef(null)
  const inputRef = useRef(null)

  const { results, loading, error } = useLocations(query)

  // Open dropdown when there are results or an error
  useEffect(() => {
    if (results.length > 0 || error) {
      setOpen(true)
      setActiveIndex(-1)
    } else {
      setOpen(false)
    }
  }, [results, error])

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleSelect(station) {
    setQuery(station.name)
    setOpen(false)
    setActiveIndex(-1)
    onSelect(station)
  }

  function handleClear() {
    setQuery('')
    setOpen(false)
    setActiveIndex(-1)
    inputRef.current?.focus()
  }

  function handleKeyDown(e) {
    if (!open || results.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault()
      handleSelect(results[activeIndex])
    } else if (e.key === 'Escape') {
      setOpen(false)
      setActiveIndex(-1)
    }
  }

  const showDropdown = open && (results.length > 0 || error)

  return (
    <div ref={containerRef} className="relative w-full">
      {label && (
        <label className="block text-neutral-500 text-xs uppercase tracking-widest font-medium mb-2">
          {label}
        </label>
      )}

      {/* Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
          {loading
            ? <div className="w-4 h-4 rounded-full border-2 border-neutral-700 border-t-sbb-red animate-spin" />
            : <Search className="w-4 h-4 text-neutral-500" />
          }
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => results.length > 0 && setOpen(true)}
          placeholder={placeholder}
          className="w-full bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-600
            pl-11 pr-10 py-3 rounded-xl text-sm focus:outline-none focus:border-neutral-600
            focus:ring-1 focus:ring-neutral-700 transition-all duration-200"
          spellCheck={false}
          autoComplete="off"
          role="combobox"
          aria-expanded={showDropdown}
          aria-autocomplete="list"
          aria-haspopup="listbox"
        />
        {query && (
          <button
            onClick={handleClear}
            className="absolute inset-y-0 right-0 flex items-center pr-4 text-neutral-500 hover:text-white transition-colors"
            tabIndex={-1}
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Dropdown */}
      {showDropdown && (
        <div
          className="absolute z-50 w-full mt-2 bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-2xl"
          role="listbox"
        >
          {error ? (
            <div className="px-4 py-3 text-sm text-neutral-500">
              {error}
            </div>
          ) : (
            <ul className="divide-y divide-neutral-800/60 max-h-64 overflow-y-auto">
              {results.map((station, idx) => (
                <li key={station.id ?? station.name}>
                  <button
                    onClick={() => handleSelect(station)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors duration-100
                      ${idx === activeIndex
                        ? 'bg-neutral-800 text-white'
                        : 'text-neutral-300 hover:bg-neutral-800/60 hover:text-white'
                      }`}
                    role="option"
                    aria-selected={idx === activeIndex}
                  >
                    <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-neutral-500" />
                    <span className="text-sm font-medium truncate">{station.name}</span>
                    {station.score != null && (
                      <span className="ml-auto text-[10px] text-neutral-600 tabular-nums flex-shrink-0">
                        {station.score}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
