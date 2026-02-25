import { Routes, Route, Navigate } from 'react-router-dom'
import StudentLogin from './pages/StudentLogin'
import AdminLogin from './pages/AdminLogin'
import StudentSignup from './pages/StudentSignup'
import StudentLanding from './pages/StudentLanding'
import AdminDashboard from './pages/AdminDashboard'
import GuestLogin from './pages/GuestLogin'
import GuestBooking from './pages/GuestBooking'
import Landing from './pages/Landing'
import StudentForgotPassword from './pages/StudentForgotPassword'
import StudentOtpValidation from './pages/StudentOtpValidation'
import StudentChangePassword from './pages/StudentChangePassword'

function App() {
  return (
    <Routes>
      {/* Shared landing for Students & Guests */}
      <Route path="/" element={<Landing />} />
      <Route path="/student" element={<Landing />} />
      <Route path="/guest" element={<Landing />} />
      {/* Student flows */}
      <Route path="/student/login" element={<StudentLogin />} />
      <Route path="/student/signup" element={<StudentSignup />} />
      <Route path="/student/forgot-password" element={<StudentForgotPassword />} />
      <Route path="/student/otp" element={<StudentOtpValidation />} />
      <Route path="/student/change-password" element={<StudentChangePassword />} />
      <Route path="/student/dashboard" element={<StudentLanding />} />
      {/* Guest flow */}
      <Route path="/guest/login" element={<GuestLogin />} />
      <Route path="/guest/booking" element={<GuestBooking />} />
      {/* Admin - separate pages */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
