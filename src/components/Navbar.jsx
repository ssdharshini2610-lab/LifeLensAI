
import ThemeToggle from './ThemeToggle'
import { useLanguage } from './LanguageContext'

function Navbar() {
  const { language, changeLanguage } = useLanguage()

  return (
    <nav className="navbar">

      <a href="#home" className="nav-logo">
        ✨ LifeLens AI
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#dashboard">Dashboard</a>
        <a href="#planner">Planner</a>
        <a href="#habits">Habits</a>
        <a href="#insights">Insights</a>
        <a href="#assistant">AI Assistant</a>
        <a href="#focus">Focus Timer</a>
        <a href="#streaks">Streaks</a>
        <a href="#achievements">Achievements</a>
        <a href="#notifications">Notifications</a>
        <a href="#productivity-score">Productivity Score</a>
        <a href="#weekly-report">Weekly Report</a>
        <a href="#monthly-report">Monthly Report</a>
        <a href="#export-report">Export Report</a>
        <a href="#calendar">Calendar</a>
      </div>

      <select
        value={language}
        onChange={(e) => changeLanguage(e.target.value)}
        aria-label="Select language"
      >
        <option value="en">English</option>
        <option value="ta">தமிழ்</option>
      </select>

      <ThemeToggle />

    </nav>
  )
}

export default Navbar
