import React, { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import { useWatchlist } from './WatchlistContext'
import { getWatchlist } from './movieService'
import HeartButton from './HeartButton'
import phuspha from '../assets/phuspa.png'
import './MovieSection.css'

function Watchlist() {
  const { user } = useAuth()
  const { ids } = useWatchlist()
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    getWatchlist()
      .then(setMovies)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [user])

  if (!user) return <Navigate to="/login" replace />
  if (loading) return <p className="status-message">Loading...</p>

  const list = movies.filter((m) => ids.includes(m._id))

  return (
    <section className="movie-section">
      <div className="movie-heading">
        <div>
          <h2>My Watchlist</h2>
          <p>{list.length} movie(s) saved</p>
        </div>
        <Link to="/movies" className="view-all-btn">Aur movies dekho</Link>
      </div>

      <div className="movie-list">
        {list.length > 0 ? (
          list.map((movie) => (
            <Link to={`/movie/${movie._id}`} className="movie-card" key={movie._id}>
              <div className="movie-poster">
                <img
                  src={movie.posterUrl || phuspha}
                  alt={movie.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = phuspha
                  }}
                />
                <HeartButton movieId={movie._id} />
                <span className="movie-rating">⭐ {movie.rating}</span>
              </div>
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.genre}</p>
                <span>{movie.language}</span>
              </div>
            </Link>
          ))
        ) : (
          <p className="status-message">Watchlist khali hai. Kisi movie par 🤍 dabao.</p>
        )}
      </div>
    </section>
  )
}

export default Watchlist