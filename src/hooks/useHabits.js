import { useState, useCallback, useRef } from 'react'
import { SEED_HABITS, todayStr, pastDays } from '../data/habits'

const STORAGE_KEY = 'habitflow_habits'
const DAY_NAMES   = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : SEED_HABITS
  } catch {
    return SEED_HABITS
  }
}

function save(habits) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
}

function getNextId(habits) {
  return habits.length > 0 ? Math.max(...habits.map(h => h.id)) + 1 : 1
}

// Count how many days in a row this habit has been completed, starting today.
export function calcStreak(completions) {
  let streak = 0
  const today = new Date()
  for (let i = 0; i < 365; i++) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    const key = d.toISOString().slice(0, 10)
    if (completions[key]) streak++
    else break
  }
  return streak
}

// Calculate how often this habit was completed over the last 30 days.
export function calcRate(completions) {
  const days = pastDays(30)
  const done = days.filter(d => completions[d]).length
  return Math.round((done / 30) * 100)
}

// Prepare the week's chart data. Using noon helps prevent timezone mix-ups.
export function weekData(habits) {
  return pastDays(7).map(date => {
    const d         = new Date(date + 'T12:00:00')
    const dayName   = DAY_NAMES[d.getDay()]
    const label     = d.toLocaleDateString('en-US', { weekday: 'short' })
    const scheduled = habits.filter(h => !h.scheduledDays || h.scheduledDays.includes(dayName))
    const count     = scheduled.filter(h => h.completions[date]).length
    return { date, label, count, total: scheduled.length }
  })
}

export function useHabits() {
  const [habits, setHabits] = useState(() => load())
  const nextId = useRef(getNextId(load()))

  const today    = todayStr()
  const now      = new Date()
  const todayDay = DAY_NAMES[now.getDay()]

  // Keep the main screen focused on habits scheduled for today.
  const todayHabits = habits.filter(h =>
    !h.scheduledDays || h.scheduledDays.includes(todayDay)
  )

  function updateHabits(updater) {
    setHabits(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      save(next)
      return next
    })
  }

  // Let users tap a dot to mark a habit complete or undo it for any date.
  const toggleDay = useCallback((id, date) => {
    updateHabits(prev => prev.map(h => {
      if (h.id !== id) return h
      const was = !!h.completions[date]
      return { ...h, completions: { ...h.completions, [date]: !was } }
    }))
  }, [])

  const toggleToday = useCallback((id) => {
    toggleDay(id, today)
  }, [today, toggleDay])

  const addHabit = useCallback((data) => {
    const habit = { id: nextId.current++, ...data, completions: {}, createdAt: today }
    updateHabits(prev => {
      const updated = [habit, ...prev]
      save(updated)
      return updated
    })
  }, [today])

  const deleteHabit = useCallback((id) => {
    updateHabits(prev => {
      const updated = prev.filter(h => h.id !== id)
      save(updated)
      return updated
    })
  }, [])

  const completedToday = todayHabits.filter(h => h.completions[today]).length
  const totalHabits    = todayHabits.length
  const overallRate    = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0

  return {
    habits: todayHabits,
    allHabits: habits,
    today,
    todayDay,
    completedToday,
    totalHabits,
    overallRate,
    toggleDay,
    toggleToday,
    addHabit,
    deleteHabit,
  }
}