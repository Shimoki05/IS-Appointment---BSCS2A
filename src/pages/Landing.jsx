import { Link } from 'react-router-dom'
import './Landing.css'

/**
 * Shared landing page for Students and Guests
 * Based on Figma: https://www.figma.com/design/mCTmyhf7gsD3juWiEY03Dz/IS-SYSTEM-PROJECT?node-id=108-368
 */
export default function Landing() {
  return (
    <div className="landing-page">
      <nav className="landing-nav">
        <div className="landing-brand">
          <div className="landing-logo-osa" />
          <div className="landing-logo-nc" />
          <div className="landing-labels">
            <span className="landing-label">Norzagaray College</span>
            <div className="landing-title-line" />
            <h1 className="landing-title">Office of Student Affairs</h1>
            <span className="landing-address">Norzagaray, Bulacan</span>
          </div>
        </div>
        <div className="landing-nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contacts">Contacts</a>
        </div>
        <Link to="/student/login" className="landing-cta">Book Appointment</Link>
      </nav>
      <div className="landing-divider" />

      <section id="home" className="landing-hero">
        <h1>Welcome to the Office of Student Affairs</h1>
        <p>Your partner in academic success and personal growth. We provide comprehensive support services to help you thrive during your time at Norzagaray College.</p>
        <div className="hero-buttons">
          <Link to="/student/login" className="btn-hero-primary">Book Now</Link>
          <a href="#services" className="btn-hero-outline">View Services</a>
        </div>
      </section>

      <section id="about" className="landing-about">
        <div className="about-overlay" />
        <div className="about-content">
          <h2>Our Mission</h2>
          <p>We are committed to supporting every student's journey. From academic advising to personal counseling, the OSA is here to help you succeed at Norzagaray College.</p>
        </div>
      </section>

      <section id="services" className="landing-services">
        <div className="services-overlay" />
        <h2>Services</h2>
        <p className="services-subtitle">Comprehensive support for your academic and personal development</p>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🤝</div>
            <h3>Academic Consultation</h3>
            <p>One-on-one guidance for your academic planning and course selection</p>
          </div>
          <div className="service-card">
            <div className="service-icon">👥</div>
            <h3>Student Support</h3>
            <p>Scholarship inquiries, document requests, and student welfare services</p>
          </div>
          <div className="service-card">
            <div className="service-icon">📅</div>
            <h3>Appointment Scheduling</h3>
            <p>Book your visit conveniently through our online appointment system</p>
          </div>
        </div>
      </section>

      <section id="contacts" className="landing-contact">
        <div className="contact-overlay" />
        <h2>Contact Us</h2>
        <p className="contact-subtitle">Reach out to the OSA team</p>
        <div className="contact-grid">
          <div className="contact-item">
            <div className="contact-icon">📍</div>
            <span>Norzagaray College, Norzagaray, Bulacan</span>
          </div>
          <div className="contact-item">
            <div className="contact-icon">📞</div>
            <span>(044) 123-4567</span>
          </div>
          <div className="contact-item">
            <div className="contact-icon">✉️</div>
            <span>osa@norzagaraycollege.edu.ph</span>
          </div>
          <div className="contact-item">
            <div className="contact-icon">🕐</div>
            <span>Mon–Fri: 8:00 AM – 5:00 PM</span>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo" />
            <div>
              <h4>Norzagaray College</h4>
              <p>Office of Student Affairs</p>
              <p className="footer-address">Norzagaray, Bulacan</p>
            </div>
          </div>
          <div className="footer-links">
            <div className="footer-contact">
              <p>📍 Norzagaray College Campus</p>
              <p>📞 (044) 123-4567</p>
              <p>✉️ osa@norzagaraycollege.edu.ph</p>
              <p>📘 facebook.com/norzagaraycollege</p>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© Norzagaray College - Office of Student Affairs</p>
          <div className="footer-auth-links">
            <Link to="/student/login">Student Login</Link>
            <Link to="/admin/login" className="admin-link">Admin</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
