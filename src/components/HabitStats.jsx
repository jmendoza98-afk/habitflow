import { COLOR_MAP, pastDays } from '../data/habits'
import { calcStreak, calcRate } from '../hooks/useHabits'
import styles from './HabitStats.module.css'

// builds the 90-day grid data
function getHeatmap(completions) {
  return pastDays(90).map(date => ({
    date,
    done: !!completions[date],
    day: new Date(date + 'T00:00:00').getDate(),
  }))
}

// chunk flat array into rows of 7
function toWeeks(days) {
  const weeks = []
  let week = []
  days.forEach((d, i) => {
    week.push(d)
    if (week.length === 7 || i === days.length - 1) {
      weeks.push(week)
      week = []
    }
  })
  return weeks
}

function getBestStreak(heatmap) {
  let best = 0
  let cur  = 0
  heatmap.forEach(d => {
    cur  = d.done ? cur + 1 : 0
    best = Math.max(best, cur)
  })
  return best
}

function StatPill({ label, value, color }) {
  return (
    <div className={styles.stat} style={{ background: `${color}18`, borderColor: `${color}33` }}>
      <span className={styles.statVal} style={{ color }}>{value}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  )
}

function Heatmap({ weeks, color }) {
  return (
    <div className={styles.heatmapSection}>
      <span className={styles.heatmapTitle}>Your last 90 days</span>
      <div className={styles.heatmap}>
        {weeks.map((week, wi) => (
          <div key={wi} className={styles.week}>
            {week.map((day, di) => (
              <div
                key={di}
                className={`${styles.cell} ${day.done ? styles.cellDone : ''}`}
                style={day.done ? { background: color } : {}}
                title={`${day.date} — ${day.done ? '✓' : '✗'}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className={styles.heatmapLegend}>
        <span>Less</span>
        <div className={styles.legendDots}>
          {['06', '44', '88', 'ff'].map(op => (
            <div key={op} className={styles.legendDot} style={{ background: op === '06' ? 'rgba(255,255,255,0.06)' : `${color}${op}` }} />
          ))}
        </div>
        <span>More</span>
      </div>
    </div>
  )
}

function ScheduledDays({ days, color }) {
  return (
    <div className={styles.scheduledSection}>
      <span className={styles.heatmapTitle}>Your routine</span>
      <div className={styles.scheduledDays}>
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => {
          const active = days.includes(day)
          return (
            <span
              key={day}
              className={`${styles.dayPill} ${active ? styles.dayActive : ''}`}
              style={active ? { background: `${color}22`, color, borderColor: `${color}55` } : {}}
            >
              {day}
            </span>
          )
        })}
      </div>
    </div>
  )
}

export function HabitStats({ habit, onClose }) {
  const color   = COLOR_MAP[habit.color]
  const streak  = calcStreak(habit.completions)
  const rate    = calcRate(habit.completions)
  const heatmap = getHeatmap(habit.completions)
  const weeks   = toWeeks(heatmap)
  const best    = getBestStreak(heatmap)
  const total   = heatmap.filter(d => d.done).length

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} style={{ '--color': color.hex }}>

        <div className={styles.header}>
          <div className={styles.titleRow}>
            <span className={styles.emoji}>{habit.emoji}</span>
            <div>
              <h2 className={styles.name}>{habit.name}</h2>
              {habit.description && <p className={styles.desc}>{habit.description}</p>}
            </div>
          </div>
          <button className={styles.close} onClick={onClose}>✕</button>
        </div>

        <div className={styles.stats}>
          {[
            { label: 'Your current streak', value: streak },
            { label: 'Your longest streak', value: best },
            { label: '30-day completion rate', value: `${rate}%` },
            { label: 'Days completed', value: total },
          ].map(stat => (
            <StatPill key={stat.label} {...stat} color={color.hex} />
          ))}
        </div>

        <Heatmap weeks={weeks} color={color.hex} />

        {habit.scheduledDays && (
          <ScheduledDays days={habit.scheduledDays} color={color.hex} />
        )}

      </div>
    </div>
  )
}