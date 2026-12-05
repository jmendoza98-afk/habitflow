import { useState } from 'react'
import { COLOR_MAP, pastDays } from '../data/habits'
import { calcStreak, calcRate } from '../hooks/useHabits'
import { HabitStats } from './HabitStats'
import styles from './HabitCard.module.css'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function HabitCard({ habit, today, onToggle, onToggleDay, onDelete }) {
  const [isStatsOpen, setIsStatsOpen] = useState(false)

  const { completions, color: habitColor, emoji, name, description, scheduledDays = [] } = habit
  const color = COLOR_MAP[habitColor]
  const isCompleteToday = Boolean(completions[today])
  const streak = calcStreak(completions)
  const completionRate = calcRate(completions)
  const recentDays = pastDays(7)
  const hasDescription = Boolean(description)
  const hasScheduledDays = scheduledDays.length > 0

  const handleOpenStats = () => setIsStatsOpen(true)
  const handleCloseStats = () => setIsStatsOpen(false)

  return (
    <>
      <div
        className={`${styles.card} ${isCompleteToday ? styles.done : ''}`}
        style={{ '--color': color.hex, '--light': color.light }}
      >
        <div className={styles.top}>
          <div className={styles.left} onClick={handleOpenStats} style={{ cursor: 'pointer' }}>
            <span className={styles.emoji}>{emoji}</span>
            <div className={styles.info}>
              <span className={styles.name}>{name}</span>
              {hasDescription && <span className={styles.desc}>{description}</span>}
            </div>
          </div>

          <div className={styles.actions}>
            <button
              className={`${styles.check} ${isCompleteToday ? styles.checked : ''}`}
              onClick={() => onToggle(habit.id)}
            >
              {isCompleteToday ? '✓' : ''}
            </button>
            <button className={styles.statsBtn} onClick={handleOpenStats}>📊</button>
            <button className={styles.del} onClick={() => onDelete(habit.id)}>✕</button>
          </div>
        </div>

        {hasScheduledDays && (
          <div className={styles.scheduledDays}>
            {DAYS.map(day => {
              const isScheduled = scheduledDays.includes(day)

              return (
                <span
                  key={day}
                  className={`${styles.dayPill} ${isScheduled ? styles.dayPillActive : ''}`}
                >
                  {day}
                </span>
              )
            })}
          </div>
        )}

        <div className={styles.dots}>
            {last7.map(d => (
              <div key={d} className={styles.dotCol} onClick={() => onToggleDay(habit.id, d)}>
            <div
              className={`${styles.dot} ${habit.completions[d] ? styles.dotFilled : ''} ${styles.dotClickable}`}
           title={d}
             />
             <span className={`${styles.dotLabel} ${d === today ? styles.dotLabelToday : ''}`}>
              {DAY_NAMES[new Date(d + 'T12:00:00').getDay()]}
            </span>
            </div>
              ))}
          </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statVal} style={{ color: color.hex }}>{streak}</span>
            <span className={styles.statLabel}>day streak</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal} style={{ color: color.hex }}>{completionRate}%</span>
            <span className={styles.statLabel}>30-day rate</span>
          </div>
          <div className={styles.progressWrap}>
            <div className={styles.progressTrack}>
              <div className={styles.progressFill} style={{ width: `${completionRate}%` }} />
            </div>
          </div>
        </div>
      </div>

      {isStatsOpen && <HabitStats habit={habit} onClose={handleCloseStats} />}
    </>
  )
}