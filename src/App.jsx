
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Sidebar from './components/Sidebar'
import Hero from './components/Hero'
import Dashboard from './components/Dashboard'
import Planner from './components/Planner'
import FocusTimer from './components/FocusTimer'
import Habits from './components/Habits'
import Insights from './components/Insights'
import Assistant from './components/Assistant'
import StreakTracker from './components/StreakTracker'
import Achievements from './components/Achievements'
import Notifications from './components/Notifications'
import ProductivityScore from './components/ProductivityScore'
import WeeklyReport from './components/WeeklyReport'
import MonthlyReport from './components/MonthlyReport'
import ExportReport from './components/ExportReport'
import CalendarView from './components/CalendarView'
import StudyPlanner from './components/StudyPlanner'
import { LanguageProvider } from './LanguageContext'

function loadSavedData(key) {
  try {
    const savedData = localStorage.getItem(key)
    return savedData ? JSON.parse(savedData) : []
  } catch {
    return []
  }
}

function AppContent() {
  const [tasks, setTasks] = useState(() =>
    loadSavedData('lifelens-tasks')
  )

  const [habits, setHabits] = useState(() =>
    loadSavedData('lifelens-habits')
  )

  useEffect(() => {
    localStorage.setItem('lifelens-tasks', JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem('lifelens-habits', JSON.stringify(habits))
  }, [habits])

  return (
    <div className="app-layout">

      <Sidebar />

      <main className="app-main">

        <Routes>

         <Route
  path="/"
  element={<Dashboard tasks={tasks} habits={habits} />}
/>

          <Route
            path="/planner"
            element={<Planner tasks={tasks} setTasks={setTasks} />}
          />

          <Route
            path="/focus"
            element={<FocusTimer />}
          />

          <Route
            path="/habits"
            element={<Habits habits={habits} setHabits={setHabits} />}
          />

          <Route
            path="/insights"
            element={<Insights tasks={tasks} habits={habits} />}
          />

          <Route
  path="/assistant"
  element={<Assistant tasks={tasks} setTasks={setTasks} />}
/>

          <Route
            path="/streaks"
            element={<StreakTracker />}
          />

          <Route
            path="/achievements"
            element={<Achievements tasks={tasks} habits={habits} />}
          />

          <Route
            path="/notifications"
            element={<Notifications tasks={tasks} habits={habits} />}
          />

          <Route
            path="/productivity-score"
            element={<ProductivityScore tasks={tasks} habits={habits} />}
          />

          <Route
            path="/weekly-report"
            element={<WeeklyReport tasks={tasks} habits={habits} />}
          />

          <Route
            path="/monthly-report"
            element={<MonthlyReport tasks={tasks} habits={habits} />}
          />

          <Route
            path="/export-report"
            element={<ExportReport tasks={tasks} habits={habits} />}
          />

          <Route
            path="/calendar"
            element={<CalendarView tasks={tasks} />}
          />

          <Route path="/study-planner" element={<StudyPlanner />} />

        </Routes>

      </main>
    </div>
  )
}

function App() {
  return (
  <LanguageProvider>
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  </LanguageProvider>
)
}

export default App
