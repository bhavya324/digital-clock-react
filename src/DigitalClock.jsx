import { useEffect, useMemo, useState } from 'react'
import { formatDate, formatTime, getTimeZoneLabel } from './clockUtils.js'

const TIME_ZONES = [
  { label: 'Local time', value: Intl.DateTimeFormat().resolvedOptions().timeZone },
  { label: 'New Delhi', value: 'Asia/Kolkata' },
  { label: 'London', value: 'Europe/London' },
  { label: 'New York', value: 'America/New_York' },
  { label: 'Tokyo', value: 'Asia/Tokyo' },
]

function DigitalClock() {
  const [time, setTime] = useState(() => new Date())
  const [timeZone, setTimeZone] = useState(TIME_ZONES[0].value)
  const [use24Hour, setUse24Hour] = useState(false)

  useEffect(() => {
    const intervalId = window.setInterval(() => setTime(new Date()), 1000)
    return () => window.clearInterval(intervalId)
  }, [])

  const zoneLabel = useMemo(() => getTimeZoneLabel(timeZone, time), [timeZone, time])

  return (
    <section className="clock-card" aria-labelledby="clock-title">
      <div className="clock-card__header">
        <div>
          <p className="eyebrow">World clock</p>
          <h1 id="clock-title">Make every second count.</h1>
        </div>
        <span className="live-badge"><span aria-hidden="true" /> Live</span>
      </div>

      <div className="clock-display" aria-live="off" aria-atomic="true">
        <time dateTime={time.toISOString()}>{formatTime(time, timeZone, use24Hour)}</time>
        <p>{formatDate(time, timeZone)}</p>
      </div>

      <div className="clock-controls">
        <label>
          <span>Time zone</span>
          <select value={timeZone} onChange={(event) => setTimeZone(event.target.value)}>
            {TIME_ZONES.map((zone, index) => (
              <option key={`${zone.value}-${index}`} value={zone.value}>{zone.label}</option>
            ))}
          </select>
        </label>

        <button
          className="format-toggle"
          type="button"
          aria-pressed={use24Hour}
          onClick={() => setUse24Hour((current) => !current)}
        >
          <span>Time format</span>
          <strong>{use24Hour ? '24 hour' : '12 hour'}</strong>
        </button>
      </div>

      <p className="zone-caption">{zoneLabel}</p>
    </section>
  )
}

export default DigitalClock
