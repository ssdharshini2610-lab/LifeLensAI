
import { Link } from 'react-router-dom'
import { useLanguage } from '../LanguageContext'

function Dashboard({ tasks = [], habits = [] }) {
  const { language } = useLanguage()
  const tamil = language === 'ta'

  const completedTasks = tasks.filter(task => task.completed).length
  const pendingTasks = tasks.length - completedTasks

  const completedHabits = habits.filter(
    habit => habit.completed || habit.done
  ).length

  const taskProgress = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0

  const habitProgress = habits.length
    ? Math.round((completedHabits / habits.length) * 100)
    : 0

  const productivityScore = Math.round(
    (taskProgress + habitProgress) / 2
  )

  const today = new Date()

  const dateText = today.toLocaleDateString(
    tamil ? 'ta-IN' : 'en-IN',
    {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }
  )

  // Weekly activity with short Tamil weekday labels
  const tamilDays = ['ஞா', 'தி', 'செ', 'பு', 'வி', 'வெ', 'ச']

  const weeklyActivity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - index))

    const count = tasks.filter(task => {
      if (!task.completedAt) return false

      const completedDate = new Date(task.completedAt)

      return completedDate.toDateString() === date.toDateString()
    }).length

    return {
      day: tamil
        ? tamilDays[date.getDay()]
        : date.toLocaleDateString('en-IN', {
            weekday: 'short'
          }),
      count
    }
  })

  const maxActivity = Math.max(
    ...weeklyActivity.map(item => item.count),
    1
  )

  const quickActions = [
    {
      title: tamil ? 'தினசரி திட்டமிடல்' : 'Daily Planner',
      description: tamil
        ? 'உங்கள் பணிகளை திட்டமிடுங்கள்'
        : 'Organize your daily tasks',
      icon: '📋',
      path: '/planner'
    },
    {
      title: tamil ? 'கவன நேரம்' : 'Focus Timer',
      description: tamil
        ? 'கவனத்துடன் படியுங்கள்'
        : 'Improve your focus',
      icon: '⏱️',
      path: '/focus'
    },
    {
      title: tamil ? 'நல்ல பழக்கங்கள்' : 'Smart Habits',
      description: tamil
        ? 'நல்ல பழக்கங்களை உருவாக்குங்கள்'
        : 'Build better habits',
      icon: '🌱',
      path: '/habits'
    },
    {
      title: tamil ? 'AI உதவியாளர்' : 'AI Assistant',
      description: tamil
        ? 'AI உதவியைப் பெறுங்கள்'
        : 'Get personalized AI help',
      icon: '✨',
      path: '/assistant'
    }
  ]

  return (
    <div className="premium-dashboard">

      {/* TOP BAR */}
      <div className="dashboard-topbar">
        <div>
          <h2>{tamil ? 'முகப்புப் பலகை' : 'Dashboard'}</h2>
          <p>{dateText}</p>
        </div>
      </div>

      {/* WELCOME SECTION */}
      <section className="dashboard-hero">
        <div>
          <h2>
            {tamil
              ? 'லைஃப்லென்ஸ் AI-க்கு வரவேற்கிறோம்! 👋'
              : 'Welcome to LifeLens AI! 👋'}
          </h2>

          <p>
            {tamil
              ? 'இன்றைய நாளை சிறப்பாகவும் திட்டமிட்டும் தொடங்குங்கள்.'
              : 'Make today productive, organized and meaningful.'}
          </p>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="premium-stats-grid">

        <div className="premium-stat-card">
          <span>📋</span>
          <p>{tamil ? 'மொத்த பணிகள்' : 'Total Tasks'}</p>
          <h2>{tasks.length}</h2>
        </div>

        <div className="premium-stat-card">
          <span>✅</span>
          <p>{tamil ? 'முடிக்கப்பட்டவை' : 'Completed Tasks'}</p>
          <h2>{completedTasks}</h2>
        </div>

        <div className="premium-stat-card">
          <span>⏳</span>
          <p>{tamil ? 'நிலுவையில் உள்ளவை' : 'Pending Tasks'}</p>
          <h2>{pendingTasks}</h2>
        </div>

        <div className="premium-stat-card">
          <span>🌱</span>
          <p>{tamil ? 'செயலில் உள்ள பழக்கங்கள்' : 'Active Habits'}</p>
          <h2>{habits.length}</h2>
        </div>

      </section>

      {/* PROGRESS */}
      <section className="premium-progress-grid">

        <div className="premium-panel">
          <h3>
            {tamil ? '📊 பணிகளின் முன்னேற்றம்' : '📊 Task Progress'}
          </h3>

          <h2>{taskProgress}%</h2>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${taskProgress}%` }}
            />
          </div>

          <p>
            {completedTasks}{' '}
            {tamil ? 'முடிக்கப்பட்ட பணிகள்' : 'tasks completed'}
          </p>
        </div>

        <div className="premium-panel">
          <h3>
            {tamil ? '🌱 பழக்கங்களின் முன்னேற்றம்' : '🌱 Habit Progress'}
          </h3>

          <h2>{habitProgress}%</h2>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${habitProgress}%` }}
            />
          </div>

          <p>
            {completedHabits}{' '}
            {tamil ? 'முடிக்கப்பட்ட பழக்கங்கள்' : 'habits completed'}
          </p>
        </div>

      </section>

      {/* PRODUCTIVITY SCORE */}
      <section className="premium-panel">
        <h3>
          {tamil
            ? '⭐ உங்களின் செயல்திறன் மதிப்பெண்'
            : '⭐ Your Productivity Score'}
        </h3>

        <h2>{productivityScore}/100</h2>

        <p>
          {tamil
            ? 'உங்கள் பணிகள் மற்றும் பழக்கங்களின் அடிப்படையில் கணக்கிடப்பட்டது.'
            : 'Calculated from your task and habit completion.'}
        </p>
      </section>

      {/* WEEKLY ACTIVITY */}
      <section className="premium-panel">
        <h3>
          {tamil ? '📅 வாராந்திர செயல்பாடு' : '📅 Weekly Activity'}
        </h3>

        <div className="weekly-activity-chart">
          {weeklyActivity.map((item, index) => (
            <div className="weekly-chart-item" key={index}>
              <div className="weekly-chart-bar-container">
                <div
                  className="weekly-chart-bar"
                  style={{
                    height: `${Math.max(
                      (item.count / maxActivity) * 100,
                      5
                    )}%`
                  }}
                />
              </div>

              <span>{item.day}</span>
              <small>{item.count}</small>
            </div>
          ))}
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="premium-panel">
        <h3>
          {tamil ? '⚡ விரைவு செயல்கள்' : '⚡ Quick Actions'}
        </h3>

        <div className="premium-quick-grid">
          {quickActions.map(action => (
            <Link
              to={action.path}
              className="premium-quick-card"
              key={action.path}
            >
              <span>{action.icon}</span>
              <h3>{action.title}</h3>
              <p>{action.description}</p>
            </Link>
          ))}
        </div>
      </section>

    </div>
  )
}

export default Dashboard
