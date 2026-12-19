import React, { useEffect, useState } from 'react'
import './MovieSection.css'
import { getAllMovies } from './movieService.js'
import { Link, useSearchParams } from 'react-router-dom'
import HeartButton from './HeartButton'
import phuspha from '../assets/phuspa.png'

function MovieSection() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [lang, setLang] = useState('All')
  const [genre, setGenre] = useState('All')
  const [sort, setSort] = useState('new')

  const [searchParams] = useSearchParams()
  const searchText = (searchParams.get('search') || '').trim()
  const search = searchText.toLowerCase()

  useEffect(() => {
    getAllMovies()
      .then(setMovies)
      .catch(() => setError('Unable to load movies'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="status-message">Loading movies...</p>
  if (error) return <p className="status-message">{error}</p>

  const languages = ['All', ...new Set(movies.map((m) => m.language).filter(Boolean))]
  const genres = [
    'All',
    ...new Set(
      movies.flatMap((m) => (m.genre || '').split(',').map((g) => g.trim())).filter(Boolean)
    ),
  ]

  const list = movies
    .filter((m) => lang === 'All' || m.language === lang)
    .filter((m) => genre === 'All' || (m.genre || '').includes(genre))
    .filter(
      (m) =>
        !search ||
        (m.title || '').toLowerCase().includes(search) ||
        (m.genre || '').toLowerCase().includes(search) ||
        (m.language || '').toLowerCase().includes(search)
    )
    .sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating
      if (sort === 'az') return (a.title || '').localeCompare(b.title || '')
      return new Date(b.releaseDate) - new Date(a.releaseDate)
    })

  return (
    <section className="movie-section" id="movies">
      <div className="movie-heading">
        <div>
          <h2>{searchText ? `Results for "${searchText}"` : 'Now Showing'}</h2>
          <p>{list.length} movie(s) found</p>
        </div>
        <Link to="/movies" className="view-all-btn">
          {searchText ? 'Clear Search' : 'View All'}
        </Link>
      </div>

      <div className="filters">
        {languages.map((l) => (
          <button key={l} className={`chip ${lang === l ? 'on' : ''}`} onClick={() => setLang(l)}>
            {l}
          </button>
        ))}

        <select className="chip" value={genre} onChange={(e) => setGenre(e.target.value)}>
          {genres.map((g) => (
            <option key={g} value={g}>{g === 'All' ? 'All Genres' : g}</option>
          ))}
        </select>

        <select className="chip" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="new">Newest</option>
          <option value="rating">Top Rated</option>
          <option value="az">A to Z</option>
        </select>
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
          <p className="status-message">No movies found</p>
        )}
      </div>
    </section>
  )
}

export default MovieSection