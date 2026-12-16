import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllMovies } from './movieService'
import phuspha from '../assets/phuspa.png'
import './Hero.css'

function Hero() {
  const [slides, setSlides] = useState([])
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    getAllMovies()
      .then((data) =>
        setSlides([...data].sort((a, b) => b.rating - a.rating).slice(0, 5))
      )
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (paused || slides.length < 2) return
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [paused, slides.length])

  if (slides.length === 0) return <div className="hs-empty" />

  const next = () => setIndex((index + 1) % slides.length)
  const prev = () => setIndex((index - 1 + slides.length) % slides.length)

  const fallback = (e) => {
    e.currentTarget.onerror = null
    e.currentTarget.src = phuspha
  }

  return (
    <section
      className="hs"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((m, i) => (
        <div className={`hs-slide ${i === index ? 'active' : ''}`} key={m._id}>
          <img
            className="hs-bg"
            src={m.posterUrl || phuspha}
            alt=""
            referrerPolicy="no-referrer"
            onError={fallback}
          />
          <div className="hs-overlay" />

          <div className="hs-content">
            <div className="hs-text">
              <span className="hs-badge">🔥 Trending #{i + 1}</span>
              <h1>{m.title}</h1>
              <div className="hs-meta">
                <span className="hs-rating">⭐ {m.rating}</span>
                <span>{m.language}</span>
                <span>{m.duration} min</span>
              </div>
              <p className="hs-genre">{m.genre}</p>
              <p className="hs-desc">{m.description}</p>

              <div className="hs-actions">
                <Link to={`/movie/${m._id}`} className="hs-btn primary">
                  View Details
                </Link>
                {m.trailerUrl && (
                  <a
                    href={m.trailerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hs-btn ghost"
                  >
                    ▶ Trailer
                  </a>
                )}
              </div>
            </div>

            <img
              className="hs-poster"
              src={m.posterUrl || phuspha}
              alt={m.title}
              referrerPolicy="no-referrer"
              onError={fallback}
            />
          </div>
        </div>
      ))}

      <button className="hs-arrow left" onClick={prev} aria-label="Previous">‹</button>
      <button className="hs-arrow right" onClick={next} aria-label="Next">›</button>

      <div className="hs-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={i === index ? 'on' : ''}
            onClick={() => setIndex(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero