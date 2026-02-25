import { Link } from 'react-router-dom'
import './NavBar.css'

export default function NavBar({ userType = 'student' }) {
  return (
    <nav className="app-navbar">
      <div className="navbar-panel">
        <div className="navbar-brand">
          <div className="navbar-logo" />
          <div className="navbar-labels">
            <span className="navbar-label">Norzagaray College</span>
            <div className="navbar-title-line" />
            <h1 className="navbar-title">Office of Student Affairs</h1>
          </div>
        </div>
        <div className="navbar-actions">
          {userType === 'student' && (
            <>
              <Link to="/student/dashboard" className="nav-link">Dashboard</Link>
            </>
          )}
          <button className="navbar-notifications" aria-label="Notifications">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>
          <div className="navbar-user">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
            </svg>
          </div>
        </div>
      </div>
      <div className="navbar-divider" />
    </nav>
  )
}
