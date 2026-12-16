import React, { useEffect, useState } from 'react'
import './MovieSection.css'
import { getAllMovies } from './movieService.js'
import { Link, useSearchParams } from 'react-router-dom'
import phuspha from '../assets/phuspa.png'

function MovieSection() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [searchParams] = useSearchParams()
  const searchText = (searchParams.get('search') || '').trim()
  const search = searchText.toLowerCase()

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await getAllMovies()
        setMovies(data)
      } catch (err) {
        setError('Unable to load movies')
      } finally {
        setLoading(false)
      }
    }
    fetchMovies()
  }, [])

  if (loading) return <p className="status-message">Loading movies...</p>
  if (error) return <p className="status-message">{error}</p>

  const filteredMovies = movies.filter((movie) =>
    (movie.title || '').toLowerCase().includes(search) ||
    (movie.genre || '').toLowerCase().includes(search) ||
    (movie.language || '').toLowerCase().includes(search)
  )

  return (
    <section className="movie-section" id="movies">
      <div className="movie-heading">
        <div>
          <h2>{searchText ? `Results for "${searchText}"` : 'Now Showing'}</h2>
          <p>
            {searchText
              ? `${filteredMovies.length} movie(s) found`
              : 'Explore the latest movies'}
          </p>
        </div>

        {searchText ? (
          <Link to="/movies" className="view-all-btn">Clear Search</Link>
        ) : (
          <Link to="/movies" className="view-all-btn">View All</Link>
        )}
      </div>

      <div className="movie-list">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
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
          <p className="status-message">No movies found</p>
        )}
      </div>
    </section>
  )
}

export default MovieSection