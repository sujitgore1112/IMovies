import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './MovieDetails.css'
import { getMovieById } from './movieService'
import { useAuth } from './AuthContext'
import { useWatchlist } from './WatchlistContext'
import Reviews from './Reviews'
import phuspha from '../assets/phuspa.png'

const getYouTubeId = (url = '') => {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/)
  return m ? m[1] : null
}

function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { has, toggle } = useWatchlist()

  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showTrailer, setShowTrailer] = useState(false)

  useEffect(() => {
    getMovieById(id)
      .then(setMovie)
      .catch(() => setError('Movie not found'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p className="status-message">Loading movie...</p>
  if (error) return <p className="status-message">{error}</p>
  if (!movie) return null

  const releaseDate = movie.releaseDate
    ? new Date(movie.releaseDate).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : 'N/A'

  const videoId = getYouTubeId(movie.trailerUrl)
  const saved = has(movie._id)

  const handleWatchlist = () => {
    if (!user) return navigate('/login')
    toggle(movie._id).catch(() => {})
  }

  return (
    <>
      <section className="movie-details">
        <img
          className="details-poster"
          src={movie.posterUrl || phuspha}
          alt={movie.title}
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = phuspha
          }}
        />

        <div className="details-info">
          <h1>{movie.title}</h1>
          <p className="details-description">{movie.description}</p>
          <p><span>Genre:</span> {movie.genre}</p>
          <p><span>Language:</span> {movie.language}</p>
          <p><span>Rating:</span> ⭐ {movie.rating}</p>
          <p><span>Duration:</span> {movie.duration} minutes</p>
          <p><span>Release Date:</span> {releaseDate}</p>

          <div className="details-actions">
            {movie.trailerUrl && videoId && (
              <button className="trailer-btn" onClick={() => setShowTrailer(true)}>
                ▶ Watch Trailer
              </button>
            )}
            {movie.trailerUrl && !videoId && (
              <a className="trailer-btn" href={movie.trailerUrl} target="_blank" rel="noopener noreferrer">
                ▶ Watch Trailer
              </a>
            )}
            <button className="wl-btn" onClick={handleWatchlist}>
              {saved ? '❤️ In Watchlist' : '🤍 Add to Watchlist'}
            </button>
          </div>
        </div>
      </section>

      <Reviews movieId={movie._id} />

      {showTrailer && videoId && (
        <div className="modal" onClick={() => setShowTrailer(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowTrailer(false)}>✕</button>
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
              title={`${movie.title} trailer`}
              allow="autoplay; encrypted-media; fullscreen"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  )
}

export default MovieDetails