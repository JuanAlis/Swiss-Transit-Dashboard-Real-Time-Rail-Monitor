import { format } from 'date-fns'

export function parseTime(raw) {
  if (!raw) return null
  const d = new Date(raw)
  return isNaN(d.getTime()) ? null : d
}

export function formatTime(date) {
  if (!date) return '—'
  return format(date, 'HH:mm')
}
