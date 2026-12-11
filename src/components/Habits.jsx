import { useState } from 'react'
function Habits({ habits, setHabits }) {
  const [habit, setHabit] = useState('')

  const completedCount = habits.filter(item => item.completed).length

  const progress = habits.length
    ? Math.round((completedCount / habits.length) * 100)
    : 0

  function addHabit() {
    if (!habit.trim()) return

    setHabits(previous => [
      ...previous,
      {
        id: Date.now(),
        name: habit.trim(),
        completed: false,
      },
    ])

    setHabit('')
  }

  function toggleHabit(id) {
    setHabits(previous =>
      previous.map(item =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    )
  }

  function deleteHabit(id) {
    setHabits(previous => previous.filter(item => item.id !== id))
  }

  return (
    <section className="habits">
      <div className="habits-heading">
        <span className="section-tag">SMALL STEPS, BIG CHANGES 🌱</span>
        <h2>Build Your Best Self</h2>
        <p>Good habits create a better future. Start with one today!</p>
      </div>

      <div className="habit-overview">
        <div>
          <span className="habit-overview-icon">🌟</span>
          <strong>{habits.length}</strong>
          <small>Total Habits</small>
        </div>

        <div>
          <span className="habit-overview-icon">💚</span>
          <strong>{completedCount}</strong>
          <small>Completed</small>
        </div>

        <div>
          <span className="habit-overview-icon">🔥</span>
          <strong>{progress}%</strong>
          <small>Daily Progress</small>
        </div>
      </div>

      <div className="habit-progress">
        <div className="habit-progress-heading">
          <strong>Your Growth Journey</strong>
          <span>{progress}%</span>
        </div>

        <div className="habit-progress-track">
          <div
            className="habit-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p>
          {habits.length === 0
            ? 'Add your first habit and begin your journey!'
            : progress === 100
              ? 'Wonderful! You completed all your habits today! 🎉'
              : 'Keep growing. Every small action matters!'}
        </p>
      </div>

      <div className="habit-input">
        <input
          type="text"
          placeholder="Example: Read for 20 minutes..."
          value={habit}
          onChange={e => setHabit(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') addHabit()
          }}
        />

        <button onClick={addHabit}>+ Add Habit</button>
      </div>

      <div className="habit-list">
        <h3>My Daily Habits</h3>

        {habits.length === 0 ? (
          <div className="habit-empty">
            <span>🌸</span>
            <h3>Your growth journey begins here!</h3>
            <p>Add a positive habit to get started.</p>
          </div>
        ) : (
          habits.map((item, index) => (
            <div
              className={`habit-item ${item.completed ? 'habit-done' : ''}`}
              key={item.id}
            >
              <button
                className="habit-check"
                onClick={() => toggleHabit(item.id)}
              >
                {item.completed ? '✓' : ''}
              </button>

              <span className="habit-index">
                {String(index + 1).padStart(2, '0')}
              </span>

              <span className="habit-name">{item.name}</span>

              <span className="habit-status">
                {item.completed ? 'Completed ✨' : 'In progress'}
              </span>

              <button
                className="habit-delete"
                onClick={() => deleteHabit(item.id)}
              >
                🗑️
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default Habits
