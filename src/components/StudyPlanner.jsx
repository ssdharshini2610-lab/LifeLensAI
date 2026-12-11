
import { useState } from 'react'

function StudyPlanner() {
  const [subjects, setSubjects] = useState('')
  const [hours, setHours] = useState('4')
  const [examDate, setExamDate] = useState('')
  const [plan, setPlan] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function generatePlan(event) {
    event.preventDefault()

    if (!subjects.trim()) {
      setError('Please enter your subjects.')
      return
    }

    setLoading(true)
    setError('')
    setPlan(null)

    const prompt = `
Create a practical study timetable for a student.

Subjects: ${subjects}
Available study hours per day: ${hours}
Exam date: ${examDate || 'Not specified'}

Include:
1. A timetable with time slots.
2. Subject-wise study allocation.
3. Short breaks.
4. Revision time.
5. Important study tips.

Make the plan simple, realistic and easy to follow.
`

    try {
      const result = await fetch('http://https://lifelensai-l786.onrender.com/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problem: prompt, language: localStorage.getItem('lifelens-language') || 'en' })
      })

      if (!result.ok) {
        throw new Error('Unable to generate your study plan.')
      }

      const data = await result.json()

      if (!data.understanding || !Array.isArray(data.steps) || !data.tip) {
        throw new Error('Unexpected AI response. Please try again.')
      }

      setPlan(data)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="study-planner-page">
      <div className="study-planner-card">
        <h1>📚 AI Study Planner</h1>
        <p>Create a personalized study timetable with LifeLens AI.</p>

        <form onSubmit={generatePlan}>
          <label>Enter your subjects</label>
          <textarea
            value={subjects}
            onChange={e => setSubjects(e.target.value)}
            placeholder="Example: DBMS, Python, Java, Mathematics"
            rows="3"
          />

          <label>Available study hours per day</label>
          <select value={hours} onChange={e => setHours(e.target.value)}>
            <option value="2">2 hours</option>
            <option value="3">3 hours</option>
            <option value="4">4 hours</option>
            <option value="5">5 hours</option>
            <option value="6">6 hours</option>
            <option value="8">8 hours</option>
          </select>

          <label>Exam date (optional)</label>
          <input
            type="date"
            value={examDate}
            onChange={e => setExamDate(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? '✨ Creating Your Plan...' : '🚀 Generate Study Plan'}
          </button>
        </form>

        {error && <p className="study-planner-error">{error}</p>}

        {plan && (
          <div className="study-plan-result">
            <h2>✨ Your Personalized Study Plan</h2>
            <p>{plan.understanding}</p>

            <h3>🗓️ Daily Timetable</h3>
            <ol>
              {plan.steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>

            <div className="study-plan-tip">
              💡 **AI Study Tip:** {plan.tip}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default StudyPlanner
