import { useCallback, useEffect, useMemo, useState } from 'react'
import { listSpecialDays, type SpecialDay } from '../api/calendar'
import { longDate } from '../calendar/calendarMath'
import SpecialDaysDialog from '../components/calendar/SpecialDaysDialog'
import SpecialIcon from '../components/calendar/SpecialIcon'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { countdownLabel, elapsedLabel, istanbulDay, pickLatestPast, pickUpcoming } from './specialDayCount'
import './specialDays.css'

/** Within this many days the upcoming day is the highlight of the page; further away it stays quiet. */
const NEAR_DAYS = 30

type Load = { state: 'loading' } | { state: 'error' } | { state: 'ready'; days: SpecialDay[] }

/**
 * The next special day as a quiet typographic counter. No streaks, scores or nagging: with nothing to count there is
 * one gentle link, and a failed request never blocks the rest of the home page.
 */
export default function SpecialDayCard() {
  const [load, setLoad] = useState<Load>({ state: 'loading' })
  const [managing, setManaging] = useState(false)
  const reduced = useReducedMotion()
  const today = istanbulDay(new Date())

  const reload = useCallback(() => {
    listSpecialDays().then(
      (days) => setLoad({ state: 'ready', days }),
      () => setLoad({ state: 'error' }),
    )
  }, [])
  useEffect(reload, [reload])

  const days = load.state === 'ready' ? load.days : null
  const upcoming = useMemo(() => (days ? pickUpcoming(days, today) : null), [days, today])
  const past = useMemo(() => (days && !upcoming ? pickLatestPast(days, today) : null), [days, upcoming, today])

  if (load.state === 'loading') return null
  if (load.state === 'error') {
    return (
      <p className="specday specday--quiet" role="status">
        Özel günlerin şu an okunamadı.{' '}
        <button type="button" className="specday__link" onClick={() => { setLoad({ state: 'loading' }); reload() }}>Tekrar dene</button>
      </p>
    )
  }

  const dialog = managing && <SpecialDaysDialog onChanged={reload} onClose={() => setManaging(false)} />

  if (!upcoming) {
    return (
      <section className="specday specday--quiet memhome__rise" aria-label="Özel günler">
        {past ? (
          <p className="specday__line">
            <SpecialIcon icon={past.icon} /> <span className="specday__title">{past.title}</span> · {elapsedLabel(past.day, today)}
          </p>
        ) : null}
        <button type="button" className="specday__link" onClick={() => setManaging(true)}>
          {days && days.length > 0 ? 'Özel günler' : 'İlk özel gününü ekle'}
        </button>
        {dialog}
      </section>
    )
  }

  const { day, daysLeft, years, date } = upcoming
  const isToday = daysLeft === 0
  const near = daysLeft <= NEAR_DAYS
  const cls = ['specday', 'memhome__rise', near ? 'specday--near' : 'specday--calm', isToday && !reduced ? 'specday--celebrate' : '']
    .filter(Boolean).join(' ')
  const note = years > 0 ? `${years}. yıl dönümü` : null

  return (
    <section className={cls} aria-label="Yaklaşan özel gün">
      <p className="specday__eyebrow">{isToday ? 'Bugün' : 'Yaklaşan özel gün'}</p>
      <div className="specday__body">
        <span className="specday__icon"><SpecialIcon icon={day.icon} size={22} /></span>
        <div className="specday__text">
          <h2 className="specday__title">{day.title}</h2>
          <p className="specday__date">{longDate(date)}{note ? ` · ${note}` : ''}</p>
        </div>
        <p className="specday__count" aria-live="polite">
          {isToday || daysLeft === 1 ? (
            <span className="specday__word">{countdownLabel(daysLeft)}</span>
          ) : (
            <>
              <span className="specday__num">{daysLeft}</span>
              <span className="specday__unit">gün kaldı</span>
            </>
          )}
        </p>
      </div>
      <button type="button" className="specday__link" onClick={() => setManaging(true)}>Özel günler</button>
      {dialog}
    </section>
  )
}
