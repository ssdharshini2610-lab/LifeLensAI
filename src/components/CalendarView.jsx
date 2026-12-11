
import { useState } from 'react'

function CalendarView({ tasks = [] }) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(
    getDateKey(new Date())
  )

  function getDateKey(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
  }

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const monthName = currentDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  })

  const calendarDays = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1)
  ]

  function previousMonth() {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  function nextMonth() {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  function goToToday() {
    const today = new Date()
    setCurrentDate(today)
    setSelectedDate(getDateKey(today))
  }

  function getTasksForDate(dateKey) {
    return tasks.filter(item => item.dueDate === dateKey)
  }

  const selectedTasks = getTasksForDate(selectedDate)

  const todayKey = getDateKey(new Date())

  return (
    <section className="calendar-section">

      <div className="calendar-heading">
        <span className="section-tag">PLAN AHEAD</span>
        <h2>My Calendar</h2>
        <p>View your tasks and manage upcoming deadlines.</p>
      </div>

      <div className="calendar-card">

        <div className="calendar-top">

          <button onClick={previousMonth}>
            ❮
          </button>

          <h3>{monthName}</h3>

          <button onClick={nextMonth}>
            ❯
          </button>

        </div>

        <button
          className="calendar-today-button"
          onClick={goToToday}
        >
          Go to Today
        </button>

        <div className="calendar-grid">

          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div className="calendar-weekday" key={day}>
              {day}
            </div>
          ))}

          {calendarDays.map((day, index) => {
            if (day === null) {
              return (
                <div
                  className="calendar-empty"
                  key={`empty-${index}`}
                />
              )
            }

            const dateKey = getDateKey(
              new Date(year, month, day)
            )

            const dayTasks = getTasksForDate(dateKey)
            const isToday = dateKey === todayKey
            const isSelected = dateKey === selectedDate

            const hasPending = dayTasks.some(
              item => !item.completed
            )

            const hasCompleted = dayTasks.some(
              item => item.completed
            )

            return (
              <button
                className={`calendar-day
                  ${isToday ? 'calendar-today' : ''}
                  ${isSelected ? 'calendar-selected' : ''}
                `}
                key={dateKey}
                onClick={() => setSelectedDate(dateKey)}
              >

                <span>{day}</span>

                <div className="calendar-dots">
                  {hasPending && (
                    <span className="calendar-dot pending-dot" />
                  )}

                  {hasCompleted && (
                    <span className="calendar-dot completed-dot" />
                  )}
                </div>

                {dayTasks.length > 0 && (
                  <small>{dayTasks.length} task(s)</small>
                )}

              </button>
            )
          })}

        </div>

        <div className="calendar-legend">
          <span>
            <i className="calendar-dot pending-dot" />
            Pending tasks
          </span>

          <span>
            <i className="calendar-dot completed-dot" />
            Completed tasks
          </span>
        </div>

      </div>

      <div className="calendar-task-card">

        <h3>
          📅 Tasks for{' '}
          {new Date(selectedDate + 'T00:00:00').toLocaleDateString(
            'en-US',
            {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            }
          )}
        </h3>

        {selectedTasks.length === 0 ? (
          <p className="empty-message">
            No tasks scheduled for this date.
          </p>
        ) : (

          <div className="calendar-task-list">

            {selectedTasks.map(item => (
              <div
                className="calendar-task-item"
                key={item.id}
              >

                <span>
                  {item.completed ? '✅' : '📝'}
                </span>

                <div>
                  <strong>{item.text}</strong>

                  <p className={
                    item.completed
                      ? 'calendar-completed-text'
                      : 'calendar-pending-text'
                  }>
                    {item.completed ? 'Completed' : 'Pending'}
                  </p>
                </div>

              </div>
            ))}

          </div>

        )}

      </div>

    </section>
  )
}

export default CalendarView
