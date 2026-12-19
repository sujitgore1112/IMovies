import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import { useWatchlist } from './WatchlistContext'

function HeartButton({ movieId }) {
  const { user } = useAuth()
  const { has, toggle } = useWatchlist()
  const navigate = useNavigate()
  const saved = has(movieId)

  const handleClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!user) {
      navigate('/login')
      return
    }
    toggle(movieId).catch(() => {})
  }

  return (
    <button
      className="heart"
      onClick={handleClick}
      title={saved ? 'Watchlist se hatao' : 'Watchlist me jodo'}
    >
      {saved ? '❤️' : '🤍'}
    </button>
  )
}

export default HeartButton