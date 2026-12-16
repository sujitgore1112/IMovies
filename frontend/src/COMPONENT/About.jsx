import React from 'react'
import { Link } from 'react-router-dom'
import './About.css'

function About() {
  const features = [
    { icon: '🎬', title: 'Latest Movies', text: 'Bollywood aur South ki naayi, popular movies ek hi jagah.' },
    { icon: '🔍', title: 'Live Search', text: 'Title, genre ya language likho, movie turant samne.' },
    { icon: '▶', title: 'Trailers', text: 'Har movie ka trailer sirf ek click door.' },
    { icon: '⭐', title: 'Ratings & Details', text: 'Rating, duration, release date sab ek page par.' },
  ]

  const tech = [
    { icon: '⚛️', name: 'React', desc: 'Frontend UI' },
    { icon: '🧭', name: 'React Router', desc: 'Page navigation' },
    { icon: '📡', name: 'Axios', desc: 'API calls' },
    { icon: '🟢', name: 'Node.js', desc: 'Backend' },
    { icon: '🚂', name: 'Express.js', desc: 'REST API' },
    { icon: '🍃', name: 'MongoDB', desc: 'Database' },
  ]

  return (
    <section className="ab">
      <div className="ab-hero">
        <span className="ab-tag">Hamare baare mein</span>
        <h1>Welcome to <span>IMovies</span></h1>
        <p>
          IMovies ek simple aur fast movie website hai. Yahan aap latest
          movies explore kar sakte ho, unki details padh sakte ho, trailer
          dekh sakte ho aur apni pasand ki movie turant dhoondh sakte ho.
        </p>
      </div>

      <div className="ab-stats">
        <div><strong>4+</strong><span>Languages</span></div>
        <div><strong>100%</strong><span>Responsive</span></div>
        <div><strong>Live</strong><span>Search</span></div>
      </div>

      <h2 className="ab-title">Kya milega yahan?</h2>
      <div className="ab-features">
        {features.map((f) => (
          <div className="ab-card" key={f.title}>
            <div className="ab-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </div>
        ))}
      </div>

      <h2 className="ab-title">Kis technology se bana hai?</h2>
      <div className="ab-tech">
        {tech.map((t) => (
          <div className="ab-tech-item" key={t.name}>
            <span className="ab-tech-icon">{t.icon}</span>
            <div>
              <strong>{t.name}</strong>
              <small>{t.desc}</small>
            </div>
          </div>
        ))}
      </div>

      <div className="ab-creator">
        <p>Banaya gaya ❤️ ke saath</p>
        <h3>Sujit Gore</h3>
        <Link to="/movies" className="ab-btn">Chalo movies dekhte hain</Link>
      </div>
    </section>
  )
}

export default About