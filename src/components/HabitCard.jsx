import { useState } from 'react'
import { COLOR_MAP, pastDays } from '../data/habits'
import { calcStreak, calcRate } from '../hooks/useHabits'
import { HabitStats } from './HabitStats'
import styles from './HabitCard.module.css'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export function HabitCard({ habit, today, onToggle, onToggleDay, onDelete }) {
  const [showStats, setShowStats] = useState(false)

  const { completions } = habit
  const color = COLOR_MAP[habit.color]
  const isCompleteToday = Boolean(completions[today])
  const streak = calcStreak(completions)
  const completionRate = calcRate(completions)
  const recentDays = pastDays(7)

  return (
    <>
      <div
        className={`${styles.card} ${isCompleteToday ? styles.done : ''}`}
        style={{ '--color': color.hex, '--light': color.light }}
      >
        {/* Habit details and actions */}
        <div className={styles.top}>
          <div className={styles.left} onClick={() => setShowStats(true)} style={{ cursor: 'pointer' }}>
            <span className={styles.emoji}>{habit.emoji}</span>
            <div className={styles.info}>
              <span className={styles.name}>{habit.name}</span>
              {habit.description && <span className={styles.desc}>{habit.description}</span>}
            </div>
          </div>

          <div className={styles.actions}>
            <button
              className={`${styles.check} ${isCompleteToday ? styles.checked : ''}`}
              onClick={() => onToggle(habit.id)}
            >
              {isCompleteToday ? '✓' : ''}
            </button>
            <button className={styles.statsBtn} onClick={() => setShowStats(true)}>📊</button>
            <button className={styles.del} onClick={() => onDelete(habit.id)}>✕</button>
          </div>
        </div>

        {/* Days when this habit is scheduled */}
        {habit.scheduledDays && (
          <div className={styles.scheduledDays}>
            {DAYS.map(day => (
              <span
                key={day}
                className={`${styles.dayPill} ${habit.scheduledDays.includes(day) ? styles.dayPillActive : ''}`}
              >
                {day}
              </span>
            ))}
          </div>
        )}

        {/* Recent completion history; select a dot to change that day */}
        <div className={styles.dots}>
          {recentDays.map(day => (
            <div
              key={day}
              className={`${styles.dot} ${completions[day] ? styles.dotFilled : ''} ${styles.dotClickable}`}
              title={day}
              onClick={() => onToggleDay(habit.id, day)}
            />
          ))}
        </div>

        {/* Current streak and completion rate */}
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

      {showStats && <HabitStats habit={habit} onClose={() => setShowStats(false)} />}
    </>
  )
}