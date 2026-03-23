import { Search, X } from 'lucide-react'

export default function SearchBar({ value, onChange, placeholder = 'Filter by station name…' }) {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
        <Search className="w-4 h-4 text-neutral-500" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-600
          pl-11 pr-10 py-3 rounded-xl text-sm focus:outline-none focus:border-neutral-600
          focus:ring-1 focus:ring-neutral-700 transition-all duration-200"
        spellCheck={false}
        autoComplete="off"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute inset-y-0 right-0 flex items-center pr-4 text-neutral-500 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}
