
import { useState } from 'react'

function Planner({ tasks, setTasks }) {
  const [task, setTask] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [startTime, setStartTime] = useState('09:00')
  const [availableHours, setAvailableHours] = useState(6)

  const [schedule, setSchedule] = useState(null)
  const [scheduleLoading, setScheduleLoading] = useState(false)
  const [scheduleError, setScheduleError] = useState('')

  const [priorities, setPriorities] = useState(null)
  const [priorityLoading, setPriorityLoading] = useState(false)
  const [priorityError, setPriorityError] = useState('')

  const completedCount = tasks.filter(item => item.completed).length
  const pendingTasks = tasks.filter(item => !item.completed)

  const progress = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0

  const today = new Date()

  const todayKey = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0')
  ].join('-')

  function getDeadlineStatus(item) {
    if (!item.dueDate || item.completed) return 'none'

    if (item.dueDate < todayKey) return 'overdue'
    if (item.dueDate === todayKey) return 'today'

    return 'upcoming'
  }

  const overdueTasks = pendingTasks.filter(
    item => getDeadlineStatus(item) === 'overdue'
  )

  const todayTasks = pendingTasks.filter(
    item => getDeadlineStatus(item) === 'today'
  )

  function addTask() {
    if (!task.trim()) return

    setTasks(previous => [
      ...previous,
      {
        id: Date.now(),
        text: task.trim(),
        completed: false,
        completedAt: null,
        dueDate: dueDate || null
      }
    ])

    setTask('')
    setDueDate('')
  }

  function toggleTask(id) {
    setTasks(previous =>
      previous.map(item =>
        item.id === id
          ? {
              ...item,
              completed: !item.completed,
              completedAt: !item.completed
                ? new Date().toISOString()
                : null
            }
          : item
      )
    )
  }

  function deleteTask(id) {
    setTasks(previous =>
      previous.filter(item => item.id !== id)
    )
  }

  async function generateSchedule() {
    if (!pendingTasks.length) {
      setScheduleError('Add some pending tasks first.')
      return
    }

    setScheduleLoading(true)
    setScheduleError('')
    setSchedule(null)

    const prompt = `
Create a realistic daily study schedule.

Tasks:
${pendingTasks.map(item => item.text).join(', ')}

Start time: ${startTime}
Available hours: ${availableHours}

Include time slots, short breaks, and a productivity tip.
Keep the schedule within the available hours.
`

    try {
      const response = await fetch(
        'http://https://lifelensai-l786.onrender.com/analyze',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ problem: prompt, language: localStorage.getItem('lifelens-language') || 'en' })
        }
      )

      if (!response.ok) {
        throw new Error('Unable to generate schedule.')
      }

      const data = await response.json()

      if (
        !data.understanding ||
        !Array.isArray(data.steps) ||
        !data.tip
      ) {
        throw new Error('Invalid AI response. Please try again.')
      }

      setSchedule(data)
    } catch (error) {
      setScheduleError(
        error.message || 'Could not connect to AI.'
      )
    } finally {
      setScheduleLoading(false)
    }
  }

  async function predictPriority() {
    if (!pendingTasks.length) {
      setPriorityError('Add some pending tasks first.')
      return
    }

    setPriorityLoading(true)
    setPriorityError('')
    setPriorities(null)

    const prompt = `
Analyze these pending tasks and predict their priority.

Tasks:
${pendingTasks.map(item =>
  `${item.text} - Deadline: ${item.dueDate || 'Not specified'}`
).join('\n')}

Consider overdue and approaching deadlines.
Classify each task as High, Medium, or Low priority.
Explain the reason and recommend which task to complete first.
`

    try {
      const response = await fetch(
        'http://https://lifelensai-l786.onrender.com/analyze',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ problem: prompt, language: localStorage.getItem('lifelens-language') || 'en' })
        }
      )

      if (!response.ok) {
        throw new Error('Unable to predict priorities.')
      }

      const data = await response.json()

      if (
        !data.understanding ||
        !Array.isArray(data.steps) ||
        !data.tip
      ) {
        throw new Error('Invalid AI response. Please try again.')
      }

      setPriorities(data)
    } catch (error) {
      setPriorityError(
        error.message || 'Could not connect to AI.'
      )
    } finally {
      setPriorityLoading(false)
    }
  }

  return (
    <section className="planner-section">

      <div className="planner-heading">
        <span className="section-tag">PLAN YOUR DAY</span>
        <h2>Daily Planner</h2>
        <p>Organize your tasks and stay on top of deadlines.</p>
      </div>

      {/* TASK STATISTICS */}

      <div className="planner-stats">
        <div className="planner-stat">
          <h3>{tasks.length}</h3>
          <p>Total Tasks</p>
        </div>

        <div className="planner-stat">
          <h3>{completedCount}</h3>
          <p>Completed</p>
        </div>

        <div className="planner-stat">
          <h3>{pendingTasks.length}</h3>
          <p>Pending</p>
        </div>

        <div className="planner-stat">
          <h3>{progress}%</h3>
          <p>Progress</p>
        </div>
      </div>

      {/* DEADLINE ALERTS */}

      <div className="deadline-alerts">

        {overdueTasks.length > 0 && (
          <div className="deadline-alert overdue-alert">
            ⚠️ You have {overdueTasks.length} overdue task(s)!
          </div>
        )}

        {todayTasks.length > 0 && (
          <div className="deadline-alert today-alert">
            🔔 You have {todayTasks.length} task(s) due today.
          </div>
        )}

        {overdueTasks.length === 0 &&
          todayTasks.length === 0 && (
            <div className="deadline-alert upcoming-alert">
              ✨ No overdue tasks or deadlines today. Keep going!
            </div>
          )}

      </div>

      {/* ADD TASK */}

      <div className="planner-card">

        <h3>➕ Add New Task</h3>

        <div className="task-input-area">

          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={e => setTask(e.target.value)}
            onKeyDown={e =>
              e.key === 'Enter' && addTask()
            }
          />

          <input
            type="date"
            value={dueDate}
            min={todayKey}
            onChange={e => setDueDate(e.target.value)}
            aria-label="Task deadline"
          />

          <button onClick={addTask}>
            Add Task
          </button>

        </div>

      </div>

      {/* TASK TABLE */}

      <div className="planner-card">

        <h3>📋 My Tasks & Deadlines</h3>

        <div className="task-list">

          {tasks.length === 0 ? (
            <p className="empty-message">
              No tasks yet. Add your first task!
            </p>
          ) : (

            <div className="task-table-wrapper">

              <table className="task-table">

                <thead>
                  <tr>
                    <th>Status</th>
                    <th>Task Name</th>
                    <th>Deadline</th>
                    <th>Priority Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {tasks.map(item => {
                    const status = getDeadlineStatus(item)

                    return (
                      <tr key={item.id}>

                        <td>
                          <input
                            type="checkbox"
                            checked={item.completed}
                            onChange={() => toggleTask(item.id)}
                          />
                        </td>

                        <td className={
                          item.completed
                            ? 'table-task-completed'
                            : ''
                        }>
                          {item.text}
                        </td>

                        <td>
                          {item.dueDate
                            ? new Date(
                                item.dueDate + 'T00:00:00'
                              ).toLocaleDateString()
                            : 'Not set'}
                        </td>

                        <td>

                          {item.completed ? (
                            <span className="table-status completed">
                              Completed
                            </span>
                          ) : status === 'overdue' ? (
                            <span className="table-status overdue">
                              Overdue
                            </span>
                          ) : status === 'today' ? (
                            <span className="table-status today">
                              Due Today
                            </span>
                          ) : status === 'upcoming' ? (
                            <span className="table-status upcoming">
                              Upcoming
                            </span>
                          ) : (
                            <span className="table-status no-deadline">
                              No Deadline
                            </span>
                          )}

                        </td>

                        <td>
                          <button
                            className="delete-task"
                            onClick={() => deleteTask(item.id)}
                          >
                            Delete
                          </button>
                        </td>

                      </tr>
                    )
                  })}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </div>

      {/* AI SMART DAILY SCHEDULER */}

      <div className="planner-card">

        <h3>🤖 AI Smart Daily Scheduler</h3>

        <label>Start Time</label>

        <input
          type="time"
          value={startTime}
          onChange={e => setStartTime(e.target.value)}
        />

        <label>Available Hours</label>

        <input
          type="number"
          min="1"
          max="12"
          value={availableHours}
          onChange={e =>
            setAvailableHours(Number(e.target.value))
          }
        />

        <button
          onClick={generateSchedule}
          disabled={scheduleLoading}
        >
          {scheduleLoading
            ? 'Generating...'
            : 'Generate My Schedule'}
        </button>

        {scheduleError && (
          <p className="feature-error">{scheduleError}</p>
        )}

        {schedule && (
          <div className="ai-result">

            <h4>Your AI Schedule</h4>

            <p>{schedule.understanding}</p>

            <ol>
              {schedule.steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>

            <p>
              <strong>Tip:</strong> {schedule.tip}
            </p>

          </div>
        )}

      </div>

      {/* AI TASK PRIORITY PREDICTION */}

      <div className="planner-card">

        <h3>🎯 AI Task Priority Prediction</h3>

        <button
          onClick={predictPriority}
          disabled={priorityLoading}
        >
          {priorityLoading
            ? 'Analyzing...'
            : 'Predict Task Priorities'}
        </button>

        {priorityError && (
          <p className="feature-error">{priorityError}</p>
        )}

        {priorities && (
          <div className="ai-result">

            <h4>AI Priority Analysis</h4>

            <p>{priorities.understanding}</p>

            <ol>
              {priorities.steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>

            <p>
              <strong>Recommendation:</strong> {priorities.tip}
            </p>

          </div>
        )}

      </div>

    </section>
  )
}

export default Planner
