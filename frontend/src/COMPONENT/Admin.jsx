import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import { getAllMovies, createMovie, updateMovie, deleteMovie } from './movieService'

const empty = {
  title: '', description: '', genre: '', language: '', duration: '',
  releaseDate: '', rating: '', posterUrl: '', trailerUrl: '',
}

function Admin() {
  const { user } = useAuth()
  const [movies, setMovies] = useState([])
  const [form, setForm] = useState(empty)
  const [editId, setEditId] = useState(null)
  const [msg, setMsg] = useState('')
  const [search, setSearch] = useState('')

  const load = () => getAllMovies().then(setMovies).catch(() => {})

  useEffect(() => {
    load()
  }, [])

  if (!user) return <Navigate to="/login" replace />
  if (!user.isAdmin) {
    return <p className="status-message">Ye page sirf admin ke liye hai.</p>
  }

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const reset = () => {
    setForm(empty)
    setEditId(null)
  }

  const submit = async (e) => {
    e.preventDefault()
    setMsg('')
    try {
      if (editId) {
        await updateMovie(editId, form)
        setMsg('✅ Movie update ho gayi')
      } else {
        await createMovie(form)
        setMsg('✅ Movie add ho gayi')
      }
      reset()
      load()
    } catch (err) {
      setMsg('❌ ' + (err.response?.data?.message || 'Kuch gadbad ho gayi'))
    }
  }

  const edit = (m) => {
    setEditId(m._id)
    setForm({
      title: m.title || '',
      description: m.description || '',
      genre: m.genre || '',
      language: m.language || '',
      duration: m.duration || '',
      releaseDate: (m.releaseDate || '').slice(0, 10),
      rating: m.rating || '',
      posterUrl: m.posterUrl || '',
      trailerUrl: m.trailerUrl || '',
    })
    setMsg('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const remove = async (m) => {
    if (!window.confirm(`"${m.title}" delete karni hai?`)) return
    await deleteMovie(m._id)
    if (editId === m._id) reset()
    load()
  }

  const s = search.trim().toLowerCase()
  const filtered = movies.filter(
    (m) =>
      !s ||
      (m.title || '').toLowerCase().includes(s) ||
      (m.language || '').toLowerCase().includes(s) ||
      (m.genre || '').toLowerCase().includes(s)
  )

  return (
    <section className="admin">
      <h1>Admin Panel</h1>

      <form className="admin-form" onSubmit={submit}>
        <h2>{editId ? '✏️ Movie Edit Karo' : 'Nayi Movie Add Karo'}</h2>
        {msg && <div className="admin-msg">{msg}</div>}

        <div className="admin-grid">
          <input name="title" placeholder="Title *" value={form.title} onChange={change} required />
          <input name="language" placeholder="Language (Hindi, Telugu...)" value={form.language} onChange={change} />
          <input name="genre" placeholder="Genre (Action, Drama)" value={form.genre} onChange={change} />
          <input name="duration" type="number" placeholder="Duration (minutes)" value={form.duration} onChange={change} />
          <input name="releaseDate" type="date" value={form.releaseDate} onChange={change} />
          <input name="rating" type="number" step="0.1" min="0" max="10" placeholder="Rating (0-10)" value={form.rating} onChange={change} />
          <input name="posterUrl" placeholder="Poster URL (https://...)" value={form.posterUrl} onChange={change} />
          <input name="trailerUrl" placeholder="Trailer URL (YouTube)" value={form.trailerUrl} onChange={change} />
        </div>
        <textarea name="description" placeholder="Description" value={form.description} onChange={change} />

        <div className="admin-btns">
          <button className="auth-btn" type="submit">{editId ? 'Update Karo' : 'Add Karo'}</button>
          {editId && <button type="button" className="chip" onClick={reset}>Cancel</button>}
        </div>
      </form>

      <div className="admin-table">
        <div className="admin-table-head">
          <h2>Saari Movies ({filtered.length}/{movies.length})</h2>
          <div className="admin-search">
            <input
              type="text"
              placeholder="🔍 Movie dhoondo (title, language, genre)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button type="button" onClick={() => setSearch('')} aria-label="Clear">✕</button>
            )}
          </div>
        </div>

        {filtered.length === 0 && (
          <p className="admin-empty">Koi movie nahi mili</p>
        )}

        {filtered.map((m) => (
          <div className={`admin-row ${editId === m._id ? 'editing' : ''}`} key={m._id}>
            <div>
              <strong>{m.title}</strong>
              <small>{m.language} · {m.genre} · ⭐ {m.rating}</small>
            </div>
            <div className="admin-row-btns">
              <button className="chip" onClick={() => edit(m)}>Edit</button>
              <button className="chip danger" onClick={() => remove(m)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Admin