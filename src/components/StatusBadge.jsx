import { CheckCircle, AlertCircle, XCircle, Clock } from 'lucide-react'

export default function StatusBadge({ isCancelled, isDelayed, delayMinutes, hasActual }) {
  if (isCancelled) {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-400 uppercase tracking-wide">
        <XCircle className="w-3.5 h-3.5" />
        <span className="hidden lg:inline">Cancelled</span>
      </span>
    )
  }

  if (!hasActual) {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-medium text-neutral-500 uppercase tracking-wide">
        <Clock className="w-3.5 h-3.5" />
        <span className="hidden lg:inline">—</span>
      </span>
    )
  }

  if (isDelayed) {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-sbb-red uppercase tracking-wide">
        <AlertCircle className="w-3.5 h-3.5" />
        <span className="hidden lg:inline">Delayed</span>
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-sbb-green uppercase tracking-wide">
      <CheckCircle className="w-3.5 h-3.5" />
      <span className="hidden lg:inline">On Time</span>
    </span>
  )
}
