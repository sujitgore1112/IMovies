import React, { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { signupUser, loginUser } from './authService'
import { useAuth } from './AuthContext'
import './Auth.css'

function Auth() {
  const { user, login } = useAuth()
  const navigate = useNavigate()

  const [isSignup, setIsSignup] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (user) return <Navigate to="/" replace />

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = isSignup
        ? await signupUser(form)
        : await loginUser({ email: form.email, password: form.password })
      login(data)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Kuch gadbad ho gayi, phir try karo')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth">
      <form className="auth-box" onSubmit={handleSubmit}>
        <h2>{isSignup ? 'Account banao' : 'Wapas aao!'}</h2>
        <p className="auth-sub">
          {isSignup ? 'IMovies par join karo' : 'Login karke movies enjoy karo'}
        </p>

        {error && <div className="auth-error">{error}</div>}

        {isSignup && (
          <input
            name="name"
            placeholder="Aapka naam"
            value={form.name}
            onChange={handleChange}
          />
        )}
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          name="password"
          type="password"
          placeholder="Password (min 6 letters)"
          value={form.password}
          onChange={handleChange}
        />

        <button type="submit" className="auth-btn" disabled={loading}>
          {loading ? 'Ruko...' : isSignup ? 'Sign Up' : 'Sign In'}
        </button>

        <p className="auth-switch">
          {isSignup ? 'Pehle se account hai?' : 'Naye ho yahan?'}{' '}
          <span
            onClick={() => {
              setIsSignup(!isSignup)
              setError('')
            }}
          >
            {isSignup ? 'Sign In karo' : 'Sign Up karo'}
          </span>
        </p>
      </form>
    </section>
  )
}

export default Auth