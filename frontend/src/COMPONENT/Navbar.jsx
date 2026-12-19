import React, { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate, useSearchParams, useLocation } from 'react-router-dom'
import logo from '../assets/logo.png'
import { useAuth } from './AuthContext'
import './Navbar.css'

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuth()
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('search') || '')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setQuery(searchParams.get('search') || '')
  }, [searchParams])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const goSearch = (text) => {
    const value = text.trim()
    navigate(value ? `/movies?search=${encodeURIComponent(value)}` : '/movies', { replace: true })
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const linkClass = ({ isActive }) => (isActive ? 'active' : '')

  return (
    <nav>
      <Link to="/" className="nav-Logo">
        <img src={logo} alt="IMovies logo" />
      </Link>

      <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">
        {open ? '✕' : '☰'}
      </button>

      <div className={`nav-menu ${open ? 'open' : ''}`}>
        <div className="nav-link">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/movies" className={linkClass}>Movie</NavLink>
          {user && <NavLink to="/watchlist" className={linkClass}>Watchlist</NavLink>}
          {user?.isAdmin && <NavLink to="/admin" className={linkClass}>Admin</NavLink>}
          <NavLink to="/about" className={linkClass}>About</NavLink>
        </div>

        <form className="serchBar" onSubmit={(e) => { e.preventDefault(); goSearch(query) }}>
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              goSearch(e.target.value)
            }}
          />
        </form>

        {user ? (
          <div className="nav-user">
            <span className="nav-hello">👤 {user.name.split(' ')[0]}</span>
            <button className="login-btn" onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <Link to="/login" className="login-btn">Sign In</Link>
        )}
      </div>
    </nav>
  )
}

export default Navbar