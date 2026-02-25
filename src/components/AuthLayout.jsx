import './AuthLayout.css'

/**
 * Split layout from Figma: left panel with branding, right panel with form
 * Used for Student Login, Student Signup, Guest Login, etc.
 */
export default function AuthLayout({ children, side = 'left', subtitle }) {
  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className={`auth-panel auth-panel-${side}`}>
          <div className="auth-panel-content">
            <div className="auth-logo" />
            <h1 className="auth-school-name">H.School Name</h1>
            <p className="auth-osa">H.OSA</p>
            {subtitle && <p className="auth-subtitle">{subtitle}</p>}
            <div className="auth-info-block">
              <div className="info-icon">📅</div>
              <div>
                <div className="info-label">Date</div>
                <div className="info-value">Office Hours</div>
              </div>
            </div>
            <div className="auth-info-block">
              <div className="info-icon">🕐</div>
              <div>
                <div className="info-label">Time</div>
                <div className="info-value">8:00 AM - 5:00 PM</div>
              </div>
            </div>
          </div>
        </div>
        <div className="auth-form-panel">
          {children}
        </div>
      </div>
    </div>
  )
}
