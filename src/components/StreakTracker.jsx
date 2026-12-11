
import { useEffect, useState } from 'react'

function getToday() {
  return new Date().toLocaleDateString('en-CA')
}

function getPreviousDate(date) {
  const previous = new Date(`${date}T12:00:00`)
  previous.setDate(previous.getDate() - 1)
  return previous.toLocaleDateString('en-CA')
}

function calculateStreak(dates) {
  const completedDates = new Set(dates)
  let current = getToday()

  if (!completedDates.has(current)) {
    current = getPreviousDate(current)
  }

  let streak = 0

  while (completedDates.has(current)) {
    streak++
    current = getPreviousDate(current)
  }

  return streak
}

function StreakTracker() {
  const [dates, setDates] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('lifelens-streaks')) || []
    } catch {
      return []
    }
  })

  const today = getToday()
  const checkedToday = dates.includes(today)

  useEffect(() => {
    localStorage.setItem('lifelens-streaks', JSON.stringify(dates))
  }, [dates])

  const currentStreak = calculateStreak(dates)

  function markToday() {
    if (checkedToday) return

    setDates(previous => [...previous, today])
  }

  function getLongestStreak() {
    const sortedDates = [...dates].sort()
    let longest = 0
    let count = 0
    let previous = null

    sortedDates.forEach(date => {
      if (previous && getPreviousDate(date) === previous) {
        count++
      } else {
        count = 1
      }

      longest = Math.max(longest, count)
      previous = date
    })

    return longest
  }

  const longestStreak = getLongestStreak()

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const weekDates = Array.from({ length: 7 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - index))
    return date.toLocaleDateString('en-CA')
  })

  return (
    <section className="streak-section">
      <div className="streak-heading">
        <span className="section-tag">BUILD YOUR CONSISTENCY ✨</span>
        <h2>Daily Streak Tracker</h2>
        <p>Small steps every day create amazing results.</p>
      </div>

      <div className="streak-container">
        <div className="streak-stats">
          <div className="streak-stat current">
            <span>🔥</span>
            <h3>{currentStreak}</h3>
            <p>Current Streak</p>
          </div>

          <div className="streak-stat longest">
            <span>🏆</span>
            <h3>{longestStreak}</h3>
            <p>Longest Streak</p>
          </div>

          <div className="streak-stat total">
            <span>⭐</span>
            <h3>{dates.length}</h3>
            <p>Total Active Days</p>
          </div>
        </div>

        <div className="streak-calendar">
          <h3>📅 Your Last 7 Days</h3>

          <div className="streak-days">
            {weekDates.map((date, index) => {
              const completed = dates.includes(date)

              return (
                <div className="streak-day" key={date}>
                  <span>{weekDays[new Date(`${date}T12:00:00`).getDay()]}</span>
                  <div className={completed ? 'day-circle completed-day' : 'day-circle'}>
                    {completed ? '✓' : new Date(`${date}T12:00:00`).getDate()}
                  </div>
                  <small>{date === today ? 'Today' : ''}</small>
                </div>
              )
            })}
          </div>
        </div>

        <div className="streak-checkin">
          <span>{checkedToday ? '🎉' : '🌱'}</span>
          <h3>
            {checkedToday
              ? 'You checked in today!'
              : 'Have you completed your daily goals?'}
          </h3>
          <p>
            {checkedToday
              ? 'Amazing! Keep your consistency going.'
              : 'Mark your daily progress and build your streak.'}
          </p>

          <button
            onClick={markToday}
            disabled={checkedToday}
          >
            {checkedToday ? '✓ Completed Today' : '🔥 Complete Daily Check-in'}
          </button>
        </div>
      </div>
    </section>
  )
}

export default StreakTracker
