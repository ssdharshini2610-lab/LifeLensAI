
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import { useLanguage } from '../LanguageContext'

const menuGroups = [
  {
    title: 'overview',
    items: [
      { name: 'dashboard', path: '/', icon: '⌂' }
    ]
  },
  {
    title: 'dailyManagement',
    items: [
      { name: 'planner', path: '/planner', icon: '▤' },
      { name: 'calendar', path: '/calendar', icon: '▦' },
      { name: 'focus', path: '/focus', icon: '◷' },
      { name: 'habits', path: '/habits', icon: '◎' }
    ]
  },
  {
    title: 'aiIntelligence',
    items: [
      { name: 'assistant', path: '/assistant', icon: '✧' },
      { name: 'studyPlanner', path: '/study-planner', icon: '▧' }
    ]
  },
  {
    title: 'performance',
    items: [
      { name: 'insights', path: '/insights', icon: '◈' },
      { name: 'streaks', path: '/streaks', icon: '♨' },
      { name: 'achievements', path: '/achievements', icon: '♛' },
      { name: 'notifications', path: '/notifications', icon: '♧' },
      { name: 'productivity', path: '/productivity-score', icon: '★' }
    ]
  },
  {
    title: 'reports',
    items: [
      { name: 'weeklyReport', path: '/weekly-report', icon: '▥' },
      { name: 'monthlyReport', path: '/monthly-report', icon: '▤' },
      { name: 'exportReport', path: '/export-report', icon: '⇩' }
    ]
  }
]

function Sidebar() {
  const { language, changeLanguage, t } = useLanguage()

  const [openGroups, setOpenGroups] = useState([
    'overview',
    'dailyManagement',
    'aiIntelligence',
    'performance'
  ])

  const [mobileOpen, setMobileOpen] = useState(false)

  function toggleGroup(title) {
    setOpenGroups(previous =>
      previous.includes(title)
        ? previous.filter(item => item !== title)
        : [...previous, title]
    )
  }

  return (
    <aside className={`app-sidebar ${mobileOpen ? 'mobile-menu-open' : ''}`}>

      <div className="sidebar-brand">
        <div className="sidebar-logo">✦</div>

        <div>
          <h2>{t('appName')}</h2>
          <p>YOUR SMART LIFE COMPANION</p>
        </div>

        <button
          className="mobile-menu-button"
          onClick={() => setMobileOpen(previous => !previous)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      <div className="sidebar-language">
        <span>🌐 {t('language')}</span>

        <select
          value={language}
          onChange={e => changeLanguage(e.target.value)}
        >
          <option value="en">English</option>
          <option value="ta">தமிழ்</option>
        </select>
      </div>

      <div className="sidebar-menu">

        {menuGroups.map(group => {
          const isOpen = openGroups.includes(group.title)

          return (
            <div className="sidebar-group" key={group.title}>

              <button
                className="sidebar-group-toggle"
                onClick={() => toggleGroup(group.title)}
              >
                <span>{t(group.title)}</span>
                <span className="sidebar-chevron">
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              {isOpen && (
                <div className="sidebar-group-items">

                  {group.items.map(item => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `sidebar-link ${isActive ? 'active' : ''}`
                      }
                    >
                      <span className="sidebar-link-icon">
                        {item.icon}
                      </span>

                      <span>{t(item.name)}</span>
                    </NavLink>
                  ))}

                </div>
              )}
            </div>
          )
        })}

      </div>

      <div className="sidebar-footer">
        <ThemeToggle />

        <div className="sidebar-footer-text">
          <span>✦</span> Powered by LifeLens AI
        </div>
      </div>

    </aside>
  )
}

export default Sidebar
