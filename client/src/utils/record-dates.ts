import type { Dayjs } from 'dayjs'

const timeZone = 'Asia/Singapore'
const recordDate = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone,
})
const recordTime = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
  hourCycle: 'h12',
  timeZone,
})
const dateOnly = /^\d{4}-\d{2}-\d{2}$/

export const recordDateInputFormat = 'D MMM YYYY'
export const recordTimeInputFormat = 'h:mm A'
export const recordDateTimeInputFormat = `${recordDateInputFormat}, ${recordTimeInputFormat}`

function formatCalendarDate(date: Date) {
  const parts = Object.fromEntries(
    recordDate.formatToParts(date).map(({ type, value }) => [type, value]),
  )
  return `${parts.day} ${parts.month} ${parts.year}`
}

export function formatRecordDate(value: string) {
  const date = new Date(value)
  return Number.isFinite(date.getTime()) ? formatCalendarDate(date) : 'Not recorded'
}

export function formatRecordDateTime(value: string) {
  const date = new Date(value)
  if (!Number.isFinite(date.getTime())) return 'Not recorded'
  const formattedDate = formatCalendarDate(date)
  return dateOnly.test(value) ? formattedDate : `${formattedDate}, ${recordTime.format(date)} SGT`
}

export function toSingaporeTimestamp(date: Dayjs, time = date) {
  return `${date.format('YYYY-MM-DD')}T${time.format('HH:mm')}:00+08:00`
}
