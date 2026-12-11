
import { useState } from 'react'

function AIRecommendations({ tasks = [], habits = [] }) {
  const [recommendation, setRecommendation] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function generateRecommendation() {
    setLoading(true)
    setError('')
    setRecommendation(null)

    const completedTasks = tasks.filter(task => task.completed).length
    const pendingTasks = tasks.filter(task => !task.completed).length

    const completedHabits = habits.filter(
      habit => habit.completed || habit.done
    ).length

    const prompt = `
You are LifeLens AI, a friendly personal productivity assistant.

Analyze this user's current productivity information:

Total tasks: ${tasks.length}
Completed tasks: ${completedTasks}
Pending tasks: ${pendingTasks}
Total habits: ${habits.length}
Completed habits: ${completedHabits}

Provide:
1. A short assessment of current productivity.
2. Three practical personalized recommendations.
3. One motivating productivity tip.

Keep the response clear, friendly and easy to understand.
`

    try {
      const response = await fetch('http://https://lifelensai-l786.onrender.com/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ problem: prompt, language: localStorage.getItem('lifelens-language') || 'en' })
      })

      if (!response.ok) {
        throw new Error('Unable to generate recommendations.')
      }

      const data = await response.json()

      if (
        !data.understanding ||
        !Array.isArray(data.steps) ||
        !data.tip
      ) {
        throw new Error('The AI returned an unexpected response.')
      }

      setRecommendation(data)
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="ai-recommendation-card">

      <div className="ai-recommendation-heading">
        <span>🤖</span>
        <div>
          <h2>AI Personalized Recommendations</h2>
          <p>Smart suggestions based on your productivity.</p>
        </div>
      </div>

      <button
        className="ai-recommendation-button"
        onClick={generateRecommendation}
        disabled={loading}
      >
        {loading ? '✨ Analyzing your progress...' : '✨ Generate My Recommendations'}
      </button>

      {error && (
        <p className="ai-recommendation-error">{error}</p>
      )}

      {recommendation && (
        <div className="ai-recommendation-result">

          <h3>📊 Your Productivity Assessment</h3>
          <p>{recommendation.understanding}</p>

          <h3>💡 Personalized Suggestions</h3>

          <ul>
            {recommendation.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ul>

          <div className="ai-recommendation-tip">
            <strong>🌟 Productivity Tip</strong>
            <p>{recommendation.tip}</p>
          </div>

        </div>
      )}

    </div>
  )
}

export default AIRecommendations
