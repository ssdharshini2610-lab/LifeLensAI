
function ProductivityScore({ tasks = [], habits = [] }) {
  const completedTasks = tasks.filter(task => task.completed).length
  const completedHabits = habits.filter(habit => habit.completed).length

  const taskScore = tasks.length
    ? (completedTasks / tasks.length) * 100
    : 0

  const habitScore = habits.length
    ? (completedHabits / habits.length) * 100
    : 0

  const score = Math.round((taskScore + habitScore) / 2)

  const level =
    score >= 80
      ? 'Excellent'
      : score >= 50
        ? 'Growing'
        : 'Beginner'

  const feedback =
    score >= 80
      ? 'Amazing! You are maintaining a productive routine. Keep it up!'
      : score >= 50
        ? 'Good progress! Complete a few more tasks and habits to improve.'
        : 'Start small. Complete one task and one habit to build momentum.'

  return (
    <section className="productivity-score-section">
      <div className="productivity-score-heading">
        <span className="section-tag">MEASURE YOUR GROWTH ✨</span>
        <h2>Daily Productivity Score</h2>
        <p>Understand your daily progress with a simple productivity score.</p>
      </div>

      <div className="productivity-score-container">
        <div className="score-circle" style={{
          background: `conic-gradient(#8b5cf6 ${score * 3.6}deg, #eeeaf8 0deg)`
        }}>
          <div className="score-circle-inner">
            <h3>{score}</h3>
            <span>/ 100</span>
            <p>Productivity</p>
          </div>
        </div>

        <div className="score-level">
          <span>🏆</span>
          <h3>{level}</h3>
          <p>{feedback}</p>
        </div>

        <div className="score-breakdown">
          <div className="score-item">
            <div>
              <span>📚 Task Completion</span>
              <strong>{Math.round(taskScore)}%</strong>
            </div>
            <div className="score-track">
              <div className="score-fill task-fill"
                style={{ width: `${taskScore}%` }} />
            </div>
          </div>

          <div className="score-item">
            <div>
              <span>🌱 Habit Completion</span>
              <strong>{Math.round(habitScore)}%</strong>
            </div>
            <div className="score-track">
              <div className="score-fill habit-fill"
                style={{ width: `${habitScore}%` }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductivityScore
