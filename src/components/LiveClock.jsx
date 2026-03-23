import { format } from 'date-fns'
import { useLiveTime } from '../hooks/useLiveTime'

export default function LiveClock() {
  const currentTime = useLiveTime()

  return (
    <div className="text-right">
      <p className="text-white font-mono text-2xl font-bold tabular-nums leading-none">
        {format(currentTime, 'HH:mm:ss')}
      </p>
      <p className="text-neutral-500 text-xs mt-0.5">
        {format(currentTime, 'EEEE, d MMM yyyy')}
      </p>
    </div>
  )
}
