import { useState } from 'react'
import NavBar from '../components/NavBar'
import './AdminDashboard.css'

const MOCK_APPOINTMENTS = [
  { id: 1, name: 'Juan Dela Cruz', course: 'BSCS 2023-0001', time: '9:00 AM', status: 'pending' },
  { id: 2, name: 'Maria Santos', course: 'BSIT 2022-0015', time: '10:30 AM', status: 'confirmed' },
]

export default function AdminDashboard() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December']

  const prevMonth = () => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1))
  const nextMonth = () => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1))

  const daysInMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0).getDate()
  const firstDay = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1).getDay()
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const blanks = Array(firstDay).fill(null)

  return (
    <div className="admin-dashboard">
      <NavBar userType="admin" />
      <main className="admin-main">
        <div className="admin-stats">
          <div className="stat-card">
            <span className="stat-value">12</span>
            <span className="stat-label">Today's Appointments</span>
            <div className="stat-icon stat-date">📅</div>
          </div>
          <div className="stat-card">
            <span className="stat-value">5</span>
            <span className="stat-label">Pending</span>
            <div className="stat-icon stat-pending">🔔</div>
          </div>
          <div className="stat-card">
            <span className="stat-value">7</span>
            <span className="stat-label">Confirmed</span>
            <div className="stat-icon stat-confirmed">✓</div>
          </div>
          <div className="stat-card">
            <span className="stat-value">2</span>
            <span className="stat-label">Cancelled</span>
            <div className="stat-icon stat-cancelled">✕</div>
          </div>
        </div>

        <div className="admin-content">
          <div className="admin-calendar-section">
            <div className="calendar-nav">
              <button onClick={prevMonth}>←</button>
              <span>{monthNames[selectedDate.getMonth()]} {selectedDate.getFullYear()}</span>
              <button onClick={nextMonth}>→</button>
            </div>
            <div className="weekdays">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                <span key={d}>{d}</span>
              ))}
            </div>
            <div className="calendar-grid">
              {blanks.map((_, i) => <div key={`b${i}`} className="day blank" />)}
              {days.map(d => (
                <div
                  key={d}
                  className={`day ${selectedDate.getDate() === d ? 'selected' : ''}`}
                >
                  {d}
                </div>
              ))}
            </div>
          </div>

          <div className="admin-sidebar">
            <div className="sidebar-section">
              <h3>Upcoming</h3>
              <span className="sidebar-link">View all</span>
            </div>
            {MOCK_APPOINTMENTS.map(apt => (
              <div key={apt.id} className="sidebar-card">
                <div className="sidebar-card-icon">⏱</div>
                <div className="sidebar-card-info">
                  <div className="sidebar-card-name">{apt.name}</div>
                  <div className="sidebar-card-course">{apt.course}</div>
                  <div className="sidebar-card-time">{apt.time}</div>
                </div>
                <span className="sidebar-view">View details</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
