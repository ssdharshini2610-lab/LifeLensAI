
function Achievements({ tasks = [], habits = [] }) {
  const completedTasks = tasks.filter(task => task.completed).length
  const completedHabits = habits.filter(habit => habit.completed).length

  const achievements = [
    {
      title: 'Getting Started',
      description: 'Complete your first task.',
      icon: '🥉',
      unlocked: completedTasks >= 1,
      progress: Math.min(completedTasks, 1),
      target: 1
    },
    {
      title: 'Task Master',
      description: 'Complete 5 tasks.',
      icon: '🥈',
      unlocked: completedTasks >= 5,
      progress: Math.min(completedTasks, 5),
      target: 5
    },
    {
      title: 'Productivity Pro',
      description: 'Complete 10 tasks.',
      icon: '🥇',
      unlocked: completedTasks >= 10,
      progress: Math.min(completedTasks, 10),
      target: 10
    },
    {
      title: 'Habit Builder',
      description: 'Complete 3 habits.',
      icon: '🌱',
      unlocked: completedHabits >= 3,
      progress: Math.min(completedHabits, 3),
      target: 3
    },
    {
      title: 'Consistency Star',
      description: 'Complete 5 habits.',
      icon: '👑',
      unlocked: completedHabits >= 5,
      progress: Math.min(completedHabits, 5),
      target: 5
    }
  ]

  const unlockedCount = achievements.filter(item => item.unlocked).length

  return (
    <section className="achievement-section">
      <div className="achievement-heading">
        <span className="section-tag">CELEBRATE YOUR PROGRESS ✨</span>
        <h2>Achievements & Badges</h2>
        <p>Every small achievement brings you closer to your goals.</p>
      </div>

      <div className="achievement-summary">
        <span>🏆</span>
        <div>
          <h3>{unlockedCount} / {achievements.length}</h3>
          <p>Achievements Unlocked</p>
        </div>
      </div>

      <div className="achievement-grid">
        {achievements.map((item, index) => (
          <div
            className={`achievement-card ${item.unlocked ? 'unlocked' : 'locked'}`}
            key={index}
          >
            <div className="achievement-icon">
              {item.unlocked ? item.icon : '🔒'}
            </div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>

            <div className="achievement-progress">
              <div
                className="achievement-progress-fill"
                style={{
                  width: `${(item.progress / item.target) * 100}%`
                }}
              />
            </div>

            <small>
              {item.unlocked
                ? '🎉 Unlocked!'
                : `${item.progress} / ${item.target} completed`}
            </small>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Achievements
