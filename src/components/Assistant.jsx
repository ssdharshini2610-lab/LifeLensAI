
import { useState } from 'react'

function Assistant({ tasks = [], setTasks }) {
  const [command, setCommand] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const [listening, setListening] = useState(false)
  const [recognition, setRecognition] = useState(null)
  const [error, setError] = useState('')

  // Speak only when the Read Response button is clicked
  function speak(message) {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()

      const speech = new SpeechSynthesisUtterance(message)

      speech.lang =
        localStorage.getItem('lifelens-language') === 'ta'
          ? 'ta-IN'
          : 'en-IN'

      speech.rate = 0.95
      window.speechSynthesis.speak(speech)
    }
  }

  // Stop speaking immediately
  function stopSpeaking() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
  }

  // Process task commands
  function processCommand(input) {
    const text = input.trim()
    const lower = text.toLowerCase()

    if (!text) return

    stopSpeaking()
    setError('')
    setResponse('')

    // Add task
    if (
      lower.startsWith('add task') ||
      lower.startsWith('create task')
    ) {
      const taskName = text
        .replace(/^(add|create) task\s*:?\s*/i, '')
        .trim()

      if (!taskName) {
        setResponse('Please tell me the task name.')
        return
      }

      setTasks(previous => [
        ...previous,
        {
          id: Date.now(),
          text: taskName,
          completed: false,
          completedAt: null
        }
      ])

      setResponse(`Task added successfully: ${taskName}`)
      return
    }

    // Show pending tasks
    if (
      lower.includes('show pending') ||
      lower.includes('my pending tasks') ||
      lower.includes('list pending')
    ) {
      const pending = tasks.filter(task => !task.completed)

      const message = pending.length
        ? `You have ${pending.length} pending tasks: ${pending.map(task => task.text).join(', ')}`
        : 'Great! You have no pending tasks.'

      setResponse(message)
      return
    }

    // Task statistics
    if (
      lower.includes('how many tasks') ||
      lower.includes('task status') ||
      lower.includes('productivity status')
    ) {
      const completed = tasks.filter(task => task.completed).length
      const pending = tasks.length - completed

      setResponse(
        `You have ${tasks.length} total tasks. ${completed} completed and ${pending} pending.`
      )
      return
    }

    // Complete task
    if (
      lower.startsWith('complete task') ||
      lower.startsWith('finish task') ||
      lower.startsWith('mark task')
    ) {
      const taskName = text
        .replace(/^(complete|finish) task\s*:?\s*/i, '')
        .replace(/^mark task\s*:?\s*/i, '')
        .replace(/\s+as completed$/i, '')
        .trim()

      const matchingTask = tasks.find(
        task =>
          !task.completed &&
          task.text.toLowerCase().includes(taskName.toLowerCase())
      )

      if (!taskName || !matchingTask) {
        setResponse(
          taskName
            ? `I could not find a pending task matching ${taskName}.`
            : 'Please tell me which task to complete.'
        )
        return
      }

      setTasks(previous =>
        previous.map(task =>
          task.id === matchingTask.id
            ? {
                ...task,
                completed: true,
                completedAt: new Date().toISOString()
              }
            : task
        )
      )

      setResponse(
        `Great! ${matchingTask.text} has been marked completed.`
      )
      return
    }

    // Send other questions to AI
    askAI(text)
  }

  // Get AI response silently
  async function askAI(question) {
    setLoading(true)
    setError('')
    setResponse('')

    try {
      const result = await fetch(
        'http://https://lifelensai-l786.onrender.com/analyze',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            problem: question,
            language:
              localStorage.getItem('lifelens-language') || 'en'
          })
        }
      )

      if (!result.ok) {
        throw new Error(
          'Unable to connect to the AI assistant.'
        )
      }

      const data = await result.json()

      if (
        !data.understanding ||
        !Array.isArray(data.steps) ||
        !data.tip
      ) {
        throw new Error('Unexpected AI response.')
      }

      const message = [
        data.understanding,
        ...data.steps.map(
          (step, index) => `${index + 1}. ${step}`
        ),
        `Tip: ${data.tip}`
      ].join('\n\n')

      // Display answer without automatic speech
      setResponse(message)

    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  // Start voice recognition
  function startListening() {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setError(
        'Voice recognition is not supported. Please use Chrome.'
      )
      return
    }

    const voice = new SpeechRecognition()

    voice.lang =
      localStorage.getItem('lifelens-language') === 'ta'
        ? 'ta-IN'
        : 'en-IN'

    voice.continuous = false
    voice.interimResults = false

    voice.onstart = () => {
      setListening(true)
      setError('')
      setResponse('')
    }

    voice.onresult = event => {
      const transcript =
        event.results[0][0].transcript

      setCommand(transcript)
      processCommand(transcript)
    }

    voice.onerror = () => {
      setError(
        'Voice recognition stopped or encountered an error.'
      )
    }

    voice.onend = () => {
      setListening(false)
      setRecognition(null)
    }

    setRecognition(voice)

    try {
      voice.start()
    } catch {
      setListening(false)
      setRecognition(null)
      setError(
        'Unable to start voice recognition. Please try again.'
      )
    }
  }

  // Stop voice recognition
  function stopListening() {
    if (recognition) {
      recognition.stop()
    }

    setListening(false)
    setRecognition(null)
  }

  // Submit typed command
  function handleSubmit(event) {
    event.preventDefault()
    processCommand(command)
  }

  return (
    <section className="assistant-page">
      <div className="assistant-card">

        <div className="assistant-title">
          <span>🤖</span>
          <div>
            <h2>LifeLens AI Voice Assistant</h2>
            <p>
              Manage your tasks using your voice or text.
            </p>
          </div>
        </div>

        <div className="voice-command-box">
          <h3>🎙️ Voice Task Management</h3>
          <p>Try speaking one of these commands:</p>

          <ul>
            <li>Add task: Complete DBMS assignment</li>
            <li>Show my pending tasks</li>
            <li>Complete task DBMS assignment</li>
            <li>How many tasks are completed?</li>
          </ul>

          <div className="voice-button-group">
            <button
              className="voice-command-button"
              onClick={startListening}
              disabled={listening || loading}
            >
              {listening
                ? '🎙️ Listening...'
                : '🎤 Start Listening'}
            </button>

            <button
              className="voice-stop-button"
              onClick={stopListening}
              disabled={!listening}
            >
              ⏹️ Stop Listening
            </button>
          </div>

          {listening && (
            <p className="listening-message">
              🔴 Microphone is active. Speak your command.
            </p>
          )}
        </div>

        <form
          className="assistant-input-form"
          onSubmit={handleSubmit}
        >
          <label htmlFor="assistant-command">
            Or type your command:
          </label>

          <textarea
            id="assistant-command"
            value={command}
            onChange={event =>
              setCommand(event.target.value)
            }
            placeholder="Example: Add task: Study Python"
            rows="3"
          />

          <button
            type="submit"
            disabled={loading || !command.trim()}
          >
            {loading
              ? '✨ Thinking...'
              : 'Send to LifeLens AI'}
          </button>
        </form>

        {error && (
          <p className="assistant-error">
            {error}
          </p>
        )}

        {response && (
          <div className="assistant-response">
            <h3>✨ Assistant Response</h3>

            <p style={{ whiteSpace: 'pre-line' }}>
              {response}
            </p>

            <div className="voice-button-group">
              <button
                onClick={() => speak(response)}
              >
                🔊 Read Response
              </button>

              <button onClick={stopSpeaking}>
                🔇 Stop Speaking
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  )
}

export default Assistant
