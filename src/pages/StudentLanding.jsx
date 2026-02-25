import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import NavBar from '../components/NavBar'
import AppointmentModal from '../components/AppointmentModal'
import './StudentLanding.css'

export default function StudentLanding() {
  const navigate = useNavigate()
  const [showModal, setShowModal] = useState(false)
  const [appointments, setAppointments] = useState([])
  const [showConfirm, setShowConfirm] = useState(false)

  const handleBookAppointment = (data) => {
    const newAppointment = {
      id: Date.now(),
      date: data.date.toLocaleDateString(),
      time: data.time,
      reason: data.reason,
      status: 'pending'
    }
    setAppointments(prev => [newAppointment, ...prev])
    setShowConfirm(true)
    setTimeout(() => setShowConfirm(false), 3000)
  }

  return (
    <div className="student-landing">
      <NavBar userType="student" />
      <main className="student-main">
        {showConfirm && (
          <div className="confirm-notification">
            <span className="confirm-icon">✓</span>
            <span>Appointment requested successfully!</span>
          </div>
        )}
        <section className="appointments-section">
          <div className="section-header">
            <div>
              <h1>Appointments</h1>
              <p className="section-subtitle">Manage your OSA appointments</p>
            </div>
            <button
              className="btn-appointment"
              onClick={() => setShowModal(true)}
            >
              <span className="add-icon">+</span>
              Add Appointment
            </button>
          </div>
          <div className="section-divider" />
          <div className="appointments-content">
            {appointments.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">
                  <svg width="98" height="98" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
                <p>No Appointments</p>
              </div>
            ) : (
              <div className="appointment-cards">
                {appointments.map(apt => (
                  <div key={apt.id} className="appointment-card">
                    <div className="apt-icon apt-pending">⏱</div>
                    <div className="apt-details">
                      <div className="apt-reason">{apt.reason}</div>
                      <div className="apt-meta">{apt.date} at {apt.time}</div>
                      <div className="apt-status">
                        <span className={`status-badge status-${apt.status}`}>{apt.status}</span>
                      </div>
                    </div>
                    <div className="apt-action">
                      <span className="view-link">View details</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="history-section">
          <div className="section-header">
            <div>
              <h1>Appointment History</h1>
              <p className="section-subtitle">Past and completed appointments</p>
            </div>
          </div>
          <div className="section-divider" />
          <div className="history-content">
            <div className="empty-state">
              <div className="empty-icon history-icon">
                <svg width="98" height="98" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <p>No Appointments</p>
            </div>
          </div>
        </section>
      </main>
      {showModal && (
        <AppointmentModal
          onClose={() => setShowModal(false)}
          onSubmit={handleBookAppointment}
        />
      )}
    </div>
  )
}
