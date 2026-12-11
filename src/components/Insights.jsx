
import { useState } from 'react'

function Insights({ tasks = [], habits = [] }) {
  const [availableHours, setAvailableHours] = useState('4')
  const [aiReport, setAiReport] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const completedTasks = tasks.filter(item => item.completed).length
  const pendingTasks = tasks.length - completedTasks

  const completedHabits = habits.filter(item => item.completed).length
  const pendingHabits = habits.length - completedHabits

  const taskProgress = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0

  const habitProgress = habits.length
    ? Math.round((completedHabits / habits.length) * 100)
    : 0

  const totalPending = pendingTasks + pendingHabits

  let workload = 'Light'
  let workloadMessage = 'Your workload looks manageable. Keep building momentum!'
  let workloadColor = 'light'

  if (totalPending >= 3 && totalPending <= 5) {
    workload = 'Moderate'
    workloadMessage = 'You have several things to complete. Plan your time carefully.'
    workloadColor = 'moderate'
  } else if (totalPending > 5) {
    workload = 'Heavy'
    workloadMessage = 'You have many pending items. Focus on the most important ones first.'
    workloadColor = 'heavy'
  }

  const recommendations = []

  if (tasks.length === 0 && habits.length === 0) {
    recommendations.push('Start by adding a few tasks and habits to track your progress.')
  }

  if (pendingTasks > 0) {
    recommendations.push(`Choose one pending task and work on it for 25 minutes without distractions.`)
  }

  if (pendingHabits > 0) {
    recommendations.push('Try completing one small habit today to build consistency.')
  }

  if (taskProgress === 100 && tasks.length > 0) {
    recommendations.push('Excellent work! You have completed all your tasks.')
  }

  if (habitProgress === 100 && habits.length > 0) {
    recommendations.push('Amazing habit consistency! Keep following your routine.')
  }

  if (taskProgress < 50 && tasks.length > 0) {
    recommendations.push('Break large tasks into smaller steps to make them easier to finish.')
  }

  if (recommendations.length === 0) {
    recommendations.push('Keep tracking your progress and maintain a balanced routine.')
  }

  async function generateAIReport() {
    if (totalPending === 0) {
      setError('You have no pending tasks or habits. Add some activities to get a workload report.')
      setAiReport('')
      return
    }

    setLoading(true)
    setError('')
    setAiReport('')

    const pendingTaskNames = tasks
      .filter(item => !item.completed)
      .map(item => item.text || item.title || 'Untitled task')

    const pendingHabitNames = habits
      .filter(item => !item.completed)
      .map(item => item.text || item.title || item.name || 'Untitled habit')

    const prompt = `
You are LifeLens AI, an intelligent productivity and workload prediction assistant.

CURRENT USER PROGRESS:
Total tasks: ${tasks.length}
Completed tasks: ${completedTasks}
Pending tasks: ${pendingTasks}
Total habits: ${habits.length}
Completed habits: ${completedHabits}
Pending habits: ${pendingHabits}
Available time: ${availableHours} hours

PENDING TASKS:
${pendingTaskNames.length ? pendingTaskNames.join(', ') : 'No pending tasks'}

PENDING HABITS:
${pendingHabitNames.length ? pendingHabitNames.join(', ') : 'No pending habits'}

Create a personalized workload prediction report.

Include:
1. Workload level: Light, Moderate or Heavy.
2. A realistic estimate of how many pending tasks may fit into the available hours. Clearly state that task durations are unknown, so this is only an estimate.
3. Identify which activities may remain unfinished if time is limited.
4. Suggest a practical order for completing activities.
5. Give three ways to balance the workload.
6. Give one encouraging productivity tip.

Use simple English, clear headings and practical suggestions.
Do not claim to know deadlines or actual task durations.
`

    try {
      const result = await fetch('http://https://lifelensai-l786.onrender.com/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ problem: prompt, language: localStorage.getItem('lifelens-language') || 'en' }),
      })

      const data = await result.json()

      if (!result.ok) {
        throw new Error(data.error || 'Unable to generate workload report.')
      }

      if (!data.understanding || !Array.isArray(data.steps) || !data.tip) {
        throw new Error('The AI returned an incomplete report.')
      }

      setAiReport(
        `WORKLOAD ASSESSMENT\n\n${data.understanding}\n\nPREDICTIONS AND RECOMMENDATIONS\n\n${data.steps.map((step, index) => `${index + 1}. ${step}`).join('\n\n')}\n\nPRODUCTIVITY TIP\n\n${data.tip}`
      )
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Cannot connect to the AI backend. Please check that Flask is running.'
          : err.message
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="insights-section">

      <div className="insights-heading">
        <span className="section-tag">YOUR PERSONAL PROGRESS ✨</span>
        <h2>Personal Insights</h2>
        <p>Understand your productivity and discover ways to improve.</p>
      </div>

      {/* PROGRESS CARDS */}
      <div className="insights-stats">

        <div className="insight-card">
          <span>📝</span>
          <h3>{completedTasks}/{tasks.length}</h3>
          <p>Tasks Completed</p>
          <strong>{taskProgress}% Progress</strong>
        </div>

        <div className="insight-card">
          <span>🌱</span>
          <h3>{completedHabits}/{habits.length}</h3>
          <p>Habits Completed</p>
          <strong>{habitProgress}% Progress</strong>
        </div>

        <div className="insight-card">
          <span>⏳</span>
          <h3>{totalPending}</h3>
          <p>Pending Activities</p>
          <strong>Tasks + Habits</strong>
        </div>

      </div>

      {/* PROGRESS OVERVIEW */}
      <div className="insight-progress-panel">
        <h3>📊 Your Progress Overview</h3>

        <div className="insight-progress-item">
          <div>
            <strong>Task Completion</strong>
            <span>{taskProgress}%</span>
          </div>
          <div className="insight-progress-track">
            <div
              className="insight-progress-fill task-fill"
              style={{ width: `${taskProgress}%` }}
            />
          </div>
        </div>

        <div className="insight-progress-item">
          <div>
            <strong>Habit Completion</strong>
            <span>{habitProgress}%</span>
          </div>
          <div className="insight-progress-track">
            <div
              className="insight-progress-fill habit-fill"
              style={{ width: `${habitProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* PERSONALIZED RECOMMENDATIONS */}
      <div className="recommendations-panel">
        <h3>💡 Personalized Recommendations</h3>

        {recommendations.map((item, index) => (
          <div className="recommendation-item" key={index}>
            <span>✨</span>
            <p>{item}</p>
          </div>
        ))}
      </div>

      {/* WORKLOAD PREDICTION */}
      <div className={`workload-panel workload-${workloadColor}`}>
        <div className="workload-heading">
          <span>🔮 PREDICTIVE INSIGHTS</span>
          <h2>AI Workload Prediction</h2>
          <p>Understand your current workload and plan your activities.</p>
        </div>

        <div className="workload-status">
          <span className="workload-icon">
            {workload === 'Light' ? '🌤️' : workload === 'Moderate' ? '⛅' : '🔥'}
          </span>

          <div>
            <small>YOUR CURRENT WORKLOAD</small>
            <h3>{workload} Workload</h3>
            <p>{workloadMessage}</p>
          </div>
        </div>

        <div className="workload-numbers">
          <div>
            <strong>{pendingTasks}</strong>
            <span>Pending Tasks</span>
          </div>

          <div>
            <strong>{pendingHabits}</strong>
            <span>Pending Habits</span>
          </div>

          <div>
            <strong>{totalPending}</strong>
            <span>Total Pending</span>
          </div>
        </div>

        <div className="workload-advice">
          <h3>🎯 Workload Balancing Tips</h3>
          <p>1. Complete important tasks before smaller activities.</p>
          <p>2. Divide large tasks into smaller steps.</p>
          <p>3. Take short breaks to maintain focus.</p>
        </div>
      </div>

      {/* AI WORKLOAD REPORT */}
      <div className="ai-workload-coach">

        <div className="workload-heading">
          <span>🤖 GEMINI AI POWERED</span>
          <h2>Personalized AI Workload Report</h2>
          <p>Let AI analyze your pending activities and available time.</p>
        </div>

        <div className="workload-hours">
          <label htmlFor="insight-hours">
            ⏰ How many hours are available today?
          </label>

          <select
            id="insight-hours"
            value={availableHours}
            onChange={e => {
              setAvailableHours(e.target.value)
              setAiReport('')
            }}
          >
            <option value="1">1 Hour</option>
            <option value="2">2 Hours</option>
            <option value="3">3 Hours</option>
            <option value="4">4 Hours</option>
            <option value="5">5 Hours</option>
            <option value="6">6 Hours</option>
            <option value="7">7 Hours</option>
            <option value="8">8 Hours</option>
            <option value="10">10 Hours</option>
          </select>
        </div>

        <button
          className="workload-ai-button"
          onClick={generateAIReport}
          disabled={loading}
        >
          {loading
            ? '🤖 Analyzing Your Workload...'
            : '✨ Generate AI Workload Prediction'}
        </button>

        {error && (
          <p className="workload-error">⚠️ {error}</p>
        )}

        {aiReport && (
          <div className="workload-ai-result">
            <h3>📋 Your Personalized AI Report</h3>
            <pre>{aiReport}</pre>
          </div>
        )}

      </div>

    </section>
  )
}

export default Insights
