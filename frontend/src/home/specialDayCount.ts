import type { SpecialDay } from '../api/calendar'
import { daysIn, pad, parseDay } from '../calendar/calendarMath'

/** Pure counter maths of the home screen. Days are YYYY-MM-DD strings; everything is whole calendar days. */

/** Today's calendar day in Istanbul, whatever the device's time zone is. */
export function istanbulDay(now: Date): string {
  return new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Europe/Istanbul' }).format(now)
}

function dayNumber(key: string): number {
  const p = parseDay(key)
  return p ? Date.UTC(p.year, p.month - 1, p.day) / 86_400_000 : NaN
}

/** Calendar days from a to b (negative when b is before a). UTC midnights, so no daylight-saving drift. */
export function daysBetween(from: string, to: string): number {
  return Math.round(dayNumber(to) - dayNumber(from))
}

export interface Upcoming {
  day: SpecialDay
  /** the date of this occurrence */
  date: string
  daysLeft: number
  /** how many years since the first occurrence (0 for the first one and for one-off days) */
  years: number
}

/** The next occurrence on or after `today`; 29 February falls on 28 February in other years (as the calendar does). */
export function nextOccurrence(day: SpecialDay, today: string): Upcoming | null {
  const first = parseDay(day.day)
  const now = parseDay(today)
  if (!first || !now) return null
  if (!day.yearly) {
    const left = daysBetween(today, day.day)
    return left >= 0 ? { day, date: day.day, daysLeft: left, years: 0 } : null
  }
  for (let year = Math.max(now.year, first.year); year <= now.year + 1 || year <= first.year; year++) {
    const dd = first.month === 2 && first.day === 29 && daysIn(year, 2) < 29 ? 28 : first.day
    const date = `${year}-${pad(first.month)}-${pad(dd)}`
    const left = daysBetween(today, date)
    if (left >= 0 && daysBetween(day.day, date) >= 0) return { day, date, daysLeft: left, years: year - first.year }
  }
  return null
}

/** The nearest coming special day (today included); ties by title. */
export function pickUpcoming(days: readonly SpecialDay[], today: string): Upcoming | null {
  let best: Upcoming | null = null
  for (const d of days) {
    const o = nextOccurrence(d, today)
    if (!o) continue
    if (!best || o.daysLeft < best.daysLeft || (o.daysLeft === best.daysLeft && o.day.title < best.day.title /* same order as the backend (String.compareTo) */)) best = o
  }
  return best
}

/** The most recent finished one-off day (yearly days never finish: they have a next occurrence). */
export function pickLatestPast(days: readonly SpecialDay[], today: string): SpecialDay | null {
  let best: SpecialDay | null = null
  for (const d of days) {
    if (d.yearly || !parseDay(d.day) || daysBetween(d.day, today) <= 0) continue
    if (!best || d.day > best.day) best = d
  }
  return best
}

export interface Elapsed {
  years: number
  months: number
  days: number
}

function addMonthsClamped(key: string, months: number): string {
  const p = parseDay(key)!
  const index = p.year * 12 + (p.month - 1) + months
  const year = Math.floor(index / 12)
  const month = (index % 12) + 1
  return `${year}-${pad(month)}-${pad(Math.min(p.day, daysIn(year, month)))}`
}

/** Years, months and days from `from` to `to` (to >= from). A day that does not exist in the month is clamped (31 Jan + 1 month = 28 Feb). */
export function elapsedParts(from: string, to: string): Elapsed {
  const a = parseDay(from)
  const b = parseDay(to)
  if (!a || !b || daysBetween(from, to) < 0) return { years: 0, months: 0, days: 0 }
  let months = (b.year - a.year) * 12 + (b.month - a.month)
  if (addMonthsClamped(from, months) > to) months--
  const days = daysBetween(addMonthsClamped(from, months), to)
  return { years: Math.floor(months / 12), months: months % 12, days }
}

/** "12 gün kaldı" / "Yarın" / "Bugün!" */
export function countdownLabel(daysLeft: number): string {
  if (daysLeft <= 0) return 'Bugün!'
  if (daysLeft === 1) return 'Yarın'
  return `${daysLeft} gün kaldı`
}

/** "3 yıl 2 ay 14 gün önce": the past always says "önce", never "kaldı". */
export function elapsedLabel(from: string, to: string): string {
  const { years, months, days } = elapsedParts(from, to)
  const parts = [years && `${years} yıl`, months && `${months} ay`, days && `${days} gün`].filter(Boolean)
  return parts.length ? `${parts.join(' ')} önce` : 'Bugün'
}
