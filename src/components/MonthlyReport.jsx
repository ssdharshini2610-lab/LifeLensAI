
import { useMemo } from 'react'

function MonthlyReport({ tasks = [], habits = [] }) {
  const today = new Date()
  const year = today.getFullYear()
  const month = today.getMonth()

  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const monthlyData = useMemo(() => {
    return Array.from({ length: daysInMonth }, (_, index) => {
      const date = new Date(year, month, index + 1)
      const dateKey = date.toLocaleDateString('en-CA')

      const completed = tasks.filter(task => {
        if (!task.completed || !task.completedAt) return false

        return new Date(task.completedAt).toLocaleDateString('en-CA') === dateKey
      }).length

      return {
        day: index + 1,
        completed
      }
    })
  }, [tasks, daysInMonth, year, month])

  const monthlyCompleted = monthlyData.reduce(
    (total, day) => total + day.completed, 0
  )

  const activeDays = monthlyData.filter(
    day => day.completed > 0
  ).length

  const completedHabits = habits.filter(
    habit => habit.completed
  ).length

  const bestDay = monthlyData.reduce(
    (best, day) => day.completed > best.completed ? day : best,
    { day: '-', completed: 0 }
  )

  const taskProgress = tasks.length
    ? Math.round(
        (tasks.filter(task => task.completed).length / tasks.length) * 100
      )
    : 0

  const monthName = today.toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric'
  })

  const maxCompleted = Math.max(
    ...monthlyData.map(day => day.completed),
    1
  )

  return (
    <section className="monthly-report-section">
      <div className="monthly-heading">
        <span className="section-tag">TRACK YOUR GROWTH ✨</span>
        <h2>Monthly Productivity Analytics</h2>
        <p>Your productivity overview for {monthName}.</p>
      </div>

      <div className="monthly-container">

        <div className="monthly-stats">
          <div className="monthly-stat">
            <span>✅</span>
            <h3>{monthlyCompleted}</h3>
            <p>Tasks Completed This Month</p>
          </div>

          <div className="monthly-stat">
            <span>📅</span>
            <h3>{activeDays}</h3>
            <p>Active Days</p>
          </div>

          <div className="monthly-stat">
            <span>🌱</span>
            <h3>{completedHabits}</h3>
            <p>Habits Currently Completed</p>
          </div>

          <div className="monthly-stat">
            <span>🏆</span>
            <h3>
              {bestDay.completed > 0 ? bestDay.day : '—'}
            </h3>
            <p>Most Productive Date</p>
          </div>
        </div>

        <div className="monthly-progress">
          <div className="monthly-progress-heading">
            <h3>Overall Task Progress</h3>
            <strong>{taskProgress}%</strong>
          </div>

          <div className="monthly-progress-track">
            <div
              className="monthly-progress-fill"
              style={{ width: `${taskProgress}%` }}
            />
          </div>
        </div>

        <div className="monthly-chart">
          <h3>📊 Daily Task Completion</h3>

          <div className="monthly-bars">
            {monthlyData.map(day => (
              <div className="monthly-bar-item" key={day.day}>
                <div
                  className="monthly-bar"
                  style={{
                    height: `${(day.completed / maxCompleted) * 100}%`
                  }}
                  title={`${day.day}: ${day.completed} tasks`}
                />
                {day.day % 5 === 0 || day.day === 1 || day.day === daysInMonth
                  ? <small>{day.day}</small>
                  : <small> </small>}
              </div>
            ))}
          </div>
        </div>

        <div className="monthly-message">
          <span>💡</span>
          <div>
            <h3>Monthly Motivation</h3>
            <p>
              {monthlyCompleted > 0
                ? `You completed ${monthlyCompleted} tasks this month. Keep building your consistency!`
                : 'Start completing tasks today to build your monthly productivity record!'}
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default MonthlyReport
