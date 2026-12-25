import { describe, expect, it } from 'vitest'
import type { SpecialDay } from '../api/calendar'
import {
  countdownLabel, daysBetween, elapsedLabel, elapsedParts, istanbulDay, nextOccurrence, pickLatestPast, pickUpcoming,
} from './specialDayCount'

const day = (id: string, d: string, over: Partial<SpecialDay> = {}): SpecialDay => ({ id, title: id, day: d, icon: 'heart', yearly: true, ...over })

describe('istanbulDay', () => {
  it('uses the Istanbul calendar day, not the device or UTC day', () => {
    // 21:30 UTC on 14 Feb is already 00:30 on 15 Feb in Istanbul (UTC+3)
    expect(istanbulDay(new Date('2026-02-14T21:30:00Z'))).toBe('2026-02-15')
    expect(istanbulDay(new Date('2026-02-14T20:59:00Z'))).toBe('2026-02-14')
  })
})

describe('daysBetween', () => {
  it('counts calendar days without daylight-saving drift', () => {
    expect(daysBetween('2026-03-28', '2026-03-30')).toBe(2)
    expect(daysBetween('2026-10-24', '2026-10-26')).toBe(2)
    expect(daysBetween('2026-12-31', '2027-01-01')).toBe(1)
    expect(daysBetween('2026-05-05', '2026-05-05')).toBe(0)
    expect(daysBetween('2026-05-05', '2026-05-01')).toBe(-4)
  })
})

describe('nextOccurrence', () => {
  it('is today when the yearly day is today', () => {
    const o = nextOccurrence(day('a', '2020-06-10'), '2026-06-10')
    expect(o).toMatchObject({ date: '2026-06-10', daysLeft: 0, years: 6 })
  })
  it('rolls over to next year when this year already passed', () => {
    const o = nextOccurrence(day('a', '2020-06-10'), '2026-06-11')
    expect(o).toMatchObject({ date: '2027-06-10', daysLeft: 364, years: 7 })
  })
  it('keeps the first occurrence when it is still ahead', () => {
    expect(nextOccurrence(day('a', '2027-02-01'), '2026-12-01')).toMatchObject({ date: '2027-02-01', daysLeft: 62, years: 0 })
  })
  it('puts 29 February on 28 February in other years, like the calendar', () => {
    expect(nextOccurrence(day('a', '2024-02-29'), '2026-01-01')).toMatchObject({ date: '2026-02-28', years: 2 })
    expect(nextOccurrence(day('a', '2024-02-29'), '2028-01-01')).toMatchObject({ date: '2028-02-29', years: 4 })
    expect(nextOccurrence(day('a', '2024-02-29'), '2026-03-01')).toMatchObject({ date: '2027-02-28', years: 3 })
  })
  it('one-off days: ahead or today only', () => {
    const one = day('a', '2026-07-01', { yearly: false })
    expect(nextOccurrence(one, '2026-06-01')).toMatchObject({ date: '2026-07-01', daysLeft: 30, years: 0 })
    expect(nextOccurrence(one, '2026-07-01')).toMatchObject({ daysLeft: 0 })
    expect(nextOccurrence(one, '2026-07-02')).toBeNull()
  })
  it('ignores an invalid date', () => {
    expect(nextOccurrence(day('a', 'nope'), '2026-01-01')).toBeNull()
  })
})

describe('pickUpcoming', () => {
  it('returns null for an empty list', () => {
    expect(pickUpcoming([], '2026-01-01')).toBeNull()
  })
  it('picks the nearest, ties by title', () => {
    const picked = pickUpcoming([day('b', '2020-03-01'), day('a', '2021-03-01'), day('c', '2020-02-01')], '2026-02-15')
    expect(picked?.day.id).toBe('a')
    expect(picked?.daysLeft).toBe(14)
  })
  it('skips finished one-off days', () => {
    expect(pickUpcoming([day('a', '2020-01-01', { yearly: false })], '2026-01-01')).toBeNull()
  })
})

describe('pickLatestPast', () => {
  it('returns the most recent finished one-off day', () => {
    const p = pickLatestPast([day('a', '2020-01-01', { yearly: false }), day('b', '2025-01-01', { yearly: false }), day('c', '2020-01-01')], '2026-01-01')
    expect(p?.id).toBe('b')
  })
  it('is null when nothing finished', () => {
    expect(pickLatestPast([day('c', '2020-01-01')], '2026-01-01')).toBeNull()
  })
})

describe('elapsedParts', () => {
  it('splits into years, months and days', () => {
    expect(elapsedParts('2023-01-01', '2026-03-15')).toEqual({ years: 3, months: 2, days: 14 })
  })
  it('handles month-end overflow (31 Jan to 1 Mar)', () => {
    expect(elapsedParts('2026-01-31', '2026-03-01')).toEqual({ years: 0, months: 1, days: 1 })
  })
  it('handles a 29 February start', () => {
    expect(elapsedParts('2024-02-29', '2025-03-01')).toEqual({ years: 1, months: 0, days: 1 })
    expect(elapsedParts('2024-02-29', '2028-02-29')).toEqual({ years: 4, months: 0, days: 0 })
  })
  it('is zero on the same day', () => {
    expect(elapsedParts('2026-05-05', '2026-05-05')).toEqual({ years: 0, months: 0, days: 0 })
  })
})

describe('labels', () => {
  it('countdown wording', () => {
    expect(countdownLabel(0)).toBe('Bugün!')
    expect(countdownLabel(1)).toBe('Yarın')
    expect(countdownLabel(12)).toBe('12 gün kaldı')
  })
  it('elapsed wording differs from the countdown and skips zero units', () => {
    expect(elapsedLabel('2023-01-01', '2026-03-15')).toBe('3 yıl 2 ay 14 gün önce')
    expect(elapsedLabel('2026-03-14', '2026-03-15')).toBe('1 gün önce')
    expect(elapsedLabel('2026-03-15', '2026-03-15')).toBe('Bugün')
    expect(elapsedLabel('2025-03-15', '2026-03-15')).toBe('1 yıl önce')
  })
})
