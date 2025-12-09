import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation, useNavigate } from 'react-router-dom'
import { setCredentials } from '../store/authSlice'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname || '/dashboard'

  const handleSubmit = (event) => {
    event.preventDefault()
    const token = `${email}-token`
    dispatch(setCredentials({ token, permissions: ['view:analytics'] }))
    navigate(from, { replace: true })
  }

  return (
    <div className="page login-page">
      <div className="login-tint">
        <div className="login-shell">
          <div className="login-hero">
            <p className="eyebrow">Welcome back</p>
            <h1>NexSales Enterprise Dashboard</h1>
            <p className="muted">Access analytics, inventory, and revenue insights securely.</p>
          </div>
          <form onSubmit={handleSubmit} className="card login-card">
            <div className="form-grid">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />

              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
              />
            </div>
            <button type="submit" className="login-button">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
