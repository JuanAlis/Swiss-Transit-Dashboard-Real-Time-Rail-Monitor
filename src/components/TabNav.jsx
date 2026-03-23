import { Activity, ArrowUpRight, ArrowDownLeft, ArrowRightLeft, Map } from 'lucide-react'

const TABS = [
  { id: 'stations',    label: 'Top Stations', icon: Map            },
  { id: 'live',        label: 'Live Board',   icon: Activity       },
  { id: 'departures',  label: 'Departures',   icon: ArrowUpRight   },
  { id: 'arrivals',    label: 'Arrivals',      icon: ArrowDownLeft  },
  { id: 'connections', label: 'Connections',  icon: ArrowRightLeft },
]

export default function TabNav({ active, onChange }) {
  return (
    <div className="sticky top-16 z-40 bg-[#121212] border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex overflow-x-auto scrollbar-none" role="tablist">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              role="tab"
              aria-selected={active === id}
              onClick={() => onChange(id)}
              className={`
                flex items-center gap-2 px-4 py-3.5 text-sm font-medium shrink-0
                border-b-2 transition-colors duration-150 select-none
                ${active === id
                  ? 'border-sbb-red text-white'
                  : 'border-transparent text-neutral-500 hover:text-neutral-300 hover:border-neutral-700'
                }
              `}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}
