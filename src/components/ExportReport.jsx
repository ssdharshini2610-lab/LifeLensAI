
import { jsPDF } from 'jspdf'

function ExportReport({ tasks = [], habits = [] }) {
  function downloadReport() {
    const pdf = new jsPDF()

    const completedTasks = tasks.filter(task => task.completed).length
    const pendingTasks = tasks.length - completedTasks

    const completedHabits = habits.filter(
      habit => habit.completed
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
    const weekAgo = new Date()
    weekAgo.setDate(today.getDate() - 6)

    const currentMonth = today.getMonth()
    const currentYear = today.getFullYear()

    const weeklyCompleted = tasks.filter(task => {
      if (!task.completedAt || !task.completed) return false

      const date = new Date(task.completedAt)
      return date >= weekAgo && date <= today
    }).length

    const monthlyCompleted = tasks.filter(task => {
      if (!task.completedAt || !task.completed) return false

      const date = new Date(task.completedAt)

      return (
        date.getMonth() === currentMonth &&
        date.getFullYear() === currentYear
      )
    }).length

    pdf.setFontSize(22)
    pdf.text('LifeLens AI', 20, 25)

    pdf.setFontSize(16)
    pdf.text('Personal Productivity Report', 20, 38)

    pdf.setFontSize(11)
    pdf.text(
      `Generated on: ${today.toLocaleDateString()}`,
      20,
      50
    )

    pdf.setLineWidth(0.5)
    pdf.line(20, 57, 190, 57)

    pdf.setFontSize(15)
    pdf.text('Task Performance', 20, 70)

    pdf.setFontSize(12)
    pdf.text(`Total Tasks: ${tasks.length}`, 25, 82)
    pdf.text(`Completed Tasks: ${completedTasks}`, 25, 92)
    pdf.text(`Pending Tasks: ${pendingTasks}`, 25, 102)
    pdf.text(`Task Completion: ${taskProgress}%`, 25, 112)

    pdf.setFontSize(15)
    pdf.text('Habit Performance', 20, 130)

    pdf.setFontSize(12)
    pdf.text(`Total Habits: ${habits.length}`, 25, 142)
    pdf.text(`Completed Habits: ${completedHabits}`, 25, 152)
    pdf.text(`Habit Progress: ${habitProgress}%`, 25, 162)

    pdf.setFontSize(15)
    pdf.text('Productivity Analytics', 20, 180)

    pdf.setFontSize(12)
    pdf.text(`Overall Productivity Score: ${productivityScore}%`, 25, 192)
    pdf.text(`Tasks Completed This Week: ${weeklyCompleted}`, 25, 202)
    pdf.text(`Tasks Completed This Month: ${monthlyCompleted}`, 25, 212)

    pdf.setLineWidth(0.5)
    pdf.line(20, 225, 190, 225)

    pdf.setFontSize(11)
    pdf.text(
      'Keep learning, stay consistent, and make every day count!',
      20,
      240
    )

    pdf.save('LifeLensAI-Productivity-Report.pdf')
  }

  return (
    <section className="export-report">
      <div className="export-card">
        <div className="export-icon">📄</div>

        <h2>Export Your Productivity Report</h2>

        <p>
          Download your personal productivity summary as a PDF
          and keep track of your progress.
        </p>

        <button onClick={downloadReport}>
          ⬇ Download PDF Report
        </button>
      </div>
    </section>
  )
}

export default ExportReport
