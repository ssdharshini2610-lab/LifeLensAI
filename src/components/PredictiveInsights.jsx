
import { useState } from 'react'

function PredictiveInsights({ tasks = [], habits = [] }) {
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function generatePrediction() {
    setLoading(true)
    setError('')
    setPrediction(null)

    const completedTasks = tasks.filter(task => task.completed).length
    const pendingTasks = tasks.filter(task => !task.completed)
    const overdueTasks = pendingTasks.filter(task =>
      task.dueDate && new Date(task.dueDate) < new Date(new Date().toDateString())
    )

    const completedHabits = habits.filter(
      habit => habit.completed || habit.done
    ).length

    const prompt = `
You are LifeLens AI, an intelligent productivity prediction assistant.

Analyze this user's productivity data:

Total tasks: ${tasks.length}
Completed tasks: ${completedTasks}
Pending tasks: ${pendingTasks.length}
Overdue tasks: ${overdueTasks.length}
Total habits: ${habits.length}
Completed habits: ${completedHabits}

Provide:
1. Workload prediction: Light, Moderate, or Heavy, with a reason.
2. Unfinished task pattern analysis.
3. Three practical predictions or warnings about upcoming workload.
4. Three suggestions to improve productivity.
5. One encouraging tip.

Use clear headings and simple language.
Do not invent historical data or claim certainty about future events.
`

    try {
      const response = await fetch('http://https://lifelensai-l786.onrender.com/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problem: prompt, language: localStorage.getItem('lifelens-language') || 'en' })
      })

      if (!response.ok) {
        throw new Error('Unable to generate predictions.')
      }

      const data = await response.json()

      if (
        !data.understanding ||
        !Array.isArray(data.steps) ||
        !data.tip
      ) {
        throw new Error('Unexpected AI response. Please try again.')
      }

      setPrediction(data)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="predictive-insights-card">
      <div className="predictive-insights-heading">
        <span>🔮</span>
        <div>
          <h2>AI Predictive Insights</h2>
          <p>Discover workload patterns and prepare for what's ahead.</p>
        </div>
      </div>

      <div className="prediction-stats">
        <div>
          <strong>{tasks.filter(task => task.completed).length}</strong>
          <span>Completed Tasks</span>
        </div>
        <div>
          <strong>{tasks.filter(task => !task.completed).length}</strong>
          <span>Pending Tasks</span>
        </div>
        <div>
          <strong>{habits.filter(habit => habit.completed || habit.done).length}</strong>
          <span>Completed Habits</span>
        </div>
      </div>

      <button
        className="predictive-insights-button"
        onClick={generatePrediction}
        disabled={loading}
      >
        {loading ? '🔍 Analyzing patterns...' : '🔮 Predict My Productivity'}
      </button>

      {error && <p className="predictive-insights-error">{error}</p>}

      {prediction && (
        <div className="prediction-result">
          <h3>📊 Workload Assessment</h3>
          <p>{prediction.understanding}</p>

          <h3>🔍 Predictions & Recommendations</h3>
          <ul>
            {prediction.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ul>

          <div className="prediction-tip">
            <strong>🌟 Productivity Forecast Tip</strong>
            <p>{prediction.tip}</p>
          </div>
        </div>
      )}
    </section>
  )
}

export default PredictiveInsights
