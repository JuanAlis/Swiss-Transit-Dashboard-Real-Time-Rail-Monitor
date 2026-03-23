import { Fragment } from 'react'

export default function StatsBar({ stats }) {
  return (
    <div className="flex items-center gap-6">
      {stats.map((stat, i) => (
        <Fragment key={stat.label}>
          {i > 0 && <div className="w-px h-10 bg-neutral-800" />}
          <div>
            <p className="text-neutral-500 text-xs uppercase tracking-widest font-medium">
              {stat.label}
            </p>
            <p className={`font-mono text-2xl font-bold tabular-nums ${stat.color ?? 'text-white'}`}>
              {stat.value}
            </p>
          </div>
        </Fragment>
      ))}
    </div>
  )
}
