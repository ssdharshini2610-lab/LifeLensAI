
import { useState } from 'react'

function Notifications({ tasks = [], habits = [] }) {
  const [showNotifications, setShowNotifications] = useState(true)
  const [dismissed, setDismissed] = useState([])

  const pendingTasks = tasks.filter(task => !task.completed)
  const pendingHabits = habits.filter(habit => !habit.completed)

  const notifications = [
    ...(pendingTasks.length > 0
      ? [{
          id: 'tasks',
          icon: '📚',
          title: 'Pending Tasks',
          message: `You have ${pendingTasks.length} task(s) waiting to be completed.`,
          color: 'task-notification'
        }]
      : []),

    ...(pendingHabits.length > 0
      ? [{
          id: 'habits',
          icon: '🌱',
          title: 'Habit Reminder',
          message: `You have ${pendingHabits.length} habit(s) left for today.`,
          color: 'habit-notification'
        }]
      : []),

    {
      id: 'focus',
      icon: '🎯',
      title: 'Focus Reminder',
      message: 'Try a 25-minute Pomodoro session to improve your concentration.',
      color: 'focus-notification'
    }
  ]

  const visibleNotifications = notifications.filter(
    item => !dismissed.includes(item.id)
  )

  function dismissNotification(id) {
    setDismissed(previous => [...previous, id])
  }

  return (
    <section className="notification-section">
      <div className="notification-heading">
        <span className="section-tag">STAY ON TRACK ✨</span>
        <h2>Smart Notifications</h2>
        <p>Helpful reminders to keep your day productive.</p>
      </div>

      <div className="notification-container">
        <div className="notification-top">
          <div>
            <h3>🔔 Notification Center</h3>
            <p>{visibleNotifications.length} new reminder(s)</p>
          </div>

          <button onClick={() => setShowNotifications(!showNotifications)}>
            {showNotifications ? 'Hide' : 'Show'}
          </button>
        </div>

        {showNotifications && (
          <div className="notification-list">
            {visibleNotifications.length > 0 ? (
              visibleNotifications.map(item => (
                <div className={`notification-item ${item.color}`} key={item.id}>
                  <span className="notification-icon">{item.icon}</span>

                  <div className="notification-content">
                    <h4>{item.title}</h4>
                    <p>{item.message}</p>
                  </div>

                  <button
                    className="notification-dismiss"
                    onClick={() => dismissNotification(item.id)}
                    aria-label={`Dismiss ${item.title}`}
                  >
                    ×
                  </button>
                </div>
              ))
            ) : (
              <div className="notification-empty">
                <span>🎉</span>
                <h3>You're all caught up!</h3>
                <p>No reminders to show right now.</p>
              </div>
            )}
          </div>
        )}

        <div className="notification-tip">
          💡 Tip: Complete your tasks and habits to keep your day on track!
        </div>
      </div>
    </section>
  )
}

export default Notifications
