
import { useState } from 'react'

function WeeklyReport({ tasks = [], habits = [] }) {
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const today = new Date()

  const weekDates = Array.from({ length: 7 }, (_, index) => {
    const date = new Date()
    date.setDate(today.getDate() - (6 - index))
    return date
  })

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const dailyData = weekDates.map(date => {
    const dateKey = date.toLocaleDateString('en-CA')

    const completed = tasks.filter(task => {
  if (!task.completed || !task.completedAt) return false

  return new Date(task.completedAt).toLocaleDateString('en-CA') === dateKey
}).length
    return {
      day: dayNames[date.getDay()],
      completed
    }
  })

  const weeklyCompleted = dailyData.reduce(
    (total, day) => total + day.completed, 0
  )

  const completedHabits = habits.filter(habit => habit.completed).length

  const bestDay = dailyData.reduce(
    (best, day) => day.completed > best.completed ? day : best,
    { day: 'No activity', completed: 0 }
  )

  async function generateReport() {
    setLoading(true)
    setError('')
    setReport(null)

    const prompt = `
      Create a weekly productivity improvement report.
      Tasks completed this week: ${weeklyCompleted}.
      Total current tasks: ${tasks.length}.
      Habits completed currently: ${completedHabits}.
      Total habits: ${habits.length}.
      Daily task completion: ${JSON.stringify(dailyData)}.

      Give a short weekly performance assessment,
      three practical improvement suggestions,
      and one encouraging productivity tip.
      Clearly mention that historical data may be incomplete.
    `

    try {
      const response = await fetch('http://https://lifelensai-l786.onrender.com/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problem: prompt, language: localStorage.getItem('lifelens-language') || 'en' })
      })

      if (!response.ok) {
        throw new Error('Unable to generate the weekly report.')
      }

      const data = await response.json()
      setReport(data)
    } catch (err) {
      setError('Could not connect to the AI assistant. Check your backend.')
    } finally {
      setLoading(false)
    }
  }

  const maxCompleted = Math.max(...dailyData.map(day => day.completed), 1)

  return (
    <section className="weekly-report-section">
      <div className="weekly-report-heading">
        <span className="section-tag">YOUR WEEKLY JOURNEY ✨</span>
        <h2>Weekly Productivity Report</h2>
        <p>Review your progress and plan a better week.</p>
      </div>

      <div className="weekly-report-container">
        <div className="weekly-summary-grid">
          <div className="weekly-stat">
            <span>✅</span>
            <h3>{weeklyCompleted}</h3>
            <p>Tasks Completed This Week</p>
          </div>

          <div className="weekly-stat">
            <span>🌱</span>
            <h3>{completedHabits}</h3>
            <p>Habits Currently Completed</p>
          </div>

          <div className="weekly-stat">
            <span>🏆</span>
            <h3>{bestDay.completed > 0 ? bestDay.day : '—'}</h3>
            <p>Best Recorded Day</p>
          </div>
        </div>

        <div className="weekly-chart">
          <h3>📊 Daily Task Activity</h3>

          <div className="weekly-bars">
            {dailyData.map((day, index) => (
              <div className="weekly-bar-item" key={index}>
                <strong>{day.completed}</strong>
                <div className="weekly-bar-track">
                  <div
                    className="weekly-bar-fill"
                    style={{
                      height: `${(day.completed / maxCompleted) * 100}%`
                    }}
                  />
                </div>
                <small>{day.day}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="weekly-ai">
          <h3>🤖 AI Weekly Coach</h3>
          <p>Get personalized suggestions based on your productivity data.</p>

          <button onClick={generateReport} disabled={loading}>
            {loading ? 'Generating Report...' : '✨ Generate AI Weekly Report'}
          </button>

          {error && <p className="weekly-error">{error}</p>}

          {report && (
            <div className="weekly-ai-result">
              <h4>📋 Weekly Assessment</h4>
              <p>{report.understanding}</p>

              <h4>💡 Improvement Suggestions</h4>
              <ol>
                {report.steps?.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>

              <h4>🌟 Productivity Tip</h4>
              <p>{report.tip}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default WeeklyReport
