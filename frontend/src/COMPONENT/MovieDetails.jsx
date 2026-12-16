import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import './MovieDetails.css'
import { getMovieById } from './movieService'
import phuspha from '../assets/phuspa.png'

function MovieDetails() {
  const { id } = useParams()

  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const data = await getMovieById(id)
        setMovie(data)
      } catch (err) {
        setError('Movie not found')
      } finally {
        setLoading(false)
      }
    }
    fetchMovie()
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

  return (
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

        {movie.trailerUrl && (
          <a
            className="trailer-btn"
            href={movie.trailerUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            ▶ Watch Trailer
          </a>
        )}
      </div>
    </section>
  )
}

export default MovieDetails