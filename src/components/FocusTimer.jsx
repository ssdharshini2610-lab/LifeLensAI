
import { useEffect, useState } from 'react'

const durations = {
  focus: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
}

function FocusTimer() {
  const [mode, setMode] = useState('focus')
  const [timeLeft, setTimeLeft] = useState(durations.focus)
  const [isRunning, setIsRunning] = useState(false)
  const [sessionsCompleted, setSessionsCompleted] = useState(0)
  const [message, setMessage] = useState('Ready to focus? Let’s begin!')

  useEffect(() => {
    if (!isRunning) return

    const timer = setInterval(() => {
      setTimeLeft(previous => {
        if (previous <= 1) {
          clearInterval(timer)
          setIsRunning(false)
          setMessage('Session completed! Great work! 🎉')
          return 0
        }

        return previous - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isRunning])

  useEffect(() => {
    if (timeLeft !== 0) return

    if (mode === 'focus') {
      const nextCount = sessionsCompleted + 1
      setSessionsCompleted(nextCount)

      if (nextCount % 4 === 0) {
        setMode('long')
        setTimeLeft(durations.long)
        setMessage('Four focus sessions completed! Enjoy a long break. 🌴')
      } else {
        setMode('short')
        setTimeLeft(durations.short)
        setMessage('Focus session completed! Take a short break. ☕')
      }
    } else {
      setMode('focus')
      setTimeLeft(durations.focus)
      setMessage('Break finished! Ready for another focus session? 🚀')
    }
  }, [timeLeft, mode, sessionsCompleted])

  function startTimer() {
    setMessage('Stay focused. You are doing great! 💪')
    setIsRunning(true)
  }

  function pauseTimer() {
    setIsRunning(false)
    setMessage('Timer paused. Resume whenever you are ready.')
  }

  function resetTimer() {
    setIsRunning(false)
    setTimeLeft(durations[mode])
    setMessage('Timer reset. Ready when you are!')
  }

  function changeMode(newMode) {
    setIsRunning(false)
    setMode(newMode)
    setTimeLeft(durations[newMode])
    setMessage('New session selected. Start whenever you are ready!')
  }

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const formattedTime =
    `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

  const progress =
    ((durations[mode] - timeLeft) / durations[mode]) * 100

  return (
    <section className="focus-section">

      <div className="focus-heading">
        <span className="section-tag">FOCUS • GROW • ACHIEVE ✨</span>
        <h2>Pomodoro Focus Timer</h2>
        <p>Work with concentration, take breaks and build a productive routine.</p>
      </div>

      <div className="focus-card">

        <div className="focus-mode-buttons">
          <button
            className={mode === 'focus' ? 'active-mode' : ''}
            onClick={() => changeMode('focus')}
          >
            🎯 Focus
          </button>

          <button
            className={mode === 'short' ? 'active-mode' : ''}
            onClick={() => changeMode('short')}
          >
            ☕ Short Break
          </button>

          <button
            className={mode === 'long' ? 'active-mode' : ''}
            onClick={() => changeMode('long')}
          >
            🌴 Long Break
          </button>
        </div>

        <div className={`timer-circle timer-${mode}`}>
          <div className="timer-inner">
            <span className="timer-icon">
              {mode === 'focus' ? '🎯' : mode === 'short' ? '☕' : '🌴'}
            </span>

            <h3>{formattedTime}</h3>

            <p>
              {mode === 'focus'
                ? 'FOCUS TIME'
                : mode === 'short'
                  ? 'SHORT BREAK'
                  : 'LONG BREAK'}
            </p>
          </div>
        </div>

        <div className="timer-progress-track">
          <div
            className="timer-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="focus-message">{message}</p>

        <div className="timer-controls">
          {!isRunning ? (
            <button className="timer-start" onClick={startTimer}>
              ▶ Start
            </button>
          ) : (
            <button className="timer-pause" onClick={pauseTimer}>
              ⏸ Pause
            </button>
          )}

          <button className="timer-reset" onClick={resetTimer}>
            ↻ Reset
          </button>
        </div>

        <div className="focus-session-count">
          <span>🏆</span>
          <div>
            <strong>{sessionsCompleted}</strong>
            <small>Focus Sessions Completed</small>
          </div>
        </div>

      </div>

      <div className="focus-tips">
        <h3>💡 Focus Tips</h3>
        <p>📵 Keep your phone away while studying.</p>
        <p>📚 Concentrate on one task at a time.</p>
        <p>💧 Drink water during your breaks.</p>
        <p>🌱 Stay consistent instead of rushing.</p>
      </div>

    </section>
  )
}

export default FocusTimer
