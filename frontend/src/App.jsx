import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

import Navbar from './COMPONENT/navbar'
import Hero from './COMPONENT/Hero'
import MovieSection from './COMPONENT/MovieSection'
import MovieDetails from './COMPONENT/MovieDetails'
import About from './COMPONENT/About'
import Footer from './COMPONENT/Footer'
import Auth from './COMPONENT/Auth'
import Watchlist from './COMPONENT/Watchlist'
import Admin from './COMPONENT/Admin'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  return (
    <div className="app">
      <ScrollToTop />
      <Navbar />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<><Hero /><MovieSection /></>} />
          <Route path="/movies" element={<MovieSection />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App