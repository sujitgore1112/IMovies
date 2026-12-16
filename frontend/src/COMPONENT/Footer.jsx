import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="ft">
      <div className="ft-grid">
        <div className="ft-brand">
          <h3>I<span>Movies</span></h3>
          <p>
            Movie ka mood hai? Yahan milegi latest movies, unke trailers
            aur sab details, bina kisi jhanjhat ke. 🍿
          </p>
        </div>

        <div className="ft-col">
          <h4>Chalo kahin ghoomein</h4>
          <Link to="/">🏠 Ghar (Home)</Link>
          <Link to="/movies">🎬 Saari Movies</Link>
          <Link to="/about">💡 Hamare baare mein</Link>
        </div>

        <div className="ft-col">
          <h4>Banane wala</h4>
          <p>Sujit Gore</p>
          <a href="mailto:yourname@gmail.com">📧 sujitgore@gmail.com</a>
        </div>

        <div className="ft-col">
          <h4>Kis cheez se bana hai</h4>
          <div className="ft-tags">
            <span>React</span>
            <span>Node.js</span>
            <span>Express</span>
            <span>MongoDB</span>
          </div>
        </div>
      </div>

      <div className="ft-bottom">
        Made with ❤️ by <strong>Sujit Gore</strong> · © {new Date().getFullYear()} IMovies
      </div>
    </footer>
  )
}

export default Footer