import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import Input from '../components/Input'
import Button from '../components/Button'
import './AuthPages.css'
import './GuestLogin.css'

export default function GuestLogin() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    contact: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/guest/booking', { state: form })
  }

  return (
    <div className="guest-login-page">
    <AuthLayout side="left" subtitle="Schedule your appointments with ease.">
      <div className="auth-form guest-form">
        <h2 className="auth-title">Guest Information</h2>
        <p className="auth-subtitle-text">Please enter your detail to create an account.</p>
        <form onSubmit={handleSubmit}>
          <Input
            label="Full Name"
            name="fullName"
            placeholder="Enter your full name *"
            value={form.fullName}
            onChange={handleChange}
          />
          <Input
            label="Email Address"
            name="email"
            type="email"
            placeholder="Enter your email address *"
            value={form.email}
            onChange={handleChange}
          />
          <Input
            label="Contact Number"
            name="contact"
            placeholder="Enter your contact number *"
            value={form.contact}
            onChange={handleChange}
          />
          <div className="guest-buttons">
            <Button type="button" variant="secondary" onClick={() => navigate('/student/login')}>
              Back
            </Button>
            <Button type="submit" variant="primary">Continue</Button>
          </div>
        </form>
      </div>
    </AuthLayout>
    </div>
  )
}
