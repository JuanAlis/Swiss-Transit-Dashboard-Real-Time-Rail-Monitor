import LiveClock from './LiveClock'

export default function Header({ lastUpdated }) {
  return (
    <header className="sticky top-0 z-50 bg-[#121212] border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: SBB Logo + Title */}
          <div className="flex items-center gap-4">
            {/* SBB Badge: Red square with white cross */}
            <div className="relative flex-shrink-0 w-10 h-10 bg-sbb-red rounded-sm flex items-center justify-center">
              <svg
                viewBox="0 0 40 40"
                className="w-8 h-8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Horizontal bar */}
                <rect x="4" y="16" width="32" height="8" fill="white" />
                {/* Vertical bar */}
                <rect x="16" y="4" width="8" height="32" fill="white" />
              </svg>
            </div>

            <div>
              <h1 className="text-white font-bold text-lg leading-tight tracking-tight">
                SBB Live Transit
              </h1>
              <p className="text-neutral-500 text-xs tracking-widest uppercase">
                Real-Time Departures
              </p>
            </div>
          </div>

          {/* Center: Live indicator */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-800 bg-neutral-900">
            <span className="w-2 h-2 rounded-full bg-sbb-green animate-pulse-dot" />
            <span className="text-neutral-400 text-xs font-medium uppercase tracking-wider">
              Live
            </span>
          </div>

          {/* Right: Clock */}
          <LiveClock />
        </div>
      </div>
    </header>
  )
}
